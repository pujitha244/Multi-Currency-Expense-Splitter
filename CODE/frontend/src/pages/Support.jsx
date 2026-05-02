import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import { HelpCircle, Send, MessageSquare, Clock, CheckCircle2, AlertCircle } from 'lucide-react';

const Support = () => {
  const { user } = useContext(AuthContext);
  const [subject, setSubject] = useState('General Query');
  const [message, setMessage] = useState('');
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [toast, setToast] = useState({ show: false, msg: '', type: 'success' });

  const showToast = (msg, type = 'success') => {
    setToast({ show: true, msg, type });
    setTimeout(() => setToast({ show: false, msg: '', type: 'success' }), 4000);
  };

  const fetchTickets = async () => {
    try {
      setFetching(true);
      const res = await axios.get('/api/support');
      setTickets(res.data);
    } catch (error) {
      console.error('Error fetching tickets:', error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    fetchTickets();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axios.post('/api/support', { subject, message });
      setMessage('');
      showToast('Support request sent successfully!', 'success');
      fetchTickets();
    } catch (error) {
      showToast(error.response?.data?.message || 'Failed to send request', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto fade-in">
      {toast.show && (
        <div className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 px-6 py-3 rounded-2xl shadow-2xl shadow-app-primary/20 toast-in text-white text-[13px] font-bold flex items-center gap-3 ${toast.type === 'error' ? 'bg-red-500' : 'bg-app-text'}`}>
          <div className={`w-2 h-2 rounded-full ${toast.type === 'error' ? 'bg-white animate-pulse' : 'bg-green-400'}`} />
          {toast.msg}
        </div>
      )}

      <header className="mb-10">
        <h1 className="text-[28px] font-bold text-app-text tracking-tight">Help & Support</h1>
        <p className="text-[14px] text-gray-400 font-medium">Have a question or found a bug? We're here to help.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-8">
          {/* Support Form */}
          <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] slide-up">
            <h3 className="text-[17px] font-bold text-app-text mb-6 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center">
                <MessageSquare className="w-4 h-4 text-app-primary" />
              </div>
              Submit a Ticket
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Your Name</label>
                  <input type="text" disabled value={user?.name} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-medium text-gray-400 cursor-not-allowed" />
                </div>
                <div>
                  <label className="block mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                  <input type="text" disabled value={user?.email} className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-xl font-medium text-gray-400 cursor-not-allowed" />
                </div>
              </div>
              
              <div>
                <label className="block mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Subject</label>
                <select 
                  className="w-full px-4 py-3 border border-gray-100 rounded-xl font-medium focus:ring-2 focus:ring-app-primary/10 transition-all bg-white text-black"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                >
                  <option value="General Query">General Query</option>
                  <option value="Bug Report">Bug Report</option>
                  <option value="Payment Issue">Payment Issue</option>
                </select>
              </div>

              <div>
                <label className="block mb-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Message</label>
                <textarea 
                  rows="5" 
                  placeholder="Describe your issue in detail..." 
                  className="w-full px-4 py-3 border border-gray-100 rounded-xl font-medium focus:ring-2 focus:ring-app-primary/10 transition-all resize-none bg-white text-black"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  required
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full btn-gradient py-4 rounded-xl font-bold text-[14px] shadow-lg shadow-app-primary/20 flex items-center justify-center gap-2 hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50"
              >
                {loading ? 'Sending...' : <><Send className="w-4 h-4" /> Send Request</>}
              </button>
            </form>
          </section>

          {/* Ticket History */}
          <section className="space-y-4">
            <h3 className="text-[18px] font-bold text-app-text tracking-tight mb-2">My Recent Tickets</h3>
            {fetching ? (
              <div className="py-10 text-center text-gray-400">Loading history...</div>
            ) : tickets.length === 0 ? (
              <div className="p-10 text-center bg-white rounded-3xl border-2 border-dashed border-gray-100 text-gray-400">
                You haven't submitted any tickets yet.
              </div>
            ) : (
              <div className="space-y-4">
                {tickets.map((t, i) => (
                  <div key={t._id} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm slide-up" style={{ animationDelay: `${i * 0.1}s` }}>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${t.status === 'open' ? 'bg-amber-400 animate-pulse' : t.status === 'closed' ? 'bg-green-400' : 'bg-indigo-400'}`} />
                        <span className="text-[11px] font-bold text-gray-400 uppercase tracking-widest">{t.status}</span>
                      </div>
                      <span className="text-[11px] text-gray-300 font-bold">{new Date(t.createdAt).toLocaleDateString()}</span>
                    </div>
                    <h4 className="font-bold text-app-text mb-2">{t.subject}</h4>
                    <p className="text-[13px] text-gray-500 leading-relaxed">{t.message}</p>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-app-text p-8 rounded-3xl text-white shadow-xl shadow-app-text/10 slide-up">
            <HelpCircle className="w-10 h-10 text-app-primary mb-4" />
            <h3 className="text-[20px] font-bold mb-2">Need a faster answer?</h3>
            <p className="text-white/60 text-[13px] leading-relaxed mb-6">Check our frequently asked questions for instant solutions to common problems.</p>
            <button className="w-full py-3 rounded-xl bg-white/10 border border-white/20 text-white font-bold text-[13px] hover:bg-white/20 transition-all">
              Browse FAQ
            </button>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] slide-up" style={{ animationDelay: '0.2s' }}>
            <h4 className="text-[15px] font-bold text-app-text mb-4">Support Hours</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-gray-400 font-medium">Mon - Fri</span>
                <span className="text-app-text font-bold">9:00 - 18:00</span>
              </div>
              <div className="flex items-center justify-between text-[13px]">
                <span className="text-gray-400 font-medium">Sat - Sun</span>
                <span className="text-app-text font-bold">Closed</span>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-gray-50 flex items-center gap-3 text-[12px] font-bold text-app-primary">
              <Clock className="w-4 h-4" /> Response time: ~24 hours
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Support;
