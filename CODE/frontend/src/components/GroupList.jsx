import { useState, useEffect, useContext } from 'react';
import { GroupContext } from '../context/GroupContext';
import { ChevronRight } from 'lucide-react';

const GroupList = () => {
  const { groups, fetchGroups, createGroup, selectGroup } = useContext(GroupContext);
  const [isCreating, setIsCreating] = useState(false);
  const [newGroupName, setNewGroupName] = useState('');
  const [description, setDescription] = useState('');
  const [currency, setCurrency] = useState('USD');

  useEffect(() => {
    fetchGroups();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await createGroup({ name: newGroupName, description, baseCurrency: currency });
    setIsCreating(false);
    setNewGroupName('');
    setDescription('');
  };

  return (
    <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)]">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-[17px] font-bold text-app-text">My Expense Groups</h3>
        <button 
          onClick={() => setIsCreating(!isCreating)}
          className="text-[12px] font-bold px-4 py-2 bg-app-primary/10 text-app-primary rounded-xl hover:bg-app-primary/20 transition-all"
        >
          {isCreating ? 'Cancel' : '+ New Group'}
        </button>
      </div>

      {isCreating && (
        <form onSubmit={handleCreate} className="mb-6 bg-gray-50 p-6 rounded-2xl space-y-4 border border-gray-100 slide-up">
          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Group Name</label>
            <input 
              type="text" placeholder="e.g., Hostel Expenses" required 
              className="w-full px-4 py-2.5 border border-gray-100 rounded-xl"
              value={newGroupName} onChange={e => setNewGroupName(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Description</label>
            <input 
              type="text" placeholder="Short description..." 
              className="w-full px-4 py-2.5 border border-gray-100 rounded-xl"
              value={description} onChange={e => setDescription(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-[11px] font-bold text-gray-400 uppercase tracking-wider mb-1">Base Currency</label>
            <select 
              className="w-full px-4 py-2.5 border border-gray-100 rounded-xl"
              value={currency} onChange={e => setCurrency(e.target.value)}
            >
              <option value="USD">USD - Dollar</option>
              <option value="INR">INR - Rupee</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - Pound</option>
            </select>
          </div>
          <button type="submit" className="w-full btn-gradient py-2.5 rounded-xl font-bold text-[13px]">Create Group</button>
        </form>
      )}

      {groups.length === 0 && !isCreating ? (
        <div className="text-center py-10">
          <p className="text-gray-400 font-medium text-[14px]">No groups found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {groups.map((group, i) => (
            <div 
              key={group._id} 
              onClick={() => selectGroup(group)}
              className="p-4 border border-gray-50 rounded-2xl cursor-pointer hover:bg-gray-50 hover:border-app-primary/10 transition-all flex items-center justify-between group slide-up"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-app-primary font-bold group-hover:bg-app-primary group-hover:text-white transition-all">
                  {group.name[0].toUpperCase()}
                </div>
                <div>
                  <div className="font-bold text-app-text text-[15px]">{group.name}</div>
                  <div className="text-[11px] text-gray-400 font-bold uppercase tracking-wider">{group.members.length} Members &bull; {group.baseCurrency}</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-app-primary group-hover:translate-x-1 transition-all" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GroupList;
