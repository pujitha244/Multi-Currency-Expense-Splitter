import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  Receipt, 
  Wallet, 
  PieChart, 
  Settings, 
  HelpCircle,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" />, path: '/dashboard' },
    { name: 'Groups', icon: <Users className="w-5 h-5" />, path: '/groups' },
    { name: 'Expenses', icon: <Receipt className="w-5 h-5" />, path: '/expenses' },
    { name: 'Settlements', icon: <Wallet className="w-5 h-5" />, path: '/settlements' },
    { name: 'Reports', icon: <PieChart className="w-5 h-5" />, path: '/reports' },
    { name: 'Settings', icon: <Settings className="w-5 h-5" />, path: '/settings' },
  ];

  return (
    <aside className="w-64 h-screen bg-white border-r border-gray-100 flex flex-col sticky top-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-app-primary flex items-center justify-center shadow-lg shadow-app-primary/20">
          <Wallet className="text-white w-6 h-6" />
        </div>
        <h1 className="text-[15px] font-bold text-app-text leading-tight">
          Multi-Currency<br/><span className="text-app-primary">Expense Splitter</span>
        </h1>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-app-primary/10 text-app-primary' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`${isActive ? 'text-app-primary' : 'text-gray-400 group-hover:text-app-primary'} transition-colors`}>
                  {item.icon}
                </span>
                <span className="text-[13.5px] font-semibold">{item.name}</span>
              </div>
              {isActive && <div className="w-1.5 h-1.5 rounded-full bg-app-primary shadow-[0_0_8px_rgba(99,102,241,0.6)]" />}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 mt-auto">
        <div className="bg-app-primary/5 rounded-2xl p-4 mb-4 border border-app-primary/10">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-app-primary/20 flex items-center justify-center">
              <HelpCircle className="w-4 h-4 text-app-primary" />
            </div>
            <span className="text-[12px] font-bold text-app-text">Need Help?</span>
          </div>
          <p className="text-[11px] text-gray-500 mb-3">Get support for your account and features.</p>
          <Link to="/support" className="block w-full py-2 rounded-lg bg-app-primary text-white text-center text-[11px] font-bold shadow-sm hover:opacity-90">
            Contact Support
          </Link>
        </div>

        <button 
          onClick={logout}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-gray-500 hover:bg-red-50 hover:text-red-500 transition-all border border-transparent hover:border-red-100"
        >
          <div className="flex items-center gap-3">
            <LogOut className="w-5 h-5" />
            <span className="text-[13.5px] font-semibold">Logout</span>
          </div>
          <ChevronRight className="w-4 h-4 opacity-50" />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
