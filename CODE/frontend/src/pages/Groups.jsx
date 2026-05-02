import { useContext, useEffect, useState } from 'react';
import { GroupContext } from '../context/GroupContext';
import { Plus, Users, ChevronRight, Plane, Utensils, Map, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Groups = () => {
  const { groups, fetchGroups, createGroup } = useContext(GroupContext);
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [currency, setCurrency] = useState('USD');
  const navigate = useNavigate();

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

  useEffect(() => {
    fetchGroups();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await createGroup({ name, description: desc, baseCurrency: currency });
    setIsCreating(false);
    setName('');
    setDesc('');
  };

  return (
    <div className="p-8 max-w-6xl mx-auto fade-in">
      <header className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-[28px] font-bold text-app-text tracking-tight">Expense Groups</h1>
          <p className="text-[14px] text-gray-400 font-medium">Manage and track your collective expenses</p>
        </div>
        <button 
          onClick={() => setIsCreating(!isCreating)} 
          className="btn-gradient px-6 py-3 rounded-xl font-bold text-[14px] shadow-lg shadow-app-primary/20 flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> New Group
        </button>
      </header>

      {isCreating && (
        <div className="mb-10 bg-white p-8 rounded-3xl border border-app-primary/10 shadow-[0_10px_40px_rgba(99,102,241,0.05)] slide-up">
          <h2 className="text-[18px] font-bold text-app-text mb-6">Create New Group</h2>
          <form onSubmit={handleCreate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Group Name</label>
                <input 
                  type="text" placeholder="e.g., Summer Trip 2024" required 
                  className="w-full px-4 py-3 border border-gray-100 rounded-xl font-medium focus:ring-2 focus:ring-app-primary/10 transition-all bg-white text-black" 
                  value={name} onChange={e => setName(e.target.value)} 
                />
              </div>
              <div>
                <label className="block mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Base Currency</label>
                <select 
                  className="w-full px-4 py-3 border border-gray-100 rounded-xl font-medium focus:ring-2 focus:ring-app-primary/10 transition-all bg-white text-black"
                  value={currency} onChange={e => setCurrency(e.target.value)}
                >
                  <option value="USD">USD - US Dollar</option>
                  <option value="INR">INR - Indian Rupee</option>
                  <option value="EUR">EUR - Euro</option>
                  <option value="GBP">GBP - British Pound</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Description</label>
              <input 
                type="text" placeholder="What is this group for?" 
                className="w-full px-4 py-3 border border-gray-100 rounded-xl font-medium focus:ring-2 focus:ring-app-primary/10 transition-all" 
                value={desc} onChange={e => setDesc(e.target.value)} 
              />
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" className="flex-1 btn-gradient py-4 rounded-xl font-bold text-[14px]">Initialize Group</button>
              <button type="button" onClick={() => setIsCreating(false)} className="px-8 py-4 rounded-xl font-bold text-[14px] text-gray-400 hover:bg-gray-50 transition-all">Cancel</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((g, i) => (
          <div 
            key={g._id} 
            className="group bg-white p-6 rounded-3xl border border-gray-50 shadow-[0_4px_20px_rgba(0,0,0,0.02)] hover:shadow-[0_10px_40px_rgba(0,0,0,0.06)] hover:border-app-primary/10 cursor-pointer slide-up transition-all duration-300 relative overflow-hidden" 
            style={{ animationDelay: `${i * 0.1}s` }} 
            onClick={() => navigate(`/groups/${g._id}`)}
          >
            <div className="absolute top-0 right-0 p-4">
              <span className="px-2.5 py-1 rounded-lg font-bold text-[10px] bg-gray-50 text-gray-400 group-hover:bg-app-primary/10 group-hover:text-app-primary transition-colors">{g.baseCurrency}</span>
            </div>

            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 transition-transform group-hover:scale-110 duration-300 ${
              i % 3 === 0 ? 'bg-indigo-50 text-app-primary' : i % 3 === 1 ? 'bg-purple-50 text-app-secondary' : 'bg-pink-50 text-app-accent'
            }`}>
              {i % 3 === 0 ? <Plane className="w-6 h-6" /> : i % 3 === 1 ? <Utensils className="w-6 h-6" /> : <Map className="w-6 h-6" />}
            </div>

            <h3 className="text-[17px] font-bold text-app-text mb-1 group-hover:text-app-primary transition-colors">{g.name}</h3>
            <p className="text-[13px] text-gray-400 line-clamp-1 mb-4">{g.description || 'No description provided'}</p>

            <div className="flex items-center justify-between pt-4 border-t border-gray-50">
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-gray-500">
                <Users className="w-3.5 h-3.5" />
                <span>{g.members.length} Members</span>
              </div>
              <div className="flex items-center gap-3">
                <button 
                  onClick={(e) => handleDeleteGroup(g._id, e)}
                  className="p-2 rounded-lg text-gray-300 hover:text-red-500 hover:bg-red-50 transition-all"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-app-primary group-hover:translate-x-1 transition-all" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Groups;
