import React from 'react';
import { IoTrophy, IoSkull, IoPeople } from 'react-icons/io5';

const PlayerCard = ({ playerStats, onClick }) => {
  const kdColor = playerStats.kd >= 1.0 ? 'text-green-600' : 'text-red-600';
  const wrColor = playerStats.winRate >= 50 ? 'text-green-600' : 'text-red-600';

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg border border-gray-200 p-5 hover:shadow-lg hover:border-orange-300 transition-all cursor-pointer group"
    >
      {/* Player Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          {/* Avatar Placeholder */}
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold text-lg">
            {playerStats.nickname.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 group-hover:text-orange-600 transition-colors">
              {playerStats.nickname}
            </h3>
            <p className="text-xs text-gray-500">{playerStats.gamesPlayed} Games</p>
          </div>
        </div>
      </div>

      {/* Main Stats */}
      <div className="space-y-3">
        {/* K/D and Win Rate */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-600 mb-1">K/D Ratio</p>
            <p className={`text-xl font-bold ${kdColor}`}>{playerStats.kd}</p>
          </div>
          <div className="bg-gray-50 rounded-lg p-3">
            <p className="text-xs text-gray-600 mb-1">Win Rate</p>
            <p className={`text-xl font-bold ${wrColor}`}>{playerStats.winRate.toFixed(1)}%</p>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-gray-600">
            <IoTrophy className="text-green-600" />
            <span className="font-medium">{playerStats.avgKills}</span>
            <span className="text-xs">K/G</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <IoSkull className="text-red-600" />
            <span className="font-medium">{playerStats.avgDeaths}</span>
            <span className="text-xs">D/G</span>
          </div>
          <div className="flex items-center gap-1 text-gray-600">
            <IoPeople className="text-blue-600" />
            <span className="font-medium">{playerStats.avgAssists}</span>
            <span className="text-xs">A/G</span>
          </div>
        </div>

        {/* KDA Badge */}
        <div className="text-center py-2 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg">
          <span className="text-xs text-gray-600">KDA: </span>
          <span className="text-lg font-bold text-orange-600">{playerStats.kda}</span>
        </div>
      </div>

      {/* Click Hint */}
      <div className="mt-3 text-center">
        <span className="text-xs text-gray-400 group-hover:text-orange-500 transition-colors">
          Click for details →
        </span>
      </div>
    </div>
  );
};

export default PlayerCard;
