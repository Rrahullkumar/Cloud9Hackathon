import React, { useState } from 'react';
import { useTeamComparison } from '../../../../hooks/useTeamComparison';
import FormTrajectory from '../Widgets/FormTrajectory';
import { IoCalendar } from 'react-icons/io5';

const TimeMachine = ({ teamA, teamB }) => {
  const [timeWindow, setTimeWindow] = useState('LAST_3_MONTHS');

  const timeWindows = [
    { value: 'LAST_MONTH', label: '1 Month' },
    { value: 'LAST_3_MONTHS', label: '3 Months' },
    { value: 'LAST_6_MONTHS', label: '6 Months' },
    { value: 'LAST_YEAR', label: '1 Year' }
  ];

  const { teamAStats, teamBStats, loading } = useTeamComparison(
    teamA?.id,
    teamB?.id,
    timeWindow
  );

  return (
    <div className="space-y-6">
      {/* Time Window Selector */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <IoCalendar className="text-gray-600 text-xl" />
            <h3 className="text-lg font-semibold text-gray-900">Select Time Period</h3>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {timeWindows.map((window) => (
            <button
              key={window.value}
              onClick={() => setTimeWindow(window.value)}
              className={`px-4 py-3 rounded-lg font-medium transition-colors ${
                timeWindow === window.value
                  ? 'bg-gradient-to-r from-blue-500 to-orange-500 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {window.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      ) : (
        <>
          {/* Form Trajectory Chart */}
          <FormTrajectory 
            teamA={teamA} 
            teamB={teamB} 
            teamAStats={teamAStats} 
            teamBStats={teamBStats}
            timeWindow={timeWindow}
          />

          {/* Performance Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Team A Summary */}
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg border-2 border-blue-200 p-6">
              <h4 className="font-semibold text-blue-900 mb-4">{teamA.name} Performance</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Games Played:</span>
                  <span className="font-bold text-gray-900">{teamAStats?.gamesPlayed || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Win Rate:</span>
                  <span className="font-bold text-blue-600">{teamAStats?.winRate.toFixed(1) || 0}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">K/D Ratio:</span>
                  <span className="font-bold text-gray-900">{teamAStats?.kd || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Current Streak:</span>
                  <span className={`font-bold ${teamAStats?.currentStreak > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {Math.abs(teamAStats?.currentStreak || 0)}{teamAStats?.currentStreak > 0 ? 'W' : 'L'}
                  </span>
                </div>
              </div>
            </div>

            {/* Team B Summary */}
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-lg border-2 border-orange-200 p-6">
              <h4 className="font-semibold text-orange-900 mb-4">{teamB.name} Performance</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-700">Games Played:</span>
                  <span className="font-bold text-gray-900">{teamBStats?.gamesPlayed || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Win Rate:</span>
                  <span className="font-bold text-orange-600">{teamBStats?.winRate.toFixed(1) || 0}%</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">K/D Ratio:</span>
                  <span className="font-bold text-gray-900">{teamBStats?.kd || 0}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-700">Current Streak:</span>
                  <span className={`font-bold ${teamBStats?.currentStreak > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {Math.abs(teamBStats?.currentStreak || 0)}{teamBStats?.currentStreak > 0 ? 'W' : 'L'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default TimeMachine;
