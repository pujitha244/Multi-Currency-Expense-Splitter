/**
 * Utility to export expense data to CSV
 * @param {Array} expenses - Array of expense objects
 * @param {String} groupName - Name of the group for the filename
 */
export const exportToCSV = (expenses, groupName) => {
  if (!expenses || expenses.length === 0) return;

  const headers = ['Description', 'Amount', 'Currency', 'Paid By', 'Date', 'Category'];
  
  const rows = expenses.map(exp => [
    `"${exp.description.replace(/"/g, '""')}"`,
    exp.amount,
    exp.currency,
    `"${exp.paidBy?.name || 'Unknown'}"`,
    new Date(exp.createdAt).toLocaleDateString(),
    `"${exp.category || 'General'}"`
  ]);

  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  
  const filename = `${groupName.replace(/\s+/g, '_')}_expenses_${new Date().toISOString().split('T')[0]}.csv`;
  
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
