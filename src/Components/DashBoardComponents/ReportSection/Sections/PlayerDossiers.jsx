import React from 'react';
import PlayerCard from '../Widgets/PlayerCard';
import { IoPeople } from 'react-icons/io5';

const PlayerDossiers = ({ teamA, teamB, teamAStats, teamBStats }) => {
  // Since we don't have individual player data, we'll simulate based on team stats
  const generateMockPlayers = (teamStats, teamName) => {
    const avgKills = teamStats.avgKills;
    const avgDeaths = teamStats.avgDeaths;
    
    // Generate 5 mock players with distributed stats
    return [
      {
        name: `Player 1`,
        role: 'Entry Fragger',
        kd: (parseFloat(teamStats.kd) * 1.1).toFixed(2),
        avgKills: (avgKills * 1.15).toFixed(1),
        avgDeaths: (avgDeaths * 1.2).toFixed(1),
        threat: 85
      },
      {
        name: `Player 2`,
        role: 'Duelist',
        kd: (parseFloat(teamStats.kd) * 1.05).toFixed(2),
        avgKills: (avgKills * 1.08).toFixed(1),
        avgDeaths: (avgDeaths * 1.05).toFixed(1),
        threat: 78
      },
      {
        name: `Player 3`,
        role: 'Flex',
        kd: teamStats.kd,
        avgKills: avgKills.toFixed(1),
        avgDeaths: avgDeaths.toFixed(1),
        threat: 70
      },
      {
        name: `Player 4`,
        role: 'Support',
        kd: (parseFloat(teamStats.kd) * 0.95).toFixed(2),
        avgKills: (avgKills * 0.92).toFixed(1),
        avgDeaths: (avgDeaths * 0.95).toFixed(1),
        threat: 65
      },
      {
        name: `Player 5`,
        role: 'Sentinel',
        kd: (parseFloat(teamStats.kd) * 0.90).toFixed(2),
        avgKills: (avgKills * 0.85).toFixed(1),
        avgDeaths: (avgDeaths * 0.90).toFixed(1),
        threat: 60
      }
    ];
  };

  const teamAPlayers = generateMockPlayers(teamAStats, teamA.name);
  const teamBPlayers = generateMockPlayers(teamBStats, teamB.name);

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-green-500 to-teal-500 px-6 py-4 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <IoPeople className="text-3xl" />
          Player Dossiers
        </h2>
        <p className="text-green-100 text-sm mt-1">Individual threat assessment (Simulated)</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Team A Players */}
        <div>
          <h3 className="font-semibold text-lg text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-4 h-4 bg-blue-500 rounded-full"></span>
            {teamA.name} Roster
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teamAPlayers.map((player, index) => (
              <PlayerCard key={index} player={player} color="blue" />
            ))}
          </div>
        </div>

        {/* Team B Players */}
        <div>
          <h3 className="font-semibold text-lg text-gray-900 mb-4 flex items-center gap-2">
            <span className="w-4 h-4 bg-orange-500 rounded-full"></span>
            {teamB.name} Roster
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teamBPlayers.map((player, index) => (
              <PlayerCard key={index} player={player} color="orange" />
            ))}
          </div>
        </div>

        {/* Note */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> Player data is simulated based on team statistics. 
            Individual player stats are distributed proportionally from team averages.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PlayerDossiers;
