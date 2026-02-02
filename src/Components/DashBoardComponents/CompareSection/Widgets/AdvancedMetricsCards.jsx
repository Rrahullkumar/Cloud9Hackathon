import React from 'react';
import { IoFlame, IoStatsChart, IoTrophy, IoTrendingUp } from 'react-icons/io5';

const AdvancedMetricsCards = ({ teamA, teamB, teamAAdvanced, teamBAdvanced }) => {
  const metrics = [
    {
      label: 'Momentum Index',
      icon: IoTrendingUp,
      valueA: teamAAdvanced.momentum,
      valueB: teamBAdvanced.momentum,
      description: 'Recent form and win streak impact',
      higherIsBetter: true
    },
    {
      label: 'Consistency Score',
      icon: IoStatsChart,
      valueA: teamAAdvanced.consistency,
      valueB: teamBAdvanced.consistency,
      description: 'Performance variance across games',
      higherIsBetter: true
    },
    {
      label: 'Clutch Factor',
      icon: IoFlame,
      valueA: teamAAdvanced.clutch,
      valueB: teamBAdvanced.clutch,
      description: 'Ability to win close games',
      higherIsBetter: true
    }
  ];

  const getColorClass = (valueA, valueB, higherIsBetter) => {
    const numA = parseFloat(valueA);
    const numB = parseFloat(valueB);
    
    if (higherIsBetter) {
      return {
        colorA: numA > numB ? 'text-green-600' : numA < numB ? 'text-red-600' : 'text-gray-600',
        colorB: numB > numA ? 'text-green-600' : numB < numA ? 'text-red-600' : 'text-gray-600'
      };
    } else {
      return {
        colorA: numA < numB ? 'text-green-600' : numA > numB ? 'text-red-600' : 'text-gray-600',
        colorB: numB < numA ? 'text-green-600' : numB > numA ? 'text-red-600' : 'text-gray-600'
      };
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Advanced Metrics</h3>
        <IoTrophy className="text-yellow-500 text-2xl" />
      </div>

      {metrics.map((metric, index) => {
        const Icon = metric.icon;
        const colors = getColorClass(metric.valueA, metric.valueB, metric.higherIsBetter);

        return (
          <div key={index} className="bg-white rounded-lg border border-gray-200 p-6">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                <Icon className="text-gray-700 text-xl" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{metric.label}</h4>
                <p className="text-xs text-gray-500">{metric.description}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Team A */}
              <div className="bg-blue-50 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-600 mb-2">{teamA.name}</p>
                <p className={`text-3xl font-bold ${colors.colorA}`}>
                  {metric.valueA}
                </p>
              </div>

              {/* Team B */}
              <div className="bg-orange-50 rounded-lg p-4 text-center">
                <p className="text-sm text-gray-600 mb-2">{teamB.name}</p>
                <p className={`text-3xl font-bold ${colors.colorB}`}>
                  {metric.valueB}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default AdvancedMetricsCards;
