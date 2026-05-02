import { useState, useContext, useEffect } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { User, Mail, Shield, Save, Key, Phone } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Settings = () => {
  const { user, setUser } = useContext(AuthContext);
  const [name, setName] = useState(user?.name || '');
  const [email] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState('success');
  const navigate = useNavigate();

  const fetchProfile = async () => {
    try {
      const { data } = await axios.get('/api/auth/profile');
      setName(data.name);
      setPhone(data.phone || '');
    } catch (error) {
      console.error('Error fetching profile:', error);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const { data } = await axios.put('/api/auth/profile', { name, phone });
      setUser({ ...user, name: data.name, phone: data.phone });
      localStorage.setItem('userInfo', JSON.stringify({ ...user, name: data.name, phone: data.phone }));
      setStatus('success');
      setMessage('Profile updated successfully!');
    } catch (error) {
      setStatus('error');
      setMessage(error.response?.data?.message || 'Error updating profile');
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (!password) return;
    try {
      setLoading(true);
      await axios.put('/api/auth/profile', { password });
      setPassword('');
      setStatus('success');
      setMessage('Password updated successfully!');
    } catch (error) {
      setStatus('error');
      setMessage(error.response?.data?.message || 'Error updating password');
    } finally {
      setLoading(false);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto fade-in">
      <header className="mb-10">
        <h1 className="text-[28px] font-bold text-app-text tracking-tight">Account Settings</h1>
        <p className="text-[14px] text-gray-400 font-medium">Manage your profile and security preferences</p>
      </header>

      {message && (
        <div className={`mb-6 p-4 rounded-2xl ${status === 'error' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-indigo-50 text-app-primary border-app-primary/10'} text-[14px] font-bold border slide-up flex items-center gap-2`}>
          <div className={`w-1.5 h-1.5 rounded-full ${status === 'error' ? 'bg-red-500' : 'bg-app-primary'} animate-pulse`} />
          {message}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
          {/* Profile Section */}
          <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] slide-up">
            <h3 className="text-[17px] font-bold text-app-text mb-6 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center">
                <User className="w-4 h-4 text-app-primary" />
              </div>
              Personal Information
            </h3>
            <form onSubmit={handleUpdateProfile} className="space-y-5">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block mb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="text" 
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-100 bg-white text-black text-[14px] font-medium focus:ring-2 focus:ring-app-primary/10 transition-all"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <div>
                  <label className="block mb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input 
                      type="tel" 
                      placeholder="+1..."
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-100 bg-white text-black text-[14px] font-medium focus:ring-2 focus:ring-app-primary/10 transition-all"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="block mb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                    <input 
                      type="email" 
                      disabled
                      className="w-full pl-11 pr-4 py-3 rounded-xl border border-gray-100 bg-gray-50 text-gray-400 text-[14px] font-medium cursor-not-allowed"
                      value={email}
                    />
                  </div>
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-gradient px-6 py-3 rounded-xl font-bold text-[14px] flex items-center gap-2">
                <Save className="w-4 h-4" /> {loading ? 'Saving...' : 'Save Changes'}
              </button>
            </form>
          </section>

          {/* Security Section */}
          <section className="bg-white p-8 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] slide-up" style={{ animationDelay: '0.1s' }}>
            <h3 className="text-[17px] font-bold text-app-text mb-6 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-red-50 flex items-center justify-center">
                <Shield className="w-4 h-4 text-red-500" />
              </div>
              Security & Password
            </h3>
            <form onSubmit={handleChangePassword} className="space-y-5">
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block mb-1.5 text-[11px] font-bold text-gray-400 uppercase tracking-wider">New Password</label>
                  <input 
                    type="password" 
                    placeholder="Enter new password"
                    className="w-full px-4 py-3 rounded-xl border border-gray-100 bg-white text-black text-[14px] font-medium focus:ring-2 focus:ring-app-primary/10 transition-all"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <button type="submit" disabled={loading} className="bg-app-text text-white px-6 py-3 rounded-xl font-bold text-[14px] flex items-center gap-2 hover:opacity-90 transition-all">
                <Key className="w-4 h-4" /> {loading ? 'Updating...' : 'Update Password'}
              </button>
            </form>
          </section>
        </div>

        <div className="space-y-8">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] text-center slide-up" style={{ animationDelay: '0.2s' }}>
            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-app-primary to-app-secondary mx-auto mb-4 flex items-center justify-center text-white text-[28px] font-bold shadow-lg shadow-app-primary/20">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <h4 className="text-[18px] font-bold text-app-text">{user?.name}</h4>
            <p className="text-[12px] text-gray-400 font-medium mb-6">{user?.email}</p>
            <div className="py-3 px-4 bg-gray-50 rounded-2xl text-[12px] font-bold text-gray-500 uppercase tracking-wider">
              Standard Account
            </div>
          </div>

          <div className="bg-indigo-50/50 p-6 rounded-3xl border border-indigo-100/50 slide-up" style={{ animationDelay: '0.3s' }}>
            <h5 className="text-[14px] font-bold text-app-primary mb-2">Need help?</h5>
            <p className="text-[12px] text-gray-600 leading-relaxed mb-4">If you're having trouble with your account settings, please contact our support team.</p>
            <button onClick={() => navigate('/support')} className="text-[12px] font-bold text-app-primary hover:underline">Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
