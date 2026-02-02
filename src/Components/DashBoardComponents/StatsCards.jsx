// StatsCards.jsx - Keep as is, no changes needed to the component itself

import { IoGameController, IoStatsChart, IoSkull, IoTrophy } from 'react-icons/io5';

const StatsCards = ({ stats }) => {
  if (!stats) {
    return (
      <div className="flex flex-col gap-3">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-white/5 backdrop-blur-sm rounded-lg p-4 animate-pulse">
            <div className="h-6 bg-white/10 rounded mb-2"></div>
            <div className="h-8 bg-white/10 rounded mb-1"></div>
            <div className="h-3 bg-white/10 rounded w-16"></div>
          </div>
        ))}
      </div>
    );
  }

  const cards = [
    {
      label: 'Games',
      value: stats.gamesPlayed || 0,
      icon: <IoGameController className="w-5 h-5" />,
      color: 'text-purple-400',
      bgGradient: 'from-purple-500/10 to-pink-500/10',
      border: 'border-purple-500/20'
    },
    {
      label: 'Win Rate',
      value: `${(stats.winRate || 0).toFixed(1)}%`,
      icon: <IoStatsChart className="w-5 h-5" />,
      color: 'text-orange-400',
      bgGradient: 'from-orange-500/10 to-red-500/10',
      border: 'border-orange-500/20'
    },
    {
      label: 'Total Kills',
      value: stats.totalKills || 0,
      icon: <IoSkull className="w-5 h-5" />,
      color: 'text-green-400',
      bgGradient: 'from-green-500/10 to-emerald-500/10',
      border: 'border-green-500/20'
    },
    {
      label: 'K/D Ratio',
      value: stats.kd || '0.00',
      icon: <IoTrophy className="w-5 h-5" />,
      color: 'text-blue-400',
      bgGradient: 'from-blue-500/10 to-cyan-500/10',
      border: 'border-blue-500/20'
    }
  ];

  return (
    <div className="flex flex-col gap-3">
      {cards.map((card, index) => (
        <div 
          key={index}
          className={`relative bg-gradient-to-br ${card.bgGradient} backdrop-blur-sm border ${card.border} rounded-lg p-4 group hover:scale-[1.02] transition-all duration-200 overflow-hidden`}
        >
          {/* Subtle shine effect on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-white/0 via-white/5 to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          
          <div className="relative">
            {/* Icon and Label Row */}
            <div className="flex items-center justify-between mb-3">
              <div className={`${card.color} opacity-70`}>
                {card.icon}
              </div>
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-medium">
                {card.label}
              </span>
            </div>
            
            {/* Value */}
            <div className="text-right">
              <h4 className="text-3xl font-bold text-blue-500 tracking-tight">
                {card.value}
              </h4>
            </div>
            
            {/* Bottom accent line */}
            <div className={`absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r ${card.color.replace('text-', 'from-')} to-transparent opacity-50`} />
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
