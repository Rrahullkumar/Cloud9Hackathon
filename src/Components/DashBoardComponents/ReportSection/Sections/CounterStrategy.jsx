import React from 'react';
import { generateCounterStrategies } from '../../../../utils/aiInsights';
import { generateInsights } from '../../../../utils/reportCalculations';
import { IoShield, IoCheckmarkCircle, IoCloseCircle, IoFlash } from 'react-icons/io5';

const CounterStrategy = ({ teamA, teamB, opponentStats }) => {
  const strategies = generateCounterStrategies(opponentStats, teamB.name);
  const insights = generateInsights(opponentStats, opponentStats); // Self-comparison for weaknesses

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'border-red-300 bg-red-50';
      case 'medium':
        return 'border-yellow-300 bg-yellow-50';
      default:
        return 'border-blue-300 bg-blue-50';
    }
  };

  const getPriorityBadge = (priority) => {
    const colors = {
      high: 'bg-red-500 text-white',
      medium: 'bg-yellow-500 text-white',
      low: 'bg-blue-500 text-white'
    };
    return (
      <span className={`px-2 py-1 rounded-full text-xs font-bold ${colors[priority]}`}>
        {priority.toUpperCase()}
      </span>
    );
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-red-600 to-orange-600 px-6 py-4 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <IoShield className="text-3xl" />
          Counter-Strategy Playbook
        </h2>
        <p className="text-red-100 text-sm mt-1">Actionable tactics vs {teamB.name}</p>
      </div>

      <div className="p-6 space-y-6">
        {/* SWOT Analysis */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Strengths to Exploit */}
          <div className="border-2 border-green-200 rounded-lg p-4 bg-green-50">
            <h3 className="font-bold text-green-900 mb-3 flex items-center gap-2">
              <IoCheckmarkCircle className="text-xl" />
              Your Advantages
            </h3>
            <ul className="space-y-2 text-sm">
              {insights.advantages.length > 0 ? (
                insights.advantages.map((advantage, index) => (
                  <li key={index} className="flex items-start gap-2 text-green-800">
                    <span className="text-green-600 mt-0.5">✓</span>
                    <span>{advantage}</span>
                  </li>
                ))
              ) : (
                <li className="text-green-700">Even matchup - no clear advantages</li>
              )}
            </ul>
          </div>

          {/* Opponent Weaknesses */}
          <div className="border-2 border-red-200 rounded-lg p-4 bg-red-50">
            <h3 className="font-bold text-red-900 mb-3 flex items-center gap-2">
              <IoCloseCircle className="text-xl" />
              Opponent Weaknesses
            </h3>
            <ul className="space-y-2 text-sm">
              {insights.weaknesses.length > 0 ? (
                insights.weaknesses.map((weakness, index) => (
                  <li key={index} className="flex items-start gap-2 text-red-800">
                    <span className="text-red-600 mt-0.5">✗</span>
                    <span>{weakness}</span>
                  </li>
                ))
              ) : (
                <li className="text-red-700">Strong opponent - minimal weaknesses detected</li>
              )}
            </ul>
          </div>
        </div>

        {/* Recommended Strategies */}
        <div>
          <h3 className="font-bold text-gray-900 text-lg mb-4 flex items-center gap-2">
            <IoFlash className="text-yellow-500" />
            Recommended Game Plan
          </h3>
          <div className="space-y-4">
            {strategies.map((strategy, index) => (
              <div
                key={index}
                className={`border-2 rounded-lg p-4 ${getPriorityColor(strategy.priority)}`}
              >
                <div className="flex items-start justify-between mb-2">
                  <h4 className="font-bold text-gray-900">{strategy.strategy}</h4>
                  {getPriorityBadge(strategy.priority)}
                </div>
                <p className="text-gray-700 text-sm">{strategy.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Tactical Recommendations */}
        <div className="bg-linear-to-br from-purple-50 to-blue-50 border-2 border-purple-200 rounded-lg p-6">
          <h3 className="font-bold text-purple-900 text-lg mb-4">
            🎯 Tactical Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Early Game (Rounds 1-4)</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Apply aggressive pressure</li>
                <li>• Force aim duels to test opponent</li>
                <li>• Establish map control early</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Mid Game (Rounds 5-8)</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Exploit identified weaknesses</li>
                <li>• Maintain economic advantage</li>
                <li>• Rotate quickly to catch off-guard</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Late Game (Rounds 9-12)</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Close out decisively</li>
                <li>• Don't give free rounds</li>
                <li>• Play for round wins, not kills</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 mb-2">Overtime/Clutch</h4>
              <ul className="space-y-1 text-gray-700">
                <li>• Stay composed under pressure</li>
                <li>• Trust your practice</li>
                <li>• Focus on fundamentals</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Ban/Pick Recommendations */}
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-3">
            📋 Pre-Match Recommendations
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="font-medium text-gray-700 mb-2">Mental Preparation</p>
              <p className="text-gray-600">Review opponent VODs, discuss strats, build confidence</p>
            </div>
            <div>
              <p className="font-medium text-gray-700 mb-2">Communication</p>
              <p className="text-gray-600">Clear callouts, positive vibes, trust teammates</p>
            </div>
            <div>
              <p className="font-medium text-gray-700 mb-2">Adaptability</p>
              <p className="text-gray-600">Be ready to adjust strategy based on opponent's plays</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CounterStrategy;
