import React, { useState } from 'react';
import UpcomingMatches from './UpcomingMatches';
import ManualScout from './ManualScout';
import ReportGenerator from './ReportGenerator';
import { IoDocumentText, IoCalendar, IoSearch } from 'react-icons/io5';

const ReportSection = () => {
  const [activeMode, setActiveMode] = useState('upcoming'); // 'upcoming' or 'manual'
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [manualSelection, setManualSelection] = useState({ teamA: null, teamB: null });
  const [showReport, setShowReport] = useState(false);

  const handleGenerateFromMatch = (match) => {
    setSelectedMatch(match);
    setShowReport(true);
  };

  const handleGenerateManual = (teamA, teamB) => {
    setManualSelection({ teamA, teamB });
    setSelectedMatch(null);
    setShowReport(true);
  };

  const handleBackToSelection = () => {
    setShowReport(false);
    setSelectedMatch(null);
    setManualSelection({ teamA: null, teamB: null });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-linear-to-r from-blue-600 to-purple-600 rounded-lg p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <IoDocumentText className="text-3xl" />
          <h1 className="text-2xl font-bold">Scout Report Generator</h1>
        </div>
        <p className="text-blue-100">
          AI-powered scouting reports with tactical insights and match predictions
        </p>
      </div>

      {!showReport ? (
        <>
          {/* Mode Selector */}
          <div className="bg-white rounded-lg border border-gray-200 p-1 flex gap-2">
            <button
              onClick={() => setActiveMode('upcoming')}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-md font-medium transition-colors ${
                activeMode === 'upcoming'
                  ? 'bg-linear-to-r from-blue-500 to-purple-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <IoCalendar />
              Upcoming Matches
            </button>
            <button
              onClick={() => setActiveMode('manual')}
              className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-md font-medium transition-colors ${
                activeMode === 'manual'
                  ? 'bg-linear-to-r from-blue-500 to-purple-500 text-white'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <IoSearch />
              Manual Scout
            </button>
          </div>

          {/* Content */}
          {activeMode === 'upcoming' ? (
            <UpcomingMatches onGenerateReport={handleGenerateFromMatch} />
          ) : (
            <ManualScout onGenerateReport={handleGenerateManual} />
          )}
        </>
      ) : (
        <ReportGenerator
          match={selectedMatch}
          teamA={selectedMatch?.teams[0] || manualSelection.teamA}
          teamB={selectedMatch?.teams[1] || manualSelection.teamB}
          tournamentId={selectedMatch?.tournament?.id}
          onBack={handleBackToSelection}
        />
      )}
    </div>
  );
};

export default ReportSection;
