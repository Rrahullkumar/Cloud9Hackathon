import React from 'react';
import { IoTrophy, IoFlame, IoPeople, IoStatsChart } from 'react-icons/io5';

const TopPerformersCards = ({ players }) => {
  // Find top performers
  const mvp = players.reduce((max, p) => (parseFloat(p.kd) > parseFloat(max.kd) ? p : max), players[0]);
  const topFragger = players.reduce((max, p) => (p.totalKills > max.totalKills ? p : max), players[0]);
  const bestSupport = players.reduce((max, p) => (p.totalAssists > max.totalAssists ? p : max), players[0]);
  
  // Most consistent (lowest kill variance)
  const mostConsistent = players.reduce((min, p) => {
    const variance = p.maxKills - p.minKills;
    const minVariance = min.maxKills - min.minKills;
    return variance < minVariance ? p : min;
  }, players[0]);

  const topPerformers = [
    {
      title: 'MVP',
      subtitle: 'Highest K/D',
      player: mvp,
      value: mvp.kd,
      icon: IoTrophy,
      color: 'from-yellow-400 to-orange-500'
    },
    {
      title: 'Top Fragger',
      subtitle: 'Most Kills',
      player: topFragger,
      value: topFragger.totalKills,
      icon: IoFlame,
      color: 'from-red-400 to-pink-500'
    },
    {
      title: 'Best Support',
      subtitle: 'Most Assists',
      player: bestSupport,
      value: bestSupport.totalAssists,
      icon: IoPeople,
      color: 'from-blue-400 to-cyan-500'
    },
    {
      title: 'Most Consistent',
      subtitle: 'Lowest Variance',
      player: mostConsistent,
      value: `${mostConsistent.minKills}-${mostConsistent.maxKills}`,
      icon: IoStatsChart,
      color: 'from-green-400 to-emerald-500'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {topPerformers.map((perf, index) => {
        const Icon = perf.icon;
        return (
          <div
            key={index}
            className="bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${perf.color} flex items-center justify-center`}>
                <Icon className="text-white text-xl" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{perf.title}</h4>
                <p className="text-xs text-gray-500">{perf.subtitle}</p>
              </div>
            </div>
            <div className="flex items-end justify-between">
              <div>
                <p className="text-2xl font-bold text-gray-900">{perf.value}</p>
                <p className="text-sm text-gray-600 mt-1">{perf.player.nickname}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default TopPerformersCards;
