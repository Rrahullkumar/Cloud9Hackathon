import React from 'react';

const StatBattleBar = ({ stat, teamAName, teamBName }) => {
  const { label, icon: Icon, valueA, valueB, format, higherIsBetter } = stat;

  const numA = parseFloat(valueA);
  const numB = parseFloat(valueB);
  const total = numA + numB;
  const percentA = (numA / total) * 100;
  const percentB = (numB / total) * 100;

  const winnerA = higherIsBetter ? numA > numB : numA < numB;
  const winnerB = higherIsBetter ? numB > numA : numB < numA;

  return (
    <div className="space-y-2">
      {/* Label */}
      <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
        <Icon className="text-gray-500" />
        <span>{label}</span>
      </div>

      {/* Bar */}
      <div className="flex items-center gap-2">
        {/* Team A Value */}
        <div className="w-20 text-right">
          <span className={`font-bold ${winnerA ? 'text-blue-600' : 'text-gray-500'}`}>
            {format(valueA)}
          </span>
        </div>

        {/* Bars */}
        <div className="flex-1 flex h-8 rounded-full overflow-hidden bg-gray-100">
          {/* Team A Bar */}
          <div
            className={`flex items-center justify-end pr-2 transition-all duration-500 ${
              winnerA ? 'bg-gradient-to-r from-blue-500 to-cyan-500' : 'bg-blue-300'
            }`}
            style={{ width: `${percentA}%` }}
          >
            {percentA > 20 && (
              <span className="text-white text-xs font-semibold">
                {percentA.toFixed(0)}%
              </span>
            )}
          </div>

          {/* Team B Bar */}
          <div
            className={`flex items-center justify-start pl-2 transition-all duration-500 ${
              winnerB ? 'bg-gradient-to-l from-orange-500 to-red-500' : 'bg-orange-300'
            }`}
            style={{ width: `${percentB}%` }}
          >
            {percentB > 20 && (
              <span className="text-white text-xs font-semibold">
                {percentB.toFixed(0)}%
              </span>
            )}
          </div>
        </div>

        {/* Team B Value */}
        <div className="w-20 text-left">
          <span className={`font-bold ${winnerB ? 'text-orange-600' : 'text-gray-500'}`}>
            {format(valueB)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StatBattleBar;
