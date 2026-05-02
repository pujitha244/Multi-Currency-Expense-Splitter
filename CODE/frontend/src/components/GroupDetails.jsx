import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import ExpenseForm from './ExpenseForm';
import AIInsights from './AIInsights';
import { exportToCSV } from '../utils/csvExport';
import { ArrowLeft, Users, Receipt, Scale, Zap, Send, ArrowRight, Trash2, Edit2, XCircle } from 'lucide-react';
import { useParams, useNavigate } from 'react-router-dom';
import { GroupContext } from '../context/GroupContext';

const GroupDetails = ({ group: propGroup, onBack: propOnBack }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { groups } = useContext(GroupContext);
  const [group, setGroup] = useState(propGroup || null);
  const [expenses, setExpenses] = useState([]);
  const [balances, setBalances] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [toastType, setToastType] = useState('success');

  useEffect(() => {
    if (!group && id) {
      const found = groups.find(g => g._id === id);
      if (found) setGroup(found);
    }
  }, [id, groups]);

  const handleBack = () => {
    if (propOnBack) propOnBack();
    else navigate('/groups');
  };

  const showToast = (msg, type = 'success') => {
    setToastMsg(msg);
    setToastType(type);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const fetchDetails = async () => {
    try {
      setLoading(true);
      const [expRes, balRes] = await Promise.all([
        axios.get(`/api/expenses/group/${group._id}`),
        axios.get(`/api/expenses/group/${group._id}/balances`)
      ]);
      setExpenses(expRes.data);
      setBalances(balRes.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (group) {
      fetchDetails();
    }
  }, [group]);

  const handleRemoveMember = async (userId) => {
    if (window.confirm('Are you sure you want to remove this member?')) {
      try {
        await axios.delete(`/api/groups/${group._id}/members`, { data: { userId } });
        showToast('Member removed');
        const updatedGroup = { ...group, members: group.members.filter(m => m._id !== userId) };
        setGroup(updatedGroup);
      } catch (error) {
        showToast('Error removing member', 'error');
      }
    }
  };

  const handleDeleteExpense = async (expenseId) => {
    if (window.confirm('Delete this expense?')) {
      try {
        await axios.delete(`/api/expenses/${expenseId}`);
        showToast('Expense deleted');
        fetchDetails();
      } catch (error) {
        showToast('Error deleting expense', 'error');
      }
    }
  };


  const handleAddMember = async (e) => {
    e.preventDefault();
    if (!inviteEmail || !inviteEmail.includes('@') || !inviteName) {
      showToast('Name and valid Email are required', 'error');
      return;
    }
    try {
      showToast('Adding member...', 'success');
      const { data } = await axios.post('/api/groups/add-member', { 
        name: inviteName, 
        email: inviteEmail, 
        groupId: group._id 
      });
      setInviteEmail('');
      setInviteName('');
      setGroup(data); // Update group with new member list
      showToast('Member added successfully!', 'success');
      fetchDetails(); // Refresh balances
    } catch (error) {
      showToast(error.response?.data?.message || 'Error adding member', 'error');
    }
  };

  if (!group && !loading) return <div className="p-20 text-center text-gray-500">Group not found. <button onClick={() => navigate('/groups')} className="text-app-primary font-bold">Go Back</button></div>;
  if (loading) return <div className="p-6 text-center text-gray-500">Loading group data...</div>;

  return (
    <div className="p-8 max-w-5xl mx-auto fade-in">
      {toastMsg && (
        <div className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl shadow-2xl shadow-app-primary/20 toast-in text-white text-[13px] font-bold flex items-center gap-3 ${toastType === 'error' ? 'bg-red-500' : 'bg-app-text'}`}>
          <div className={`w-2 h-2 rounded-full ${toastType === 'error' ? 'bg-white animate-pulse' : 'bg-green-400'}`} />
          {toastMsg}
        </div>
      )}

      <header className="flex items-center gap-6 mb-10">
        <button onClick={handleBack} className="w-12 h-12 rounded-2xl flex items-center justify-center border border-gray-100 bg-white shadow-sm hover:bg-gray-50 transition-all">
          <ArrowLeft className="w-5 h-5 text-app-text" />
        </button>
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-[28px] font-bold text-app-text tracking-tight">{group.name}</h1>
            <span className="px-3 py-1 rounded-xl font-bold text-[11px] bg-app-primary/10 text-app-primary uppercase tracking-wider">{group.baseCurrency}</span>
          </div>
          <p className="text-[14px] text-gray-400 font-medium">{group.description || 'No description provided'}</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => exportToCSV(expenses, group.name)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-100 bg-white text-[13px] font-bold text-gray-600 shadow-sm hover:bg-gray-50 transition-all"
          >
            <Send className="w-4 h-4" /> Export CSV
          </button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Expenses Section */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
              <h3 className="text-[17px] font-bold text-app-text flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-xl bg-app-primary/10 flex items-center justify-center">
                  <Receipt className="w-4 h-4 text-app-primary" />
                </div>
                Recent Expenses
              </h3>
              <span className="text-[12px] font-bold text-gray-400">{expenses.length} Records</span>
            </div>
            
            <div className="p-0">
              {expenses.length === 0 ? (
                <div className="p-12 text-center">
                  <p className="text-gray-400 font-medium text-[14px]">No expenses recorded yet.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {expenses.map((e, i) => (
                    <div key={e._id} className="flex items-center justify-between p-6 hover:bg-gray-50/50 transition-colors slide-up" style={{ animationDelay: `${i * 0.05}s` }}>
                      <div className="flex items-center gap-4">
                        <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-gray-50 text-gray-400">
                          <Receipt className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-[15px] font-bold text-app-text">{e.description}</p>
                          <p className="text-[12px] text-gray-400 font-medium">Paid by <span className="text-app-primary">{e.paidBy?.name || 'Unknown'}</span> &bull; {new Date(e.createdAt).toLocaleDateString()}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-6">
                        <div className="text-right">
                          <p className="text-[16px] font-bold text-app-text">{e.currency} {e.amount.toLocaleString()}</p>
                          <p className="text-[11px] font-bold text-gray-300 uppercase tracking-widest text-right">Confirmed</p>
                        </div>
                        <button 
                          onClick={() => handleDeleteExpense(e._id)}
                          className="p-2 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* AI Insights integration */}
          <AIInsights expenses={expenses} balances={balances} group={group} />
        </div>

        <div className="space-y-8">
          {/* Members Card */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6">
            <h3 className="text-[17px] font-bold text-app-text flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center">
                <Users className="w-4 h-4 text-app-secondary" />
              </div>
              Group Members
            </h3>
            
            <div className="space-y-3 mb-6">
              {group.members?.map(m => (
                <div key={m._id} className="flex items-center gap-3 p-2 rounded-2xl hover:bg-gray-50 transition-colors">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-[14px] bg-gradient-to-br from-app-primary to-app-secondary">
                    {(m.name || 'U')[0].toUpperCase()}
                  </div>
                  <div className="flex-1">
                    <p className="text-[14px] font-bold text-app-text">{m.name}</p>
                    <p className="text-[11px] text-gray-400 font-medium">{m.email}</p>
                  </div>
                  <button 
                    onClick={() => handleRemoveMember(m._id)}
                    className="p-1.5 rounded-lg text-gray-200 hover:text-red-400 hover:bg-red-50 transition-all"
                  >
                    <XCircle className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>

            <form onSubmit={handleAddMember} className="space-y-3 pt-6 border-t border-gray-50">
              <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider">Add Member</label>
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder="Full Name" 
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-100 text-[14px] font-medium bg-white text-black focus:ring-2 focus:ring-app-primary/10 transition-all"
                  value={inviteName}
                  onChange={(e) => setInviteName(e.target.value)}
                  required
                />
                <div className="flex gap-2">
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    className="flex-1 px-4 py-2.5 rounded-xl border border-gray-100 text-[14px] font-medium bg-white text-black focus:ring-2 focus:ring-app-primary/10 transition-all"
                    value={inviteEmail}
                    onChange={(e) => setInviteEmail(e.target.value)}
                    required
                  />
                  <button type="submit" className="px-5 py-2.5 rounded-xl bg-app-text text-white font-bold text-[13px] hover:opacity-90 transition-all">
                    Add
                  </button>
                </div>
              </div>
            </form>
          </div>

          {/* Add Expense Form Card */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6">
            <ExpenseForm group={group} onExpenseAdded={fetchDetails} />
          </div>

          {/* Settlements Card */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-6">
            <h3 className="text-[17px] font-bold text-app-text flex items-center gap-2.5 mb-6">
              <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center">
                <Scale className="w-4 h-4 text-amber-500" />
              </div>
              Settlements
            </h3>
            
            {balances?.settlements?.length === 0 ? (
               <div className="py-8 text-center bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                 <p className="text-gray-400 font-bold text-[13px]">Everyone is even!</p>
               </div>
            ) : (
              <div className="space-y-4">
                {balances?.settlements?.map((s, i) => {
                  const fromName = group.members.find(m => m._id === s.from)?.name || 'User';
                  const toName = group.members.find(m => m._id === s.to)?.name || 'User';
                  return (
                    <div key={i} className="p-4 rounded-2xl bg-gray-50 border border-gray-100 flex flex-col gap-3 slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[10px] font-bold text-red-500 border border-red-50 shadow-sm">{fromName[0]}</div>
                          <span className="text-[12px] font-bold text-app-text">{fromName}</span>
                        </div>
                        <ArrowRight className="w-4 h-4 text-gray-300" />
                        <div className="flex items-center gap-2">
                          <span className="text-[12px] font-bold text-app-text">{toName}</span>
                          <div className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[10px] font-bold text-green-500 border border-green-50 shadow-sm">{toName[0]}</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between pt-2 border-t border-gray-100/50">
                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider">Amount Due</span>
                        <span className="text-[15px] font-bold text-red-500">{group.baseCurrency} {s.amount.toLocaleString()}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupDetails;
