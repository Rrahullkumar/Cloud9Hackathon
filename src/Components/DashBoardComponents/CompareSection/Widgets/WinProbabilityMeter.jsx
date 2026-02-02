import React from 'react';
import { calculateWinProbability } from '../../../../utils/comparisonCalculations';

const WinProbabilityMeter = ({ teamA, teamB, teamAStats, teamBStats }) => {
  const teamAProbability = parseFloat(calculateWinProbability(teamAStats, teamBStats));
  const teamBProbability = (100 - teamAProbability).toFixed(1);

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="text-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Win Probability</h3>
        <p className="text-sm text-gray-600">Based on recent performance metrics</p>
      </div>

      {/* Probability Bar */}
      <div className="relative h-16 bg-gray-200 rounded-full overflow-hidden mb-4">
        {/* Team A Side */}
        <div
          className="absolute left-0 top-0 h-full bg-gradient-to-r from-blue-500 to-cyan-500 transition-all duration-1000 ease-out flex items-center justify-start pl-4"
          style={{ width: `${teamAProbability}%` }}
        >
          {teamAProbability > 15 && (
            <span className="text-white font-bold text-lg">{teamAProbability}%</span>
          )}
        </div>

        {/* Team B Side */}
        <div
          className="absolute right-0 top-0 h-full bg-gradient-to-l from-orange-500 to-red-500 transition-all duration-1000 ease-out flex items-center justify-end pr-4"
          style={{ width: `${teamBProbability}%` }}
        >
          {teamBProbability > 15 && (
            <span className="text-white font-bold text-lg">{teamBProbability}%</span>
          )}
        </div>

        {/* Center Line */}
        <div className="absolute left-1/2 top-0 h-full w-0.5 bg-white opacity-50 transform -translate-x-1/2"></div>
      </div>

      {/* Team Names */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          {teamA.logoUrl && (
            <img src={teamA.logoUrl} alt={teamA.name} className="w-6 h-6 rounded-full" />
          )}
          <span className="font-semibold text-blue-600">{teamA.name}</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-semibold text-orange-600">{teamB.name}</span>
          {teamB.logoUrl && (
            <img src={teamB.logoUrl} alt={teamB.name} className="w-6 h-6 rounded-full" />
          )}
        </div>
      </div>

      {/* Prediction Text */}
      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600">
          <span className={`font-bold ${teamAProbability > 50 ? 'text-blue-600' : 'text-orange-600'}`}>
            {teamAProbability > 50 ? teamA.name : teamB.name}
          </span>
          {' '}has a{' '}
          <span className="font-bold">
            {Math.max(teamAProbability, teamBProbability).toFixed(0)}%
          </span>
          {' '}chance to win based on current form
        </p>
      </div>
    </div>
  );
};

export default WinProbabilityMeter;
