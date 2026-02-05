import React from 'react';
import { generateAIInsights } from '../../../../utils/aiInsights';
import { predictMatchOutcome } from '../../../../utils/reportCalculations';
import { IoSparkles, IoInformationCircle, IoWarning, IoCheckmarkCircle } from 'react-icons/io5';

const AIInsights = ({ teamA, teamB, teamAStats, teamBStats }) => {
  const insights = generateAIInsights(teamAStats, teamBStats, teamA.name, teamB.name);
  const prediction = predictMatchOutcome(teamAStats, teamBStats);

  const getInsightIcon = (type) => {
    switch (type) {
      case 'advantage':
        return <IoCheckmarkCircle className="text-green-500" />;
      case 'warning':
        return <IoWarning className="text-orange-500" />;
      case 'danger':
        return <IoWarning className="text-red-500" />;
      case 'opportunity':
        return <IoSparkles className="text-purple-500" />;
      default:
        return <IoInformationCircle className="text-blue-500" />;
    }
  };

  const getInsightBgColor = (type) => {
    switch (type) {
      case 'advantage':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-orange-50 border-orange-200';
      case 'danger':
        return 'bg-red-50 border-red-200';
      case 'opportunity':
        return 'bg-purple-50 border-purple-200';
      default:
        return 'bg-blue-50 border-blue-200';
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="bg-linear-to-r from-purple-600 to-pink-600 px-6 py-4 text-white">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <IoSparkles className="text-3xl" />
          AI-Generated Insights
        </h2>
        <p className="text-purple-100 text-sm mt-1">Intelligent match analysis</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Match Prediction */}
        <div className="bg-linear-to-br from-purple-100 to-pink-100 rounded-lg p-6 border-2 border-purple-300">
          <h3 className="font-bold text-purple-900 text-lg mb-4 flex items-center gap-2">
            🎯 Match Prediction
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">Predicted Winner</p>
              <p className="text-2xl font-bold text-purple-600">
                {prediction.winner === 'A' ? teamA.name : teamB.name}
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">Confidence</p>
              <p className="text-2xl font-bold text-purple-600">
                {prediction.confidence}%
              </p>
            </div>
            <div className="bg-white rounded-lg p-4 text-center">
              <p className="text-sm text-gray-600 mb-1">Expected Score</p>
              <p className="text-2xl font-bold text-purple-600">
                {prediction.score}
              </p>
            </div>
          </div>
          <div className="mt-4 bg-white rounded-lg p-4">
            <p className="text-sm text-gray-700">
              <strong>Reasoning:</strong> Based on statistical analysis, {prediction.winner === 'A' ? teamA.name : teamB.name} has 
              a {prediction.winner === 'A' ? prediction.probabilityA : prediction.probabilityB}% probability of winning 
              due to superior overall metrics and current form.
            </p>
          </div>
        </div>

        {/* Key Insights */}
        <div>
          <h3 className="font-bold text-gray-900 text-lg mb-4">Key Insights</h3>
          <div className="space-y-3">
            {insights.length > 0 ? (
              insights.map((insight, index) => (
                <div
                  key={index}
                  className={`flex items-start gap-3 p-4 rounded-lg border ${getInsightBgColor(insight.type)}`}
                >
                  <div className="text-2xl mt-0.5">
                    {getInsightIcon(insight.type)}
                  </div>
                  <p className="flex-1 text-gray-800">{insight.text}</p>
                </div>
              ))
            ) : (
              <p className="text-gray-600 text-center py-4">
                Generating insights based on available data...
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIInsights;
