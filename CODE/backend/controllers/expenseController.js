import Expense from '../models/Expense.js';
import Group from '../models/Group.js';
import Balance from '../models/Balance.js';
import { convertCurrency } from '../utils/currencyConverter.js';

// @desc    Add a new expense
// @route   POST /api/expenses
// @access  Private
export const addExpense = async (req, res) => {
  try {
    const { groupId, amount, currency, description, participants, paidBy } = req.body;

    const group = await Group.findById(groupId);
    if (!group) return res.status(404).json({ message: 'Group not found' });

    // Convert amount to group's base currency
    const baseAmount = await convertCurrency(amount, currency, group.baseCurrency);

    const expense = await Expense.create({
      groupId,
      paidBy: paidBy || req.user.id,
      amount,
      currency,
      baseAmount,
      description,
      participants: participants || group.members
    });

    res.status(201).json(expense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get expenses for a group
// @route   GET /api/expenses/group/:groupId
// @access  Private
export const getGroupExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ groupId: req.params.groupId })
      .populate('paidBy', 'name')
      .populate('participants', 'name')
      .sort({ createdAt: -1 });
    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Calculate who owes whom in a group
// @route   GET /api/expenses/group/:groupId/balances
// @access  Private
// Expense Splitting Logic
export const getGroupBalances = async (req, res) => {
  try {
    const { groupId } = req.params;
    const expenses = await Expense.find({ groupId });
    
    // balances map: userId -> net balance
    const balances = {};

    expenses.forEach((expense) => {
      const payerId = expense.paidBy.toString();
      const splitAmount = expense.baseAmount / expense.participants.length;

      balances[payerId] = (balances[payerId] || 0) + expense.baseAmount;

      expense.participants.forEach((participant) => {
        const pId = participant.toString();
        balances[pId] = (balances[pId] || 0) - splitAmount;
      });
    });

    let debtors = [];
    let creditors = [];

    for (const [userId, balance] of Object.entries(balances)) {
      if (balance < -0.01) debtors.push({ userId, amount: -balance });
      else if (balance > 0.01) creditors.push({ userId, amount: balance });
    }

    debtors.sort((a, b) => b.amount - a.amount);
    creditors.sort((a, b) => b.amount - a.amount);

    const settlements = [];
    let i = 0; 
    let j = 0; 

    while (i < debtors.length && j < creditors.length) {
      const debtor = debtors[i];
      const creditor = creditors[j];
      const amount = Math.min(debtor.amount, creditor.amount);

      settlements.push({
        from: debtor.userId,
        to: creditor.userId,
        amount: Number(amount.toFixed(2))
      });

      debtor.amount -= amount;
      creditor.amount -= amount;

      if (Math.abs(debtor.amount) < 0.01) i++;
      if (Math.abs(creditor.amount) < 0.01) j++;
    }

    // Store settlements in DB as requested
    await Balance.deleteMany({ groupId });
    if (settlements.length > 0) {
      await Balance.insertMany(settlements.map(s => ({
        groupId,
        from: s.from,
        to: s.to,
        amount: s.amount
      })));
    }

    res.json({ balances, settlements });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete an expense
// @route   DELETE /api/expenses/:id
// @access  Private
export const deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });

    // Ensure only the payer can delete it or group admin (simplified: anyone in group)
    // In production, we'd check if req.user.id == expense.paidBy
    await Expense.findByIdAndDelete(req.params.id);
    res.json({ message: 'Expense removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
export const updateExpense = async (req, res) => {
  try {
    const expense = await Expense.findById(req.params.id);
    if (!expense) return res.status(404).json({ message: 'Expense not found' });

    const group = await Group.findById(expense.groupId);
    
    expense.amount = req.body.amount || expense.amount;
    expense.currency = req.body.currency || expense.currency;
    expense.description = req.body.description || expense.description;
    
    if (req.body.amount || req.body.currency) {
      expense.baseAmount = await convertCurrency(expense.amount, expense.currency, group.baseCurrency);
    }

    const updatedExpense = await expense.save();
    res.json(updatedExpense);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
