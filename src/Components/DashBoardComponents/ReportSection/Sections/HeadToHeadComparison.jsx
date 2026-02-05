import React from 'react';
import { IoCheckmarkCircle, IoCloseCircle } from 'react-icons/io5';

const HeadToHeadComparison = ({ teamA, teamB, teamAStats, teamBStats }) => {
  const stats = [
    {
      label: 'Win Rate',
      valueA: `${teamAStats.winRate.toFixed(1)}%`,
      valueB: `${teamBStats.winRate.toFixed(1)}%`,
      numA: teamAStats.winRate,
      numB: teamBStats.winRate,
      higherIsBetter: true
    },
    {
      label: 'K/D Ratio',
      valueA: teamAStats.kd,
      valueB: teamBStats.kd,
      numA: parseFloat(teamAStats.kd),
      numB: parseFloat(teamBStats.kd),
      higherIsBetter: true
    },
    {
      label: 'Avg Kills/Game',
      valueA: (teamAStats.totalKills / teamAStats.gamesPlayed).toFixed(1),
      valueB: (teamBStats.totalKills / teamBStats.gamesPlayed).toFixed(1),
      numA: teamAStats.totalKills / teamAStats.gamesPlayed,
      numB: teamBStats.totalKills / teamBStats.gamesPlayed,
      higherIsBetter: true
    },
    {
      label: 'Avg Deaths/Game',
      valueA: (teamAStats.totalDeaths / teamAStats.gamesPlayed).toFixed(1),
      valueB: (teamBStats.totalDeaths / teamBStats.gamesPlayed).toFixed(1),
      numA: teamAStats.totalDeaths / teamAStats.gamesPlayed,
      numB: teamBStats.totalDeaths / teamBStats.gamesPlayed,
      higherIsBetter: false
    },
    {
      label: 'Games Played',
      valueA: teamAStats.gamesPlayed,
      valueB: teamBStats.gamesPlayed,
      numA: teamAStats.gamesPlayed,
      numB: teamBStats.gamesPlayed,
      higherIsBetter: false
    },
    {
      label: 'Current Streak',
      valueA: `${teamAStats.currentStreak > 0 ? '+' : ''}${teamAStats.currentStreak}`,
      valueB: `${teamBStats.currentStreak > 0 ? '+' : ''}${teamBStats.currentStreak}`,
      numA: teamAStats.currentStreak,
      numB: teamBStats.currentStreak,
      higherIsBetter: true
    }
  ];

  const getWinner = (stat) => {
    if (stat.higherIsBetter) {
      return stat.numA > stat.numB ? 'A' : stat.numB > stat.numA ? 'B' : 'tie';
    } else {
      return stat.numA < stat.numB ? 'A' : stat.numB < stat.numA ? 'B' : 'tie';
    }
  };

  const advantageCount = stats.reduce((count, stat) => {
    return count + (getWinner(stat) === 'A' ? 1 : 0);
  }, 0);

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-purple-500 to-pink-500 px-6 py-4 text-white">
        <h2 className="text-2xl font-bold">Head-to-Head Comparison</h2>
        <p className="text-purple-100 text-sm mt-1">Statistical breakdown</p>
      </div>

      <div className="p-6">
        {/* Summary */}
        <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-6">
          <p className="text-center text-gray-700">
            <span className="font-bold text-blue-600">{teamA.name}</span>
            {' '}has advantage in{' '}
            <span className="font-bold text-purple-600">{advantageCount} of {stats.length}</span>
            {' '}key metrics
          </p>
        </div>

        {/* Comparison Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700 bg-blue-50">
                  {teamA.name}
                </th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">
                  Metric
                </th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700 bg-orange-50">
                  {teamB.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {stats.map((stat, index) => {
                const winner = getWinner(stat);
                
                return (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-between">
                        <span className={`font-semibold ${winner === 'A' ? 'text-blue-600' : 'text-gray-600'}`}>
                          {stat.valueA}
                        </span>
                        {winner === 'A' && (
                          <IoCheckmarkCircle className="text-green-500 text-xl ml-2" />
                        )}
                      </div>
                    </td>
                    <td className="py-4 px-4 text-center font-medium text-gray-700">
                      {stat.label}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex items-center justify-between">
                        {winner === 'B' && (
                          <IoCheckmarkCircle className="text-green-500 text-xl mr-2" />
                        )}
                        <span className={`font-semibold ${winner === 'B' ? 'text-orange-600' : 'text-gray-600'}`}>
                          {stat.valueB}
                        </span>
                      </div>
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

export default HeadToHeadComparison;
