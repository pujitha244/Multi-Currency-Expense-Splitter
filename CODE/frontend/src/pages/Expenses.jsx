import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { GroupContext } from '../context/GroupContext';
import { Receipt, Search, Filter, ArrowUpRight } from 'lucide-react';

const Expenses = () => {
  const { groups } = useContext(GroupContext);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGroup, setSelectedGroup] = useState('all');

  const fetchTransactions = async (search = '', groupId = 'all') => {
    try {
      setLoading(true);
      const res = await axios.get('/api/transactions', {
        params: { search, groupId }
      });
      setFilteredExpenses(res.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
      alert('Failed to fetch transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (groups.length > 0) {
      fetchTransactions(searchTerm, selectedGroup);
    }
  }, [groups]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      fetchTransactions(searchTerm, selectedGroup);
    }
  };

  const handleGroupChange = (e) => {
    const val = e.target.value;
    setSelectedGroup(val);
    fetchTransactions(searchTerm, val);
  };


  return (
    <div className="p-8 max-w-6xl mx-auto fade-in">
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
        <div>
          <h1 className="text-[28px] font-bold text-app-text tracking-tight">Transactions</h1>
          <p className="text-[14px] text-gray-400 font-medium">History of all expenses across your groups</p>
        </div>
      </header>

      <div className="flex flex-col md:flex-row gap-4 mb-8">
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input 
            type="text" 
            placeholder="Search by group name or description (Press Enter)..." 
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-gray-100 bg-white text-black text-[14px] focus:ring-2 focus:ring-app-primary/10 transition-all"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400 mr-1" />
          <select 
            className="px-4 py-3 rounded-2xl border border-gray-100 bg-white text-black text-[14px] font-medium focus:ring-2 focus:ring-app-primary/10 transition-all min-w-[180px]"
            value={selectedGroup}
            onChange={handleGroupChange}
          >
            <option value="all">All Groups</option>
            {groups.map(g => (
              <option key={g._id} value={g._id}>{g.name}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-50">
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Expense</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Group</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Payer</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr><td colSpan="5" className="px-6 py-10 text-center text-gray-400">Loading transactions...</td></tr>
              ) : filteredExpenses.length === 0 ? (
                <tr><td colSpan="5" className="px-6 py-10 text-center text-gray-400 font-bold">No transactions found.</td></tr>
              ) : (
                filteredExpenses.map((exp, i) => (
                  <tr key={exp._id} className="hover:bg-gray-50/50 transition-colors slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-indigo-50 flex items-center justify-center text-app-primary">
                          <Receipt className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-app-text text-[15px]">{exp.description}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="px-3 py-1 rounded-lg bg-gray-50 text-gray-500 font-bold text-[11px] border border-gray-100">{exp.groupId?.name || 'N/A'}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-app-primary/10 flex items-center justify-center text-[10px] font-bold text-app-primary uppercase">{(exp.paidBy?.name || 'U')[0]}</div>
                        <span className="text-[14px] text-gray-600 font-medium">{exp.paidBy?.name || 'Unknown'}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-[13px] text-gray-400 font-medium">{new Date(exp.createdAt).toLocaleDateString()}</span>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-1 font-bold text-app-text text-[16px]">
                        <span className="text-[12px] text-gray-400 font-medium mr-1">{exp.currency}</span>
                        {exp.amount.toLocaleString()}
                        <ArrowUpRight className="w-3.5 h-3.5 text-gray-300" />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Expenses;
