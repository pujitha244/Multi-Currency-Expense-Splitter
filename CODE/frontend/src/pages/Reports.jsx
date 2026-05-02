import { useState, useContext } from 'react';
import axios from 'axios';
import { GroupContext } from '../context/GroupContext';
import { FileText, Download, PieChart, Calendar, ChevronRight, Eye } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Reports = () => {
  const { groups } = useContext(GroupContext);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleViewSample = () => {
    navigate('/sample-report');
  };

  const downloadPDF = async (groupId, groupName) => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/reports/${groupId}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${groupName.replace(/\s+/g, '_')}_Report.pdf`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading PDF:', error);
      alert('Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto fade-in">
      <header className="mb-10 text-center">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-50 mb-4">
          <PieChart className="w-8 h-8 text-app-primary" />
        </div>
        <h1 className="text-[28px] font-bold text-app-text tracking-tight">Financial Reports</h1>
        <p className="text-[14px] text-gray-400 font-medium">Export group transactions and split summaries as professional documents</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {groups.map((group, i) => (
          <div 
            key={group._id} 
            className="group bg-white p-6 rounded-3xl border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col slide-up"
            style={{ animationDelay: `${i * 0.1}s` }}
          >
            <div className="flex items-start justify-between mb-6">
              <div 
                className="flex items-center gap-4 cursor-pointer"
                onClick={() => navigate(`/groups/${group._id}`)}
              >
                <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 group-hover:bg-app-primary/10 group-hover:text-app-primary transition-all">
                  <FileText className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-[17px] font-bold text-app-text mb-0.5 group-hover:text-app-primary transition-colors">{group.name}</h3>
                  <div className="flex items-center gap-2 text-[12px] text-gray-400 font-medium">
                    <Calendar className="w-3 h-3" />
                    <span>{new Date(group.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
              <span className="px-3 py-1 rounded-lg bg-indigo-50 text-app-primary font-bold text-[11px] uppercase tracking-wider">
                {group.members.length} Members
              </span>
            </div>
            
            <div className="mt-auto pt-6 border-t border-gray-50 flex gap-3">
              <button 
                onClick={() => downloadPDF(group._id, group.name)}
                disabled={loading}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-app-text text-white font-bold text-[13px] hover:opacity-90 disabled:opacity-50 transition-all"
              >
                <Download className="w-4 h-4" /> 
                {loading ? 'Exporting...' : 'Download PDF'}
              </button>
              <button 
                onClick={() => navigate(`/groups/${group._id}`)}
                className="w-12 h-12 rounded-xl border border-gray-100 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}

        {groups.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-3xl border-2 border-dashed border-gray-100">
             <p className="text-gray-400 font-bold">No groups available to generate reports.</p>
          </div>
        )}
      </div>

      <div className="mt-12 p-8 bg-gradient-to-br from-app-primary to-app-secondary rounded-3xl text-white shadow-xl shadow-app-primary/20 slide-up" style={{ animationDelay: '0.4s' }}>
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-[20px] font-bold mb-2">Want to see a preview?</h3>
            <p className="text-white/80 text-[14px] leading-relaxed">Check out a sample report to see how we organize your group data, transactions, and final settlements.</p>
          </div>
          <button 
            onClick={handleViewSample}
            className="px-8 py-3.5 rounded-xl bg-white text-app-primary font-bold text-[14px] hover:scale-105 transition-transform flex items-center gap-2 shadow-lg"
          >
            <Eye className="w-4 h-4" /> View Sample Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default Reports;
