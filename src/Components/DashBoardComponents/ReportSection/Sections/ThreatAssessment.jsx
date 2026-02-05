import React from 'react';
import { calculateThreatLevel, getThreatLabel } from '../../../../utils/reportCalculations';
import ThreatMeter from '../Widgets/ThreatMeter';
import { IoWarning } from 'react-icons/io5';

const ThreatAssessment = ({ teamA, teamB, teamAStats, teamBStats }) => {
  const threatA = calculateThreatLevel(teamAStats);
  const threatB = calculateThreatLevel(teamBStats);

  const calculateDimensionScore = (stats, dimension) => {
    switch (dimension) {
      case 'firepower':
        return Math.min((parseFloat(stats.kd) / 1.5) * 100, 100);
      case 'form':
        return Math.min(Math.max(50 + (stats.currentStreak * 10), 0), 100);
      case 'experience':
        return Math.min((stats.gamesPlayed / 50) * 100, 100);
      case 'consistency':
        const variance = stats.maxKills - stats.minKills;
        return Math.max(0, 100 - ((variance / stats.avgKills) * 100));
      case 'momentum':
        return stats.winRate;
      default:
        return 50;
    }
  };

  const dimensions = [
    { key: 'firepower', label: 'Firepower', icon: '⚔️' },
    { key: 'form', label: 'Current Form', icon: '📈' },
    { key: 'experience', label: 'Experience', icon: '🎯' },
    { key: 'consistency', label: 'Consistency', icon: '📊' },
    { key: 'momentum', label: 'Momentum', icon: '🔥' }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-orange-500 to-red-500 px-6 py-4 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <IoWarning className="text-3xl" />
          Threat Assessment
        </h2>
        <p className="text-orange-100 text-sm mt-1">Multi-dimensional threat analysis</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Overall Threat Levels */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Team A */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">{teamA.name}</h3>
            <ThreatMeter
              score={threatA}
              label={getThreatLabel(threatA)}
              color="blue"
            />
          </div>

          {/* Team B */}
          <div>
            <h3 className="font-semibold text-gray-900 mb-4">{teamB.name}</h3>
            <ThreatMeter
              score={threatB}
              label={getThreatLabel(threatB)}
              color="orange"
            />
          </div>
        </div>

        {/* Dimensional Breakdown */}
        <div>
          <h3 className="font-semibold text-gray-900 mb-4">Dimensional Analysis</h3>
          <div className="space-y-4">
            {dimensions.map((dimension) => {
              const scoreA = calculateDimensionScore(teamAStats, dimension.key);
              const scoreB = calculateDimensionScore(teamBStats, dimension.key);

              return (
                <div key={dimension.key}>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xl">{dimension.icon}</span>
                    <span className="font-medium text-gray-700">{dimension.label}</span>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {/* Team A Score */}
                    <div className="w-16 text-right">
                      <span className="text-sm font-bold text-blue-600">
                        {scoreA.toFixed(0)}
                      </span>
                    </div>

                    {/* Bar Comparison */}
                    <div className="flex-1 flex h-8 rounded-full overflow-hidden bg-gray-100">
                      <div
                        className="bg-linear-to-r from-blue-500 to-cyan-500 flex items-center justify-end pr-2 transition-all duration-500"
                        style={{ width: `${(scoreA / (scoreA + scoreB)) * 100}%` }}
                      >
                        {scoreA > scoreB && (
                          <span className="text-white text-xs font-semibold">✓</span>
                        )}
                      </div>
                      <div
                        className="bg-linear-to-l from-orange-500 to-red-500 flex items-center justify-start pl-2 transition-all duration-500"
                        style={{ width: `${(scoreB / (scoreA + scoreB)) * 100}%` }}
                      >
                        {scoreB > scoreA && (
                          <span className="text-white text-xs font-semibold">✓</span>
                        )}
                      </div>
                    </div>

                    {/* Team B Score */}
                    <div className="w-16 text-left">
                      <span className="text-sm font-bold text-orange-600">
                        {scoreB.toFixed(0)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThreatAssessment;
