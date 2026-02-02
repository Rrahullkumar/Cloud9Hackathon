import React from 'react';
import { useTeamComparison } from '../../../../hooks/useTeamComparison';
import WinProbabilityMeter from '../Widgets/WinProbabilityMeter';
import RadarComparison from '../Widgets/RadarComparison';
import StatBattleBar from '../Widgets/StatBattleBar';
import { IoTrophy, IoSkull, IoPeople, IoFlame } from 'react-icons/io5';

const BattleArena = ({ teamA, teamB }) => {
  const { teamAStats, teamBStats, loading, error } = useTeamComparison(
    teamA?.id,
    teamB?.id,
    'LAST_3_MONTHS'
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        <span className="ml-3 text-gray-600">Loading comparison...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Error: {error}</p>
      </div>
    );
  }

  if (!teamAStats || !teamBStats) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">Unable to load statistics for comparison</p>
      </div>
    );
  }

  const stats = [
    {
      label: 'K/D Ratio',
      icon: IoTrophy,
      valueA: teamAStats.kd,
      valueB: teamBStats.kd,
      format: (v) => v,
      higherIsBetter: true
    },
    {
      label: 'Win Rate',
      icon: IoFlame,
      valueA: teamAStats.winRate,
      valueB: teamBStats.winRate,
      format: (v) => `${v.toFixed(1)}%`,
      higherIsBetter: true
    },
    {
      label: 'Avg Kills/Game',
      icon: IoSkull,
      valueA: (teamAStats.totalKills / teamAStats.gamesPlayed).toFixed(1),
      valueB: (teamBStats.totalKills / teamBStats.gamesPlayed).toFixed(1),
      format: (v) => v,
      higherIsBetter: true
    },
    {
      label: 'Avg Assists/Game',
      icon: IoPeople,
      valueA: (teamAStats.totalAssists / teamAStats.gamesPlayed).toFixed(1),
      valueB: (teamBStats.totalAssists / teamBStats.gamesPlayed).toFixed(1),
      format: (v) => v,
      higherIsBetter: true
    },
    {
      label: 'Games Played',
      icon: IoTrophy,
      valueA: teamAStats.gamesPlayed,
      valueB: teamBStats.gamesPlayed,
      format: (v) => v,
      higherIsBetter: false
    }
  ];

  return (
    <div className="space-y-6">
      {/* Team Headers */}
      <div className="grid grid-cols-3 gap-4">
        {/* Team A */}
        <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            {teamA.logoUrl ? (
              <img src={teamA.logoUrl} alt={teamA.name} className="w-12 h-12 rounded-full bg-white p-1" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-blue-600 font-bold text-xl">
                {teamA.name.charAt(0)}
              </div>
            )}
            <div>
              <h3 className="text-xl font-bold">{teamA.name}</h3>
              <p className="text-blue-100 text-sm">{teamA.gameName}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-blue-100">Win Rate</p>
              <p className="text-2xl font-bold">{teamAStats.winRate.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-blue-100">K/D</p>
              <p className="text-2xl font-bold">{teamAStats.kd}</p>
            </div>
          </div>
        </div>

        {/* VS Center */}
        <div className="flex items-center justify-center">
          <div className="text-6xl font-bold bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
            VS
          </div>
        </div>

        {/* Team B */}
        <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg p-6 text-white">
          <div className="flex items-center gap-3 mb-4">
            {teamB.logoUrl ? (
              <img src={teamB.logoUrl} alt={teamB.name} className="w-12 h-12 rounded-full bg-white p-1" />
            ) : (
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-orange-600 font-bold text-xl">
                {teamB.name.charAt(0)}
              </div>
            )}
            <div>
              <h3 className="text-xl font-bold">{teamB.name}</h3>
              <p className="text-orange-100 text-sm">{teamB.gameName}</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-orange-100">Win Rate</p>
              <p className="text-2xl font-bold">{teamBStats.winRate.toFixed(1)}%</p>
            </div>
            <div>
              <p className="text-orange-100">K/D</p>
              <p className="text-2xl font-bold">{teamBStats.kd}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Win Probability Meter */}
      <WinProbabilityMeter teamA={teamA} teamB={teamB} teamAStats={teamAStats} teamBStats={teamBStats} />

      {/* Radar Comparison */}
      <RadarComparison teamA={teamA} teamB={teamB} teamAStats={teamAStats} teamBStats={teamBStats} />

      {/* Stat Battle Bars */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Head-to-Head Statistics</h3>
        <div className="space-y-4">
          {stats.map((stat, index) => (
            <StatBattleBar
              key={index}
              stat={stat}
              teamAName={teamA.name}
              teamBName={teamB.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default BattleArena;
