import React, { useRef } from 'react';
import { useMatchReport } from '../../../hooks/useMatchReport';
import ExecutiveSummary from './Sections/ExecutiveSummary';
import ThreatAssessment from './Sections/ThreatAssessment';
import HeadToHeadComparison from './Sections/HeadToHeadComparison';
import PlayerDossiers from './Sections/PlayerDossiers';
import HistoricalTrends from './Sections/HistoricalTrends';
import AIInsights from './Sections/AIInsights';
import CounterStrategy from './Sections/CounterStrategy';
import { IoArrowBack, IoDownload, IoPrint } from 'react-icons/io5';

const ReportGenerator = ({ match, teamA, teamB, tournamentId, onBack }) => {
  const reportRef = useRef(null);
  
  const { teamAStats, teamBStats, loading, error } = useMatchReport(
    teamA?.id,
    teamB?.id,
    tournamentId
  );

  const handleExportPDF = () => {
    // Simple print-to-PDF functionality
    window.print();
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-12">
        <div className="flex flex-col items-center justify-center">
          <div className="relative">
            <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-500"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl">🤖</span>
            </div>
          </div>
          <p className="text-gray-900 font-semibold mt-4">Analyzing Teams...</p>
          <p className="text-gray-600 text-sm mt-2">Generating AI-powered insights</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <p className="text-red-800 font-semibold mb-2">Error generating report</p>
        <p className="text-red-600">{error}</p>
        <button
          onClick={onBack}
          className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  if (!teamAStats || !teamBStats) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
        <p className="text-yellow-800">No statistics available for selected teams</p>
        <button
          onClick={onBack}
          className="mt-4 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Actions */}
      <div className="bg-white rounded-lg border border-gray-200 p-4 flex items-center justify-between print:hidden">
        <button
          onClick={onBack}
          className="flex items-center gap-2 px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <IoArrowBack />
          Back to Selection
        </button>

        <div className="flex items-center gap-3">
          <button
            onClick={handleExportPDF}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <IoDownload />
            Export PDF
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <IoPrint />
            Print
          </button>
        </div>
      </div>

      {/* Report Content */}
      <div ref={reportRef} className="space-y-6">
        {/* 1. Executive Summary */}
        <ExecutiveSummary
          teamA={teamA}
          teamB={teamB}
          teamAStats={teamAStats}
          teamBStats={teamBStats}
          match={match}
        />

        {/* 2. Threat Assessment */}
        <ThreatAssessment
          teamA={teamA}
          teamB={teamB}
          teamAStats={teamAStats}
          teamBStats={teamBStats}
        />

        {/* 3. Head-to-Head */}
        <HeadToHeadComparison
          teamA={teamA}
          teamB={teamB}
          teamAStats={teamAStats}
          teamBStats={teamBStats}
        />

        {/* 4. Player Dossiers */}
        <PlayerDossiers
          teamA={teamA}
          teamB={teamB}
          teamAStats={teamAStats}
          teamBStats={teamBStats}
        />

        {/* 5. Historical Trends */}
        <HistoricalTrends
          teamA={teamA}
          teamB={teamB}
        />

        {/* 6. AI Insights */}
        <AIInsights
          teamA={teamA}
          teamB={teamB}
          teamAStats={teamAStats}
          teamBStats={teamBStats}
        />

        {/* 7. Counter Strategy */}
        <CounterStrategy
          teamA={teamA}
          teamB={teamB}
          opponentStats={teamBStats}
        />
      </div>
    </div>
  );
};

export default ReportGenerator;
