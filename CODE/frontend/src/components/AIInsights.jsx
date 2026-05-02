import { Zap, TrendingUp, DollarSign, PieChart } from 'lucide-react';

const AIInsights = ({ expenses, balances, group }) => {
  if (!expenses || expenses.length === 0) return null;

  const generateInsights = () => {
    const insights = [];
    
    // 1. Total Group Spending
    const totalSpent = expenses.reduce((acc, exp) => acc + (exp.baseAmount || exp.amount), 0);
    insights.push({
      icon: <DollarSign className="w-4 h-4 text-emerald-500" />,
      title: 'Total Group Volume',
      text: `The group has processed a total of ${group.baseCurrency} ${totalSpent.toFixed(2)} in expenses.`,
      color: 'bg-emerald-50'
    });

    // 2. Top Spender
    const spenderMap = {};
    expenses.forEach(exp => {
      const name = exp.paidBy?.name || 'Unknown';
      spenderMap[name] = (spenderMap[name] || 0) + (exp.baseAmount || exp.amount);
    });
    
    const topSpender = Object.entries(spenderMap).sort((a, b) => b[1] - a[1])[0];
    if (topSpender) {
      insights.push({
        icon: <TrendingUp className="w-4 h-4 text-app-primary" />,
        title: 'Lead Contributor',
        text: `${topSpender[0]} has paid the most (${group.baseCurrency} ${topSpender[1].toFixed(2)}), covering ${((topSpender[1]/totalSpent)*100).toFixed(1)}% of total costs.`,
        color: 'bg-indigo-50'
      });
    }

    // 3. Category Breakdown (Description-based heuristic)
    const foodKeywords = ['food', 'restaurant', 'dinner', 'lunch', 'breakfast', 'pizza', 'cafe'];
    const travelKeywords = ['uber', 'taxi', 'flight', 'gas', 'train', 'bus', 'fuel'];
    
    let foodSpent = 0;
    let travelSpent = 0;
    
    expenses.forEach(exp => {
      const desc = exp.description.toLowerCase();
      if (foodKeywords.some(k => desc.includes(k))) foodSpent += (exp.baseAmount || exp.amount);
      else if (travelKeywords.some(k => desc.includes(k))) travelSpent += (exp.baseAmount || exp.amount);
    });

    if (foodSpent > totalSpent * 0.4) {
      insights.push({
        icon: <PieChart className="w-4 h-4 text-orange-500" />,
        title: 'Spending Pattern',
        text: `Over 40% of expenses are related to dining out. Consider cooking together to save!`,
        color: 'bg-orange-50'
      });
    } else if (travelSpent > totalSpent * 0.3) {
      insights.push({
        icon: <PieChart className="w-4 h-4 text-blue-500" />,
        title: 'Travel Alert',
        text: `Travel costs are a major part of this group's budget. Check for group discounts!`,
        color: 'bg-blue-50'
      });
    }

    // 4. Settlement Efficiency
    if (balances?.settlements?.length > 0) {
      insights.push({
        icon: <Zap className="w-4 h-4 text-amber-500" />,
        title: 'Debt Reduction',
        text: `By following the suggested settlements, you can clear all debts in just ${balances.settlements.length} transactions.`,
        color: 'bg-amber-50'
      });
    }

    return insights;
  };

  const insights = generateInsights();

  return (
    <div className="rounded-3xl p-8 bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.02)] mt-8 slide-up">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 rounded-2xl bg-amber-50 flex items-center justify-center">
          <Zap className="w-6 h-6 text-amber-500" />
        </div>
        <div>
          <h3 className="text-[18px] font-bold text-app-text tracking-tight">AI Smart Insights</h3>
          <p className="text-[12px] text-gray-400 font-medium">Automatic expense analysis</p>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map((insight, idx) => (
          <div key={idx} className={`p-6 rounded-3xl border border-gray-50 transition-all hover:scale-[1.02] duration-300 ${insight.color}`}>
            <div className="flex items-center gap-2.5 mb-2.5">
              <div className="p-1.5 rounded-lg bg-white/50 border border-white/20 shadow-sm">
                {insight.icon}
              </div>
              <span className="text-[11px] font-bold text-gray-500 uppercase tracking-widest">{insight.title}</span>
            </div>
            <p className="text-[14px] text-app-text font-medium leading-relaxed">
              {insight.text}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AIInsights;
