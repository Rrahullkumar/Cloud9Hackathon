import React from 'react';
import { useTeamComparison } from '../../../../hooks/useTeamComparison';
import AdvancedMetricsCards from '../Widgets/AdvancedMetricsCards';
import { 
  calculateMomentumIndex, 
  calculateConsistencyScore, 
  calculateClutchFactor,
  getPlaystyleLabel
} from '../../../../utils/comparisonCalculations';

const DeepDive = ({ teamA, teamB }) => {
  const { teamAStats, teamBStats, loading } = useTeamComparison(
    teamA?.id,
    teamB?.id,
    'LAST_3_MONTHS'
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (!teamAStats || !teamBStats) return null;

  const teamAAdvanced = {
    momentum: calculateMomentumIndex(teamAStats),
    consistency: calculateConsistencyScore(teamAStats),
    clutch: calculateClutchFactor(teamAStats),
    playstyle: getPlaystyleLabel(teamAStats)
  };

  const teamBAdvanced = {
    momentum: calculateMomentumIndex(teamBStats),
    consistency: calculateConsistencyScore(teamBStats),
    clutch: calculateClutchFactor(teamBStats),
    playstyle: getPlaystyleLabel(teamBStats)
  };

  return (
    <div className="space-y-6">
      {/* Advanced Metrics Comparison */}
      <AdvancedMetricsCards
        teamA={teamA}
        teamB={teamB}
        teamAAdvanced={teamAAdvanced}
        teamBAdvanced={teamBAdvanced}
      />

      {/* Playstyle Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Team A Playstyle */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {teamA.name} Playstyle Profile
          </h3>
          <div className="space-y-4">
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">Classification</p>
              <p className="text-2xl font-bold text-blue-600">{teamAAdvanced.playstyle}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600">Aggression</p>
                <p className="text-lg font-bold text-gray-900">
                  {parseFloat(teamAStats.kd) > 1.0 ? 'High' : 'Medium'}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600">Risk Taking</p>
                <p className="text-lg font-bold text-gray-900">
                  {teamAAdvanced.consistency < 50 ? 'High' : 'Low'}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Team B Playstyle */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            {teamB.name} Playstyle Profile
          </h3>
          <div className="space-y-4">
            <div className="bg-orange-50 rounded-lg p-4">
              <p className="text-sm text-gray-600 mb-2">Classification</p>
              <p className="text-2xl font-bold text-orange-600">{teamBAdvanced.playstyle}</p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600">Aggression</p>
                <p className="text-lg font-bold text-gray-900">
                  {parseFloat(teamBStats.kd) > 1.0 ? 'High' : 'Medium'}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-xs text-gray-600">Risk Taking</p>
                <p className="text-lg font-bold text-gray-900">
                  {teamBAdvanced.consistency < 50 ? 'High' : 'Low'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Strengths & Weaknesses */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Tactical Analysis</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Team A */}
          <div>
            <h4 className="font-semibold text-blue-600 mb-3">{teamA.name}</h4>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-green-600 mb-1">✓ Strengths</p>
                <ul className="text-sm text-gray-700 space-y-1 ml-4">
                  {parseFloat(teamAStats.kd) > 1.0 && <li>• Superior firepower (K/D {teamAStats.kd})</li>}
                  {teamAStats.winRate > 50 && <li>• Winning mentality ({teamAStats.winRate.toFixed(1)}% WR)</li>}
                  {teamAAdvanced.consistency > 60 && <li>• Consistent performance</li>}
                  {teamAStats.currentStreak > 2 && <li>• Strong current form</li>}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium text-red-600 mb-1">✗ Weaknesses</p>
                <ul className="text-sm text-gray-700 space-y-1 ml-4">
                  {parseFloat(teamAStats.kd) < 1.0 && <li>• Below average K/D ratio</li>}
                  {teamAStats.winRate < 40 && <li>• Struggling to win games</li>}
                  {teamAAdvanced.consistency < 40 && <li>• Inconsistent performances</li>}
                  {teamAStats.currentStreak < -2 && <li>• Poor recent form</li>}
                </ul>
              </div>
            </div>
          </div>

          {/* Team B */}
          <div>
            <h4 className="font-semibold text-orange-600 mb-3">{teamB.name}</h4>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-green-600 mb-1">✓ Strengths</p>
                <ul className="text-sm text-gray-700 space-y-1 ml-4">
                  {parseFloat(teamBStats.kd) > 1.0 && <li>• Superior firepower (K/D {teamBStats.kd})</li>}
                  {teamBStats.winRate > 50 && <li>• Winning mentality ({teamBStats.winRate.toFixed(1)}% WR)</li>}
                  {teamBAdvanced.consistency > 60 && <li>• Consistent performance</li>}
                  {teamBStats.currentStreak > 2 && <li>• Strong current form</li>}
                </ul>
              </div>
              <div>
                <p className="text-sm font-medium text-red-600 mb-1">✗ Weaknesses</p>
                <ul className="text-sm text-gray-700 space-y-1 ml-4">
                  {parseFloat(teamBStats.kd) < 1.0 && <li>• Below average K/D ratio</li>}
                  {teamBStats.winRate < 40 && <li>• Struggling to win games</li>}
                  {teamBAdvanced.consistency < 40 && <li>• Inconsistent performances</li>}
                  {teamBStats.currentStreak < -2 && <li>• Poor recent form</li>}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeepDive;
