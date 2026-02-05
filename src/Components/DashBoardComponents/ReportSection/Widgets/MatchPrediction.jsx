import React from 'react';
import { IoTrophy } from 'react-icons/io5';

const MatchPrediction = ({ teamA, teamB, prediction }) => {
  return (
    <div className="bg-white rounded-lg border-2 border-purple-300 p-6">
      <div className="flex items-center gap-2 mb-4">
        <IoTrophy className="text-yellow-500 text-2xl" />
        <h3 className="font-bold text-gray-900 text-lg">Match Prediction</h3>
      </div>

      {/* Probability Bar */}
      <div className="relative h-12 rounded-full overflow-hidden bg-gray-200 mb-4">
        {/* Team A */}
        <div
          className="absolute left-0 top-0 h-full bg-linear-to-r from-blue-500 to-cyan-500 flex items-center justify-start pl-4 transition-all duration-1000"
          style={{ width: `${prediction.probabilityA}%` }}
        >
          {prediction.probabilityA > 20 && (
            <span className="text-white font-bold">{prediction.probabilityA}%</span>
          )}
        </div>

        {/* Team B */}
        <div
          className="absolute right-0 top-0 h-full bg-linear-to-l from-orange-500 to-red-500 flex items-center justify-end pr-4 transition-all duration-1000"
          style={{ width: `${prediction.probabilityB}%` }}
        >
          {prediction.probabilityB > 20 && (
            <span className="text-white font-bold">{prediction.probabilityB}%</span>
          )}
        </div>
      </div>

      {/* Team Names */}
      <div className="flex justify-between items-center mb-4">
        <span className="font-semibold text-blue-600">{teamA.name}</span>
        <span className="font-semibold text-orange-600">{teamB.name}</span>
      </div>

      {/* Prediction Summary */}
      <div className="bg-linear-to-r from-purple-100 to-pink-100 rounded-lg p-4 text-center">
        <p className="text-gray-700">
          <span className={`font-bold ${prediction.winner === 'A' ? 'text-blue-600' : 'text-orange-600'}`}>
            {prediction.winner === 'A' ? teamA.name : teamB.name}
          </span>
          {' '}predicted to win with{' '}
          <span className="font-bold text-purple-600">{prediction.confidence}% confidence</span>
        </p>
        <p className="text-sm text-gray-600 mt-2">
          Expected score: <span className="font-semibold">{prediction.score}</span>
        </p>
      </div>
    </div>
  );
};

export default MatchPrediction;
