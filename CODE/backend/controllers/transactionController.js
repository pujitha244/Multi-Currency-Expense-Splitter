import Expense from '../models/Expense.js';
import Group from '../models/Group.js';

// @desc    Get all transactions with filtering
// @route   GET /api/transactions
// @access  Private
export const getTransactions = async (req, res) => {
  try {
    const { search, groupId } = req.query;
    
    // First, find groups the user belongs to
    const userGroups = await Group.find({ members: req.user._id });
    const userGroupIds = userGroups.map(g => g._id);

    let query = { groupId: { $in: userGroupIds } };

    if (groupId && groupId !== 'all') {
      query.groupId = groupId;
    }

    let expenses = await Expense.find(query)
      .populate('groupId', 'name')
      .populate('paidBy', 'name')
      .sort({ createdAt: -1 });

    // Filter by group name if search is provided
    if (search) {
      const searchLower = search.toLowerCase();
      expenses = expenses.filter(exp => 
        (exp.groupId?.name || '').toLowerCase().includes(searchLower) ||
        (exp.description || '').toLowerCase().includes(searchLower)
      );
    }

    res.json(expenses);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
