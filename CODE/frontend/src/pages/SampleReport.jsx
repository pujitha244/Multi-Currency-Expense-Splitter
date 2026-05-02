import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Receipt, Scale, PieChart } from 'lucide-react';

const SampleReport = () => {
  const navigate = useNavigate();

  const sampleData = {
    groupName: "Europe Trip 2024",
    baseCurrency: "EUR",
    members: [
      { name: "Farhana Ahmed", email: "farhana@example.com" },
      { name: "John Doe", email: "john@example.com" },
      { name: "Sarah Smith", email: "sarah@example.com" }
    ],
    expenses: [
      { description: "Hotel Booking", amount: 1200, paidBy: "Farhana Ahmed", date: "2024-03-15" },
      { description: "Dinner at Bistro", amount: 150, paidBy: "John Doe", date: "2024-03-16" },
      { description: "Museum Tickets", amount: 90, paidBy: "Sarah Smith", date: "2024-03-17" },
      { description: "Train to Paris", amount: 210, paidBy: "Farhana Ahmed", date: "2024-03-18" }
    ],
    totalAmount: 1650,
    settlements: [
      { from: "John Doe", to: "Farhana Ahmed", amount: 400 },
      { from: "Sarah Smith", to: "Farhana Ahmed", amount: 460 }
    ]
  };

  return (
    <div className="p-8 max-w-4xl mx-auto fade-in">
      <header className="flex items-center gap-6 mb-10">
        <button onClick={() => navigate(-1)} className="w-12 h-12 rounded-2xl flex items-center justify-center border border-gray-100 bg-white shadow-sm hover:bg-gray-50 transition-all">
          <ArrowLeft className="w-5 h-5 text-app-text" />
        </button>
        <div>
          <h1 className="text-[28px] font-bold text-app-text tracking-tight">Sample Report Preview</h1>
          <p className="text-[14px] text-gray-400 font-medium">This is how your group reports will look</p>
        </div>
      </header>

      <div className="bg-white rounded-[32px] border border-gray-100 shadow-[0_20px_50px_rgba(0,0,0,0.03)] overflow-hidden">
        <div className="p-10 border-b border-gray-50 bg-indigo-50/30">
          <div className="flex justify-between items-start">
            <div>
              <span className="px-3 py-1 rounded-lg bg-app-primary text-white font-bold text-[10px] uppercase tracking-widest mb-3 inline-block">SAMPLE PREVIEW</span>
              <h2 className="text-[32px] font-bold text-app-text mb-2">{sampleData.groupName}</h2>
              <div className="flex items-center gap-4 text-gray-500 font-medium text-[14px]">
                <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {sampleData.members.length} Members</span>
                <span>&bull;</span>
                <span>Base Currency: <strong>{sampleData.baseCurrency}</strong></span>
              </div>
            </div>
            <div className="text-right">
              <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-3 ml-auto">
                <PieChart className="w-8 h-8 text-app-primary" />
              </div>
              <p className="text-[12px] text-gray-400 font-bold uppercase tracking-wider">Generated on</p>
              <p className="text-[14px] text-app-text font-bold">{new Date().toLocaleDateString()}</p>
            </div>
          </div>
        </div>

        <div className="p-10 space-y-12">
          {/* Members section */}
          <div>
            <h3 className="text-[18px] font-bold text-app-text mb-6 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-purple-50 flex items-center justify-center"><Users className="w-4 h-4 text-app-secondary" /></div>
              Group Members
            </h3>
            <div className="flex flex-wrap gap-3">
              {sampleData.members.map((m, i) => (
                <div key={i} className="px-5 py-3 rounded-2xl bg-gray-50 border border-gray-100 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-app-secondary font-bold text-[12px] shadow-sm">{m.name[0]}</div>
                  <div>
                    <p className="text-[13px] font-bold text-app-text leading-tight">{m.name}</p>
                    <p className="text-[11px] text-gray-400">{m.email}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Expenses table */}
          <div>
            <h3 className="text-[18px] font-bold text-app-text mb-6 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-indigo-50 flex items-center justify-center"><Receipt className="w-4 h-4 text-app-primary" /></div>
              Transaction History
            </h3>
            <div className="rounded-2xl border border-gray-50 overflow-hidden">
              <table className="w-full">
                <thead className="bg-gray-50/50">
                  <tr>
                    <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-400 uppercase tracking-wider">Description</th>
                    <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-400 uppercase tracking-wider">Paid By</th>
                    <th className="px-6 py-4 text-left text-[11px] font-bold text-gray-400 uppercase tracking-wider">Date</th>
                    <th className="px-6 py-4 text-right text-[11px] font-bold text-gray-400 uppercase tracking-wider">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {sampleData.expenses.map((e, i) => (
                    <tr key={i}>
                      <td className="px-6 py-4 text-[14px] font-bold text-app-text">{e.description}</td>
                      <td className="px-6 py-4 text-[13px] text-gray-500">{e.paidBy}</td>
                      <td className="px-6 py-4 text-[13px] text-gray-400">{e.date}</td>
                      <td className="px-6 py-4 text-right text-[14px] font-bold text-app-text">{sampleData.baseCurrency} {e.amount.toLocaleString()}</td>
                    </tr>
                  ))}
                  <tr className="bg-gray-50/30">
                    <td colSpan="3" className="px-6 py-5 text-right text-[13px] font-bold text-gray-400 uppercase tracking-widest">Total Group Spend</td>
                    <td className="px-6 py-5 text-right text-[18px] font-black text-app-primary">{sampleData.baseCurrency} {sampleData.totalAmount.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Settlements section */}
          <div>
            <h3 className="text-[18px] font-bold text-app-text mb-6 flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-amber-50 flex items-center justify-center"><Scale className="w-4 h-4 text-amber-500" /></div>
              Final Split Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {sampleData.settlements.map((s, i) => (
                <div key={i} className="p-6 rounded-[24px] bg-white border border-gray-100 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex -space-x-2">
                      <div className="w-10 h-10 rounded-xl bg-red-50 text-red-500 flex items-center justify-center font-bold border-2 border-white shadow-sm">{s.from[0]}</div>
                      <div className="w-10 h-10 rounded-xl bg-green-50 text-green-500 flex items-center justify-center font-bold border-2 border-white shadow-sm">{s.to[0]}</div>
                    </div>
                    <div>
                      <p className="text-[13px] font-bold text-app-text">{s.from} pays {s.to}</p>
                      <p className="text-[11px] text-gray-400 font-medium uppercase tracking-wider">Settlement needed</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[17px] font-black text-app-text">{sampleData.baseCurrency} {s.amount}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-10 bg-app-text text-white text-center">
          <p className="text-[14px] text-white/60 mb-2">This is a generated preview for demonstration purposes.</p>
          <p className="text-[12px] font-medium text-white/40">Multi-Currency Expense Splitter &copy; 2024</p>
        </div>
      </div>
    </div>
  );
};

export default SampleReport;
