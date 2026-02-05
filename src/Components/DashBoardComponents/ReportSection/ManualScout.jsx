import React, { useState } from 'react';
import TeamSelector from '../CompareSection/TeamSelector';
import { IoFlash, IoSwapHorizontal } from 'react-icons/io5';

const ManualScout = ({ onGenerateReport }) => {
  const [teamA, setTeamA] = useState(null);
  const [teamB, setTeamB] = useState(null);

  const handleSwap = () => {
    const temp = teamA;
    setTeamA(teamB);
    setTeamB(temp);
  };

  const handleGenerate = () => {
    if (teamA && teamB) {
      onGenerateReport(teamA, teamB);
    }
  };

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h2 className="text-lg font-semibold text-gray-900 mb-6">
        Select Teams to Scout
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end mb-6">
        {/* Team A */}
        <TeamSelector
          selectedTeam={teamA}
          onSelectTeam={setTeamA}
          label="Team A (Your Team)"
          color="blue"
        />

        {/* Swap Button */}
        <div className="flex items-center justify-center">
          <button
            onClick={handleSwap}
            disabled={!teamA || !teamB}
            className="p-3 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <IoSwapHorizontal className="text-2xl text-gray-600" />
          </button>
        </div>

        {/* Team B */}
        <TeamSelector
          selectedTeam={teamB}
          onSelectTeam={setTeamB}
          label="Team B (Opponent)"
          color="orange"
        />
      </div>

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={!teamA || !teamB}
        className="w-full bg-linear-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 text-lg"
      >
        <IoFlash className="text-2xl" />
        Generate Scout Report
      </button>

      {(!teamA || !teamB) && (
        <p className="text-center text-sm text-gray-500 mt-4">
          Select both teams to generate a comprehensive scouting report
        </p>
      )}
    </div>
  );
};

export default ManualScout;
 