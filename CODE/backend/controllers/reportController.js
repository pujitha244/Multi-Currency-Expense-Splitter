import PDFDocument from 'pdfkit-table';
import Group from '../models/Group.js';
import Expense from '../models/Expense.js';
import Balance from '../models/Balance.js';

// @desc    Generate PDF report for a group
// @route   GET /api/reports/:groupId
// @access  Private
export const generateGroupReport = async (req, res) => {
  try {
    const { groupId } = req.params;
    const group = await Group.findById(groupId).populate('members', 'name email');
    if (!group) return res.status(404).json({ message: 'Group not found' });

    const expenses = await Expense.find({ groupId }).populate('paidBy', 'name');
    const balances = await Balance.find({ groupId });

    const doc = new PDFDocument({ margin: 30, size: 'A4' });

    // Stream the PDF directly to the response
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=group-report-${groupId}.pdf`);
    doc.pipe(res);

    // Title
    doc.fontSize(20).fillColor('#6366F1').text('Expense Splitter - Group Report', { align: 'center' });
    doc.moveDown();

    // Group Info
    doc.fontSize(14).fillColor('#000000').text(`Group Name: ${group.name}`);
    doc.fontSize(12).fillColor('#666666').text(`Description: ${group.description || 'No description'}`);
    doc.text(`Base Currency: ${group.baseCurrency}`);
    doc.text(`Members: ${group.members.length}`);
    doc.moveDown();

    // Members Section
    doc.fontSize(16).fillColor('#000000').text('Members List', { underline: true });
    group.members.forEach((m, i) => {
      doc.fontSize(11).fillColor('#333333').text(`${i + 1}. ${m.name} (${m.email})`);
    });
    doc.moveDown();

    // Expenses Table
    const totalAmount = expenses.reduce((acc, exp) => acc + exp.baseAmount, 0);
    doc.fontSize(16).fillColor('#000000').text(`Expenses (Total: ${group.baseCurrency} ${totalAmount.toFixed(2)})`, { underline: true });
    doc.moveDown(0.5);

    const expenseTable = {
      title: "Transactions",
      headers: ["Description", "Paid By", "Amount", "Currency", "Date"],
      rows: expenses.map(e => [
        e.description,
        e.paidBy?.name || 'Unknown',
        e.amount.toString(),
        e.currency,
        new Date(e.createdAt).toLocaleDateString()
      ])
    };

    await doc.table(expenseTable, { 
      prepareHeader: () => doc.font("Helvetica-Bold").fontSize(10),
      prepareRow: (row, indexColumn, indexRow, rectRow, rectCell) => doc.font("Helvetica").fontSize(10)
    });

    doc.moveDown();

    // Settlements Table
    doc.fontSize(16).fillColor('#000000').text('Split Summary (Required Settlements)', { underline: true });
    doc.moveDown(0.5);

    const settlementTable = {
      title: "Settlements",
      headers: ["From", "To", "Amount"],
      rows: balances.map(s => {
          const fromMember = group.members.find(m => m._id.toString() === s.from.toString());
          const toMember = group.members.find(m => m._id.toString() === s.to.toString());
          return [
            fromMember?.name || 'User',
            toMember?.name || 'User',
            `${group.baseCurrency} ${s.amount}`
          ];
      })
    };

    if (settlementTable.rows.length > 0) {
        await doc.table(settlementTable, {
            prepareHeader: () => doc.font("Helvetica-Bold").fontSize(10),
            prepareRow: () => doc.font("Helvetica").fontSize(10)
        });
    } else {
        doc.fontSize(11).text('No settlements required. Everyone is even!');
    }

    doc.end();
  } catch (error) {
    console.error(error);
    if (!res.headersSent) {
      res.status(500).json({ message: error.message });
    }
  }
};
