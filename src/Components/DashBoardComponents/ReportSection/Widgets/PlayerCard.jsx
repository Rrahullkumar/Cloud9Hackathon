import React from 'react';

const PlayerCard = ({ player, color }) => {
  const colorClasses = {
    blue: 'border-blue-300 bg-blue-50',
    orange: 'border-orange-300 bg-orange-50'
  };

  const getThreatColor = (threat) => {
    if (threat >= 80) return 'bg-red-500';
    if (threat >= 70) return 'bg-orange-500';
    if (threat >= 60) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getThreatLabel = (threat) => {
    if (threat >= 80) return '🔴 HIGH THREAT';
    if (threat >= 70) return '🟠 MEDIUM';
    if (threat >= 60) return '🟡 MODERATE';
    return '🟢 LOW';
  };

  return (
    <div className={`border-2 rounded-lg p-4 ${colorClasses[color]} hover:shadow-lg transition-shadow`}>
      {/* Player Avatar */}
      <div className="flex items-center gap-3 mb-3">
        <div className={`w-12 h-12 rounded-full bg-linear-to-br ${color === 'blue' ? 'from-blue-400 to-blue-600' : 'from-orange-400 to-red-600'} flex items-center justify-center text-white font-bold text-lg`}>
          {player.name.charAt(0)}
        </div>
        <div>
          <h4 className="font-bold text-gray-900">{player.name}</h4>
          <p className="text-xs text-gray-600">{player.role}</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 mb-3 text-center text-sm">
        <div>
          <p className="text-gray-600 text-xs">K/D</p>
          <p className="font-bold text-gray-900">{player.kd}</p>
        </div>
        <div>
          <p className="text-gray-600 text-xs">Avg K</p>
          <p className="font-bold text-gray-900">{player.avgKills}</p>
        </div>
        <div>
          <p className="text-gray-600 text-xs">Avg D</p>
          <p className="font-bold text-gray-900">{player.avgDeaths}</p>
        </div>
      </div>

      {/* Threat Level */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-gray-600">Threat Level</span>
          <span className="text-xs font-semibold">{getThreatLabel(player.threat)}</span>
        </div>
        <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className={`h-full ${getThreatColor(player.threat)} transition-all duration-500`}
            style={{ width: `${player.threat}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
