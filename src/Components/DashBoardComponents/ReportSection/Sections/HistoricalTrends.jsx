import React from 'react';
import { useTeamComparison } from '../../../../hooks/useTeamComparison';
import TrendChart from '../Widgets/TrendChart';
import { IoTrendingUp, IoTrendingDown } from 'react-icons/io5';

const HistoricalTrends = ({ teamA, teamB }) => {
  const { teamAStats: stats1M_A, teamBStats: stats1M_B } = useTeamComparison(teamA?.id, teamB?.id, 'LAST_MONTH');
  const { teamAStats: stats3M_A, teamBStats: stats3M_B } = useTeamComparison(teamA?.id, teamB?.id, 'LAST_3_MONTHS');
  const { teamAStats: stats6M_A, teamBStats: stats6M_B } = useTeamComparison(teamA?.id, teamB?.id, 'LAST_6_MONTHS');
  const { teamAStats: stats1Y_A, teamBStats: stats1Y_B } = useTeamComparison(teamA?.id, teamB?.id, 'LAST_YEAR');

  const getTrendData = (stats1m, stats3m, stats6m, stats1y) => {
    return [
      { period: '1 Month', wr: stats1m?.winRate || 0, games: stats1m?.gamesPlayed || 0 },
      { period: '3 Months', wr: stats3m?.winRate || 0, games: stats3m?.gamesPlayed || 0 },
      { period: '6 Months', wr: stats6m?.winRate || 0, games: stats6m?.gamesPlayed || 0 },
      { period: '1 Year', wr: stats1y?.winRate || 0, games: stats1y?.gamesPlayed || 0 }
    ].filter(d => d.wr > 0);
  };

  const teamATrend = getTrendData(stats1M_A, stats3M_A, stats6M_A, stats1Y_A);
  const teamBTrend = getTrendData(stats1M_B, stats3M_B, stats6M_B, stats1Y_B);

  const getTrendDirection = (data) => {
    if (data.length < 2) return { direction: '→', color: 'gray', label: 'Stable' };
    const recent = data[0].wr;
    const oldest = data[data.length - 1].wr;
    const diff = recent - oldest;
    
    if (diff > 5) return { direction: '↗', color: 'green', label: 'Improving' };
    if (diff < -5) return { direction: '↘', color: 'red', label: 'Declining' };
    return { direction: '→', color: 'gray', label: 'Stable' };
  };

  const trendA = getTrendDirection(teamATrend);
  const trendB = getTrendDirection(teamBTrend);

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-indigo-500 to-blue-500 px-6 py-4 text-white">
        <h2 className="text-2xl font-bold">Historical Performance</h2>
        <p className="text-indigo-100 text-sm mt-1">Multi-timeframe trend analysis</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Trend Summary */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-blue-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{teamA.name}</h3>
              {trendA.direction === '↗' ? (
                <IoTrendingUp className={`text-2xl text-${trendA.color}-500`} />
              ) : trendA.direction === '↘' ? (
                <IoTrendingDown className={`text-2xl text-${trendA.color}-500`} />
              ) : (
                <span className="text-2xl">→</span>
              )}
            </div>
            <p className={`text-${trendA.color}-600 font-semibold`}>
              {trendA.label} {trendA.direction}
            </p>
          </div>

          <div className="bg-orange-50 rounded-lg p-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{teamB.name}</h3>
              {trendB.direction === '↗' ? (
                <IoTrendingUp className={`text-2xl text-${trendB.color}-500`} />
              ) : trendB.direction === '↘' ? (
                <IoTrendingDown className={`text-2xl text-${trendB.color}-500`} />
              ) : (
                <span className="text-2xl">→</span>
              )}
            </div>
            <p className={`text-${trendB.color}-600 font-semibold`}>
              {trendB.label} {trendB.direction}
            </p>
          </div>
        </div>

        {/* Chart */}
        <TrendChart
          teamA={teamA}
          teamB={teamB}
          teamATrend={teamATrend}
          teamBTrend={teamBTrend}
        />

        {/* Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200 bg-gray-50">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Period</th>
                <th className="text-center py-3 px-4 font-semibold text-blue-600">{teamA.name}</th>
                <th className="text-center py-3 px-4 font-semibold text-orange-600">{teamB.name}</th>
              </tr>
            </thead>
            <tbody>
              {teamATrend.map((dataA, index) => {
                const dataB = teamBTrend[index];
                return (
                  <tr key={index} className="border-b border-gray-100">
                    <td className="py-3 px-4 font-medium text-gray-700">{dataA.period}</td>
                    <td className="py-3 px-4 text-center">
                      <span className="font-semibold text-blue-600">{dataA.wr.toFixed(1)}%</span>
                      <span className="text-gray-500 text-xs ml-2">({dataA.games}G)</span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      {dataB ? (
                        <>
                          <span className="font-semibold text-orange-600">{dataB.wr.toFixed(1)}%</span>
                          <span className="text-gray-500 text-xs ml-2">({dataB.games}G)</span>
                        </>
                      ) : (
                        <span className="text-gray-400">N/A</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default HistoricalTrends;
