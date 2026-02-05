import React from 'react';

const ThreatMeter = ({ score, label, color }) => {
  const colorClasses = {
    blue: {
      bg: 'from-blue-500 to-cyan-500',
      text: 'text-blue-600'
    },
    orange: {
      bg: 'from-orange-500 to-red-500',
      text: 'text-orange-600'
    }
  };

  const colors = colorClasses[color] || colorClasses.blue;

  const getThreatColor = (score) => {
    if (score >= 80) return 'from-red-500 to-red-700';
    if (score >= 65) return 'from-orange-500 to-orange-600';
    if (score >= 45) return 'from-yellow-500 to-yellow-600';
    if (score >= 25) return 'from-green-500 to-green-600';
    return 'from-gray-400 to-gray-500';
  };

  return (
    <div>
      {/* Score Display */}
      <div className="flex items-center justify-between mb-2">
        <span className="text-4xl font-bold text-gray-900">{score}</span>
        <span className={`px-3 py-1 rounded-full text-xs font-bold bg-${label.color}-100 text-${label.color}-700`}>
          {label.emoji} {label.label}
        </span>
      </div>

      {/* Progress Bar */}
      <div className="relative h-6 bg-gray-200 rounded-full overflow-hidden">
        <div
          className={`h-full bg-linear-to-r ${getThreatColor(score)} transition-all duration-1000 ease-out flex items-center justify-end pr-3`}
          style={{ width: `${score}%` }}
        >
          {score > 10 && (
            <span className="text-white text-xs font-bold">{score}%</span>
          )}
        </div>
      </div>

      {/* Scale Labels */}
      <div className="flex justify-between text-xs text-gray-500 mt-1">
        <span>Minimal</span>
        <span>Low</span>
        <span>Medium</span>
        <span>High</span>
        <span>Critical</span>
      </div>
    </div>
  );
};

export default ThreatMeter;
