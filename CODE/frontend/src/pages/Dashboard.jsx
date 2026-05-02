import { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { GroupContext } from '../context/GroupContext';
import { Trash2, Users, ChevronRight, Receipt, Wallet, Plus, Plane, Utensils, Map, Edit2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const { groups, fetchGroups, selectGroup, createGroup } = useContext(GroupContext);
  const [isCreating, setIsCreating] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [recentExpenses, setRecentExpenses] = useState([]);
  const navigate = useNavigate();

  const [editingGroup, setEditingGroup] = useState(null);
  const [editName, setEditName] = useState('');
  const [editDesc, setEditDesc] = useState('');

  const handleEditGroup = (g, e) => {
    e.stopPropagation();
    setEditingGroup(g._id);
    setEditName(g.name);
    setEditDesc(g.description || '');
  };

  const handleUpdateGroup = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`/api/groups/${editingGroup}`, { name: editName, description: editDesc });
      setEditingGroup(null);
      fetchGroups();
    } catch (err) {
      alert('Error updating group');
    }
  };

  const handleDeleteGroup = async (id, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this group? All expenses will be lost.')) {
      try {
        await axios.delete(`/api/groups/${id}`);
        fetchGroups();
      } catch (err) {
        alert(err.response?.data?.message || 'Error deleting group');
      }
    }
  };

  const [totalExpenses, setTotalExpenses] = useState(0);

  useEffect(() => {
    fetchGroups();
    fetchRecentActivity();
  }, []);

  const fetchRecentActivity = async () => {
    try {
      const promises = groups.map(g => axios.get(`/api/expenses/group/${g._id}`));
      const results = await Promise.all(promises);
      const flat = results.flatMap((res, i) => res.data.map(e => ({ ...e, groupName: groups[i].name })));
      setRecentExpenses(flat.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5));
      setTotalExpenses(flat.length);
    } catch (e) { console.error(e); }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    await createGroup({ name: newGroupName, description, baseCurrency: currency });
    setIsCreating(false);
    setNewGroupName('');
    setDescription('');
  };


  return (
    <div className="p-8 max-w-6xl mx-auto fade-in">
      <header className="flex items-center justify-between mb-10">
        <div>
          <p className="text-[14px] text-gray-400 font-medium">Good to see you 👋</p>
          <h1 className="text-[28px] font-bold text-app-text tracking-tight">Welcome, {user?.name}</h1>
        </div>
        <div className="flex gap-3">
          <button onClick={() => navigate('/settings')} className="px-4 py-2 rounded-xl text-[13px] font-bold text-gray-500 border border-gray-100 bg-white shadow-sm hover:bg-gray-50 transition-all">
            Manage Profile
          </button>
        </div>
      </header>

      {/* Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex items-center gap-5 cursor-pointer hover:border-app-primary/20 transition-all" onClick={() => navigate('/groups')}>
          <div className="w-14 h-14 rounded-2xl bg-indigo-50 flex items-center justify-center">
            <Users className="w-7 h-7 text-app-primary" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Total Groups</p>
            <p className="text-[24px] font-bold text-app-text leading-none">{groups.length}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex items-center gap-5 cursor-pointer hover:border-app-secondary/20 transition-all" onClick={() => navigate('/expenses')}>
          <div className="w-14 h-14 rounded-2xl bg-purple-50 flex items-center justify-center">
            <Receipt className="w-7 h-7 text-app-secondary" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Active Expenses</p>
            <p className="text-[24px] font-bold text-app-text leading-none">{totalExpenses}</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex items-center gap-5 cursor-pointer hover:border-app-accent/20 transition-all" onClick={() => navigate('/reports')}>
          <div className="w-14 h-14 rounded-2xl bg-pink-50 flex items-center justify-center">
            <Wallet className="w-7 h-7 text-app-accent" />
          </div>
          <div>
            <p className="text-[13px] font-bold text-gray-400 uppercase tracking-wider mb-0.5">Generate Report</p>
            <p className="text-[24px] font-bold text-app-text leading-none">PDF</p>
          </div>
        </div>
      </div>

      {/* Edit Group Modal-like Overlay */}
      {editingGroup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm fade-in">
          <form onSubmit={handleUpdateGroup} className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md space-y-6 slide-up">
            <h2 className="text-[20px] font-bold text-app-text">Edit Group</h2>
            <div className="space-y-4">
              <div>
                <label className="block mb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Group Name</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-100 rounded-xl font-medium bg-white text-black" value={editName} onChange={e => setEditName(e.target.value)} required />
              </div>
              <div>
                <label className="block mb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Description</label>
                <input type="text" className="w-full px-4 py-3 border border-gray-100 rounded-xl font-medium bg-white text-black" value={editDesc} onChange={e => setEditDesc(e.target.value)} />
              </div>
            </div>
            <div className="flex gap-3">
              <button type="submit" className="flex-1 btn-gradient py-3.5 rounded-xl font-bold text-[14px]">Update Group</button>
              <button type="button" onClick={() => setEditingGroup(null)} className="px-6 py-3.5 rounded-xl font-bold text-[14px] text-gray-400 hover:bg-gray-50 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-[20px] font-bold text-app-text tracking-tight">Recent Groups</h2>
            <button onClick={() => navigate('/groups')} className="text-app-primary text-[13px] font-bold hover:underline">View All</button>
          </div>
          <div className="grid grid-cols-1 gap-4">
            {groups.slice(0, 3).map((g, i) => (
              <div 
                key={g._id} 
                className="group bg-white p-5 rounded-2xl border border-gray-50 shadow-sm hover:shadow-md hover:border-app-primary/10 cursor-pointer transition-all flex items-center justify-between"
                onClick={() => navigate(`/groups/${g._id}`)}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-app-primary font-bold">{g.name[0]}</div>
                  <div>
                    <h4 className="text-[15px] font-bold text-app-text">{g.name}</h4>
                    <p className="text-[12px] text-gray-400">{g.members.length} Members</p>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button 
                    onClick={(e) => handleEditGroup(g, e)}
                    className="p-2 rounded-lg text-gray-300 hover:text-indigo-500 hover:bg-indigo-50 transition-all"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={(e) => handleDeleteGroup(g._id, e)}
                    className="p-2 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronRight className="w-4 h-4 text-gray-300" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-[20px] font-bold text-app-text tracking-tight mb-6">Recent Activity</h2>
          <div className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] overflow-hidden">
            {recentExpenses.length === 0 ? (
              <div className="p-10 text-center text-gray-400 text-[14px]">No recent activity found.</div>
            ) : (
              <div className="divide-y divide-gray-50">
                {recentExpenses.map((exp, i) => (
                  <div key={i} className="p-4 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-app-primary"><Receipt className="w-4 h-4" /></div>
                      <div>
                        <p className="text-[14px] font-bold text-app-text">{exp.description}</p>
                        <p className="text-[11px] text-gray-400 font-medium">{exp.groupName}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-[14px] font-bold text-app-text">{exp.currency} {exp.amount}</p>
                      <p className="text-[10px] text-gray-400">{new Date(exp.createdAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
