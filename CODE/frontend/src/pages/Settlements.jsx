import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { GroupContext } from '../context/GroupContext';
import { Scale, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

const Settlements = () => {
  const { groups } = useContext(GroupContext);
  const [groupBalances, setGroupBalances] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAllBalances = async (showLoader = true) => {
    try {
      if (showLoader) setLoading(true);
      const promises = groups.map(g => axios.get(`/api/expenses/group/${g._id}/balances`));
      const results = await Promise.all(promises);
      const processed = results.map((res, index) => ({
        ...res.data,
        groupId: groups[index]._id,
        groupName: groups[index].name,
        currency: groups[index].baseCurrency,
        members: groups[index].members
      }));
      setGroupBalances(processed);
    } catch (error) {
      console.error('Error fetching all balances:', error);
    } finally {
      if (showLoader) setLoading(false);
    }
  };

  const handleSettle = async (groupId, fromId, toId, amount, currency) => {
    try {
      await axios.post('/api/expenses', {
        groupId,
        amount,
        currency,
        description: 'Settlement',
        participants: [toId],
        paidBy: fromId
      });
      fetchAllBalances(false);
    } catch (error) {
      console.error('Error settling up:', error);
      alert('Failed to settle up');
    }
  };

  useEffect(() => {
    if (groups.length > 0) {
      fetchAllBalances();
    }
  }, [groups]);

  return (
    <div className="p-8 max-w-5xl mx-auto fade-in">
      <header className="mb-10">
        <h1 className="text-[28px] font-bold text-app-text tracking-tight">Settlements</h1>
        <p className="text-[14px] text-gray-400 font-medium">Clear your debts and track who owes you</p>
      </header>

      {loading ? (
        <div className="py-20 text-center text-gray-400">Calculating balances...</div>
      ) : (
        <div className="grid grid-cols-1 gap-8">
          {groupBalances.map((gb, i) => (
            <div key={gb.groupId} className="bg-white rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] p-8 slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center">
                    <Scale className="w-6 h-6 text-amber-500" />
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-app-text">{gb.groupName}</h3>
                    <p className="text-[12px] text-gray-400 font-medium">Base Currency: {gb.currency}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`px-4 py-1.5 rounded-full font-bold text-[11px] uppercase tracking-wider ${gb.settlements.length === 0 ? 'bg-green-50 text-green-500' : 'bg-red-50 text-red-500'}`}>
                    {gb.settlements.length === 0 ? 'Settled Up' : `${gb.settlements.length} Pending`}
                  </span>
                </div>
              </div>

              {gb.settlements.length === 0 ? (
                <div className="flex flex-col items-center py-10 text-center">
                  <div className="w-16 h-16 rounded-full bg-green-50 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-green-500" />
                  </div>
                  <h4 className="text-[17px] font-bold text-app-text mb-1">Everyone is even!</h4>
                  <p className="text-gray-400 text-[14px]">No settlements are required for this group.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {gb.settlements.map((s, idx) => {
                    const fromName = gb.members.find(m => m._id === s.from)?.name || 'User';
                    const toName = gb.members.find(m => m._id === s.to)?.name || 'User';
                    return (
                      <div key={idx} className="p-6 rounded-2xl bg-gray-50/50 border border-gray-100 group hover:border-app-primary/20 transition-all duration-300">
                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[14px] font-bold text-red-500 border border-red-50">{fromName[0]}</div>
                            <div>
                              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Payer</p>
                              <p className="text-[15px] font-bold text-app-text">{fromName}</p>
                            </div>
                          </div>
                          <ArrowRight className="w-5 h-5 text-gray-300 group-hover:text-app-primary transition-colors" />
                          <div className="flex items-center gap-3 text-right">
                            <div>
                              <p className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Receiver</p>
                              <p className="text-[15px] font-bold text-app-text">{toName}</p>
                            </div>
                            <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-[14px] font-bold text-green-500 border border-green-50">{toName[0]}</div>
                          </div>
                        </div>
                        <div className="flex flex-col gap-4 pt-4 border-t border-gray-100/50">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Zap className="w-4 h-4 text-app-primary" />
                              <span className="text-[12px] font-bold text-app-primary uppercase tracking-widest">Suggested Payment</span>
                            </div>
                            <span className="text-[20px] font-bold text-app-text">{gb.currency} {s.amount.toLocaleString()}</span>
                          </div>
                          <button
                            onClick={() => handleSettle(gb.groupId, s.from, s.to, s.amount, gb.currency)}
                            className="w-full py-2 bg-app-primary text-white rounded-xl font-bold text-sm hover:bg-app-primary/90 transition-colors flex items-center justify-center gap-2"
                          >
                            <CheckCircle2 className="w-4 h-4" />
                            Mark as Settled
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Settlements;
