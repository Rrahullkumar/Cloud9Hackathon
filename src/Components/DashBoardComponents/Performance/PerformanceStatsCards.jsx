import React from 'react';
import { IoGameController, IoSkull, IoTrophy, IoGrid } from 'react-icons/io5';

const PerformanceStatsCards = ({ stats }) => {
  const avgKillsPerGame = (stats.totalKills / stats.gamesPlayed).toFixed(1);
  const avgDeathsPerGame = (stats.totalDeaths / stats.gamesPlayed).toFixed(1);
  const roundsPerGame = (stats.roundsPlayed / stats.gamesPlayed).toFixed(1);

  const cards = [
    {
      label: 'Avg Kills/Game',
      value: avgKillsPerGame,
      icon: IoGameController,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50/50',
      borderColor: 'border-blue-200'
    },
    {
      label: 'Avg Deaths/Game',
      value: avgDeathsPerGame,
      icon: IoSkull,
      color: 'text-rose-600',
      bgColor: 'bg-rose-50/50',
      borderColor: 'border-rose-200'
    },
    {
      label: 'K/D Ratio',
      value: stats.kd,
      icon: IoTrophy,
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50/50',
      borderColor: 'border-emerald-200'
    },
    {
      label: 'Rounds/Game',
      value: roundsPerGame,
      icon: IoGrid,
      color: 'text-violet-600',
      bgColor: 'bg-violet-50/50',
      borderColor: 'border-violet-200'
    }
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-xl font-bold text-slate-900">Performance Metrics</h3>
        <p className="text-sm text-slate-500 mt-1">Key statistics breakdown</p>
      </div>

      {/* Vertical Stats */}
      <div className="space-y-4">
        {cards.map((card, index) => (
          <div
            key={index}
            className={`flex items-center justify-between p-5 rounded-xl border ${card.borderColor} ${card.bgColor} transition-all hover:shadow-sm`}
          >
            {/* Left: Icon + Label */}
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg bg-white border ${card.borderColor}`}>
                <card.icon className={`${card.color} text-xl`} />
              </div>
              <p className="text-sm font-semibold text-slate-700">{card.label}</p>
            </div>

            {/* Right: Value */}
            <p className={`text-3xl font-bold ${card.color}`}>
              {card.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerformanceStatsCards;
