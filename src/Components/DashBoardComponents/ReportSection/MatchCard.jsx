import React from 'react';
import { IoTime, IoTrophy, IoFlash } from 'react-icons/io5';

const MatchCard = ({ match, onGenerate }) => {
  const formatTime = (isoString) => {
    const date = new Date(isoString);
    const now = new Date();
    const diffMs = date - now;
    const diffHrs = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMins = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));

    if (diffHrs < 1) {
      return `In ${diffMins} minutes`;
    } else if (diffHrs < 24) {
      return `In ${diffHrs} hours`;
    }

    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="bg-white rounded-lg border-2 border-gray-200 hover:border-blue-400 transition-all duration-300 overflow-hidden group">
      {/* Tournament Header */}
      <div className="bg-linear-to-r from-gray-50 to-gray-100 px-4 py-2 border-b border-gray-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <IoTrophy className="text-yellow-500 text-sm" />
            <span className="text-xs font-medium text-gray-700">
              {match.tournament.name}
            </span>
          </div>
          <span className="text-xs font-semibold text-blue-600 uppercase">
            {match.format}
          </span>
        </div>
      </div>

      {/* Teams */}
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          {/* Team A */}
          <div className="flex-1 text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-linear-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-bold text-2xl">
              {match.teams[0].name.charAt(0)}
            </div>
            <p className="font-semibold text-gray-900 text-sm">
              {match.teams[0].name}
            </p>
          </div>

          {/* VS */}
          <div className="px-6">
            <div className="text-2xl font-bold text-gray-400">VS</div>
          </div>

          {/* Team B */}
          <div className="flex-1 text-center">
            <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-linear-to-br from-orange-400 to-red-600 flex items-center justify-center text-white font-bold text-2xl">
              {match.teams[1].name.charAt(0)}
            </div>
            <p className="font-semibold text-gray-900 text-sm">
              {match.teams[1].name}
            </p>
          </div>
        </div>

        {/* Time */}
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600 mb-4">
          <IoTime />
          <span>{formatTime(match.startTime)}</span>
        </div>

        {/* Generate Button */}
        <button
          onClick={onGenerate}
          className="w-full bg-linear-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-medium py-3 px-4 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 group-hover:shadow-lg"
        >
          <IoFlash />
          Generate Scout Report
        </button>
      </div>
    </div>
  );
};

export default MatchCard;
