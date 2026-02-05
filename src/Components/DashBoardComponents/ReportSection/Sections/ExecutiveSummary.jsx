import React from 'react';
import { calculateThreatLevel, getThreatLabel } from '../../../../utils/reportCalculations';
import { predictMatchOutcome } from '../../../../utils/reportCalculations';
import MatchPrediction from '../Widgets/MatchPrediction';
import { IoShield, IoTrophy, IoTime, IoFlame } from 'react-icons/io5';

const ExecutiveSummary = ({ teamA, teamB, teamAStats, teamBStats, match }) => {
  const threatA = calculateThreatLevel(teamAStats);
  const threatB = calculateThreatLevel(teamBStats);
  const threatLabelA = getThreatLabel(threatA);
  const threatLabelB = getThreatLabel(threatB);
  
  const prediction = predictMatchOutcome(teamAStats, teamBStats);

  const formatMatchTime = (isoString) => {
    if (!isoString) return 'TBD';
    const date = new Date(isoString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-lg border-2 border-blue-200 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 px-6 py-4 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <IoShield className="text-3xl" />
          Executive Summary
        </h2>
        <p className="text-blue-100 text-sm mt-1">AI-Powered Match Intelligence Report</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Match Info */}
        {match && (
          <div className="bg-white rounded-lg p-4 border border-gray-200">
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <IoTrophy className="text-yellow-500 text-xl mx-auto mb-1" />
                <p className="text-xs text-gray-600">Tournament</p>
                <p className="font-semibold text-gray-900 text-sm">{match.tournament.name}</p>
              </div>
              <div>
                <IoTime className="text-blue-500 text-xl mx-auto mb-1" />
                <p className="text-xs text-gray-600">Match Time</p>
                <p className="font-semibold text-gray-900 text-sm">{formatMatchTime(match.startTime)}</p>
              </div>
              <div>
                <IoFlame className="text-orange-500 text-xl mx-auto mb-1" />
                <p className="text-xs text-gray-600">Format</p>
                <p className="font-semibold text-gray-900 text-sm">{match.format}</p>
              </div>
            </div>
          </div>
        )}

        {/* Teams Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Team A */}
          <div className="bg-white rounded-lg p-4 border-2 border-blue-300">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900">{teamA.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold bg-${threatLabelA.color}-100 text-${threatLabelA.color}-700`}>
                {threatLabelA.emoji} {threatLabelA.label}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div>
                <p className="text-gray-600 text-xs">Win Rate</p>
                <p className="font-bold text-blue-600">{teamAStats.winRate.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-gray-600 text-xs">K/D</p>
                <p className="font-bold text-gray-900">{teamAStats.kd}</p>
              </div>
              <div>
                <p className="text-gray-600 text-xs">Games</p>
                <p className="font-bold text-gray-900">{teamAStats.gamesPlayed}</p>
              </div>
            </div>
          </div>

          {/* Team B */}
          <div className="bg-white rounded-lg p-4 border-2 border-orange-300">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-gray-900">{teamB.name}</h3>
              <span className={`px-3 py-1 rounded-full text-xs font-bold bg-${threatLabelB.color}-100 text-${threatLabelB.color}-700`}>
                {threatLabelB.emoji} {threatLabelB.label}
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div>
                <p className="text-gray-600 text-xs">Win Rate</p>
                <p className="font-bold text-orange-600">{teamBStats.winRate.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-gray-600 text-xs">K/D</p>
                <p className="font-bold text-gray-900">{teamBStats.kd}</p>
              </div>
              <div>
                <p className="text-gray-600 text-xs">Games</p>
                <p className="font-bold text-gray-900">{teamBStats.gamesPlayed}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Match Prediction */}
        <MatchPrediction
          teamA={teamA}
          teamB={teamB}
          prediction={prediction}
        />
      </div>
    </div>
  );
};

export default ExecutiveSummary;
