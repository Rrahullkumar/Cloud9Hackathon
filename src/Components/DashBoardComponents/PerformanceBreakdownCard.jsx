// src/Components/DashBoardComponents/PerformanceBreakdownCard.jsx
import { IoStatsChart, IoTrendingUp, IoTrendingDown } from 'react-icons/io5';
import { RiSwordLine } from 'react-icons/ri';

const PerformanceBreakdownCard = ({ stats }) => {
  if (!stats) return null;

  const metrics = [
    {
      label: 'Avg Kills per Game',
      value: stats.avgKills,
      icon: <RiSwordLine className="w-4 h-4" />,
      color: 'text-green-600',
      bgColor: 'bg-green-50'
    },
    {
      label: 'Avg Deaths per Round',
      value: stats.avgDeaths,
      icon: <IoStatsChart className="w-4 h-4" />,
      color: 'text-red-600',
      bgColor: 'bg-red-50'
    },
    {
      label: 'Total Rounds Played',
      value: stats.roundsPlayed,
      icon: <IoStatsChart className="w-4 h-4" />,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50'
    },
    {
      label: 'Best Performance',
      value: `${stats.maxKills} kills`,
      icon: <IoTrendingUp className="w-4 h-4" />,
      color: 'text-purple-600',
      bgColor: 'bg-purple-50'
    },
    {
      label: 'Worst Performance',
      value: `${stats.minKills} kills`,
      icon: <IoTrendingDown className="w-4 h-4" />,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50'
    }
  ];

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
          <IoStatsChart className="w-4 h-4 text-blue-600" />
        </div>
        <h3 className="text-gray-900 font-semibold text-sm uppercase tracking-wide">
          Performance Breakdown
        </h3>
      </div>

      <div className="flex flex-col gap-3">
        {metrics.map((metric, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg ${metric.bgColor} flex items-center justify-center ${metric.color}`}>
                {metric.icon}
              </div>
              <span className="text-xs text-gray-600 font-medium">
                {metric.label}
              </span>
            </div>
            <p className="text-gray-900 font-bold text-lg">
              {metric.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PerformanceBreakdownCard;
