import React from 'react';
import { useUpcomingMatches } from '../../../hooks/useUpcomingMatches';
import MatchCard from './MatchCard';
import { IoCalendar, IoTrophy } from 'react-icons/io5';

const UpcomingMatches = ({ onGenerateReport }) => {
  const { matches, loading, error } = useUpcomingMatches();

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12">
        <div className="flex flex-col items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-600">Loading upcoming matches...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <p className="text-red-800">Error: {error}</p>
      </div>
    );
  }

  if (matches.length === 0) {
    return (
      <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
        <IoCalendar className="text-6xl text-gray-400 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          No Upcoming Matches
        </h3>
        <p className="text-gray-600">
          There are no matches scheduled in the next 24 hours.
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Try the Manual Scout option to analyze any team.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
          <h2 className="text-lg font-semibold text-gray-900">
            {matches.length} {matches.length === 1 ? 'Match' : 'Matches'} in Next 24 Hours
          </h2>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <IoTrophy className="text-yellow-500" />
          <span>Live Intelligence</span>
        </div>
      </div>

      {/* Match Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {matches.map((match) => (
          <MatchCard
            key={match.id}
            match={match}
            onGenerate={() => onGenerateReport(match)}
          />
        ))}
      </div>
    </div>
  );
};

export default UpcomingMatches;
