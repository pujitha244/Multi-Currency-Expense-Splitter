import { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, useSearchParams } from 'react-router-dom';
import { UserPlus } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { register } = useContext(AuthContext);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(name, email, password);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="h-full w-full flex items-center justify-center p-4 fade-in bg-[#fdfdff]">
      <div className="w-full max-w-sm slide-up">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-5 bg-gradient-to-br from-app-secondary to-app-accent shadow-lg shadow-app-secondary/30">
            <UserPlus className="text-white w-8 h-8" />
          </div>
          <h1 className="text-[26px] text-app-text font-bold tracking-tight">Multi-Currency</h1>
          <p className="text-[14px] text-gray-500 font-medium">Expense Splitter Dashboard</p>
        </div>

        <div className="rounded-3xl p-8 bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
          <h2 className="text-[20px] font-bold text-app-text mb-6">Create Account</h2>
          
          {error && (
            <div className="p-3 mb-6 text-[13px] font-medium text-red-600 bg-red-50 border border-red-100 rounded-xl flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1.5 text-[12px] font-bold text-gray-400 uppercase tracking-wider">Full Name</label>
              <input 
                type="text" 
                placeholder="Farhana Ahmed" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] font-medium transition-all bg-white text-black focus:ring-2 focus:ring-app-primary/10" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
              />
            </div>

            <div>
              <label className="block mb-1.5 text-[12px] font-bold text-gray-400 uppercase tracking-wider">Email Address</label>
              <input 
                type="email" 
                placeholder="farhana@email.com" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] font-medium transition-all bg-white text-black focus:ring-2 focus:ring-app-primary/10" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            
            <div>
              <label className="block mb-1.5 text-[12px] font-bold text-gray-400 uppercase tracking-wider">Password</label>
              <input 
                type="password" 
                placeholder="••••••••" 
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] font-medium transition-all bg-white text-black focus:ring-2 focus:ring-app-primary/10" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required 
              />
            </div>
            
            <button type="submit" className="w-full py-3.5 mt-2 rounded-xl text-white font-bold bg-gradient-to-r from-app-secondary to-app-accent text-[14px] shadow-lg shadow-app-secondary/20 hover:scale-[1.02] active:scale-[0.98] transition-all">
              Create Account
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-gray-50 text-center">
            <p className="text-[13px] text-gray-500 font-medium">
              Already have an account? <Link to="/login" className="text-app-primary font-bold hover:underline">Sign In</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
