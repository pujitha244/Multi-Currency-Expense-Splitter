import { useState, useEffect } from 'react';
import axios from 'axios';
import { PlusCircle } from 'lucide-react';

const ExpenseForm = ({ group, onExpenseAdded }) => {
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState(0);
  const [currency, setCurrency] = useState('USD');
  const [paidBy, setPaidBy] = useState('');
  const [loading, setLoading] = useState(false);
  const [participants, setParticipants] = useState([]);

  useEffect(() => {
    if (group?.members) {
      setParticipants(group.members.map(m => (m._id ? m._id : m)));
      // Default paidBy to the first member or empty
      if (group.members.length > 0) {
        setPaidBy(group.members[0]._id || group.members[0]);
      }
      // Update currency to group's base currency when group changes
      if (group.baseCurrency) {
        setCurrency(group.baseCurrency);
      }
    }
  }, [group]);

  const handleToggle = (id) => {
    if (participants.includes(id)) {
      setParticipants(participants.filter(p => p !== id));
    } else {
      setParticipants([...participants, id]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!amount || !description || participants.length === 0 || !paidBy) return;
    setLoading(true);

    try {
      await axios.post('/api/expenses', {
        groupId: group._id,
        amount: Number(amount),
        currency,
        description,
        participants,
        paidBy
      });
      setDescription('');
      setAmount(0);
      onExpenseAdded();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6 mb-8 slide-up">
      <h3 className="text-[17px] font-bold text-app-text mb-6 flex items-center gap-2.5">
        <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center">
          <PlusCircle className="w-4 h-4 text-app-primary" />
        </div>
        Record New Expense
      </h3>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
          <div className="md:col-span-2">
            <label className="block mb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Description</label>
            <input 
              type="text" 
              placeholder="e.g., Team Dinner" 
              className="w-full px-4 py-3 rounded-xl border border-gray-100 text-[14px] font-medium bg-white text-app-text focus:ring-2 focus:ring-app-primary/10 transition-all"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          
          <div>
            <label className="block mb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Amount</label>
            <input 
              type="number" 
              placeholder="0.00" 
              className="w-full px-4 py-3 rounded-xl border border-gray-100 text-[14px] font-medium bg-white text-app-text focus:ring-2 focus:ring-app-primary/10 transition-all"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              min="0"
              required
            />
          </div>

          <div>
            <label className="block mb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Currency</label>
            <select 
              className="w-full px-4 py-3 rounded-xl border border-gray-100 text-[14px] font-medium bg-white text-app-text focus:ring-2 focus:ring-app-primary/10 transition-all"
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
            >
              <option value="USD">USD</option>
              <option value="INR">INR</option>
              <option value="EUR">EUR</option>
              <option value="GBP">GBP</option>
              <option value="AED">AED</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block mb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Paid By</label>
            <select 
              className="w-full px-4 py-3 rounded-xl border border-gray-100 text-[14px] font-medium bg-white text-app-text focus:ring-2 focus:ring-app-primary/10 transition-all"
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value)}
              required
            >
              {group?.members?.map(m => (
                <option key={m._id || m} value={m._id || m}>{m.name || 'User'}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block mb-3 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Split Between</label>
          <div className="flex flex-wrap gap-2">
            {group?.members?.map(m => (
              <label 
                key={m._id || m} 
                className={`flex items-center gap-2 px-4 py-2 rounded-xl cursor-pointer transition-all border ${
                  participants.includes(m._id || m) 
                    ? 'bg-app-primary/10 border-app-primary/20 text-app-primary' 
                    : 'bg-white border-gray-100 text-gray-400'
                }`}
              >
                <input 
                  type="checkbox" 
                  checked={participants.includes(m._id || m)}
                  onChange={() => handleToggle(m._id || m)}
                  className="hidden"
                />
                <span className="text-[12px] font-bold uppercase tracking-wide">{m.name || 'User'}</span>
              </label>
            ))}
          </div>
        </div>

        <button 
          type="submit" 
          disabled={loading || participants.length === 0}
          className="w-full btn-gradient py-3.5 rounded-xl font-bold text-[14px] disabled:opacity-50 transition-all flex items-center justify-center gap-2"
        >
          {loading ? 'Processing...' : 'Add Expense Entry'}
        </button>
      </form>
    </div>
  );
};

export default ExpenseForm;
