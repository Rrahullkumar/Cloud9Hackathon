import React, { useState } from 'react';
import { useDashboard } from '../../../context/DashboardContext';
import TeamSelector from './TeamSelector';
import BattleArena from './Tabs/BattleArena';
import TimeMachine from './Tabs/TimeMachine';
import DeepDive from './Tabs/DeepDive';
import { IoSwapHorizontal } from 'react-icons/io5';

const CompareSection = () => {
  const { selectedTeam } = useDashboard();
  const [teamA, setTeamA] = useState(selectedTeam);
  const [teamB, setTeamB] = useState(null);
  const [activeTab, setActiveTab] = useState('battle');

  const handleSwap = () => {
    const temp = teamA;
    setTeamA(teamB);
    setTeamB(temp);
  };

  const tabs = [
    { id: 'battle', label: 'Battle Arena' },
    { id: 'timeline', label: 'Time Machine' },
    { id: 'deep', label: 'Deep Dive' }
  ];

  return (
    <div className="space-y-6">
      {/* Team Selectors */}
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
          {/* Team A Selector */}
          <TeamSelector
            selectedTeam={teamA}
            onSelectTeam={setTeamA}
            label="Team A"
            color="blue"
          />

          {/* VS & Swap Button */}
          <div className="flex flex-col items-center justify-center gap-2">
            <div className="text-4xl font-bold bg-gradient-to-r from-blue-500 to-orange-500 bg-clip-text text-transparent">
              VS
            </div>
            <button
              onClick={handleSwap}
              disabled={!teamA || !teamB}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors text-sm font-medium text-gray-700"
            >
              <IoSwapHorizontal className="text-lg" />
              Swap
            </button>
          </div>

          {/* Team B Selector */}
          <TeamSelector
            selectedTeam={teamB}
            onSelectTeam={setTeamB}
            label="Team B"
            color="orange"
          />
        </div>
      </div>

      {/* Tabs */}
      {teamA && teamB ? (
        <>
          <div className="flex gap-2 bg-white rounded-lg border border-gray-200 p-1">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 px-6 py-3 rounded-md font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-500 to-orange-500 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[600px]">
            {activeTab === 'battle' && <BattleArena teamA={teamA} teamB={teamB} />}
            {activeTab === 'timeline' && <TimeMachine teamA={teamA} teamB={teamB} />}
            {activeTab === 'deep' && <DeepDive teamA={teamA} teamB={teamB} />}
          </div>
        </>
      ) : (
        <div className="bg-gray-50 rounded-lg border-2 border-dashed border-gray-300 p-12 text-center">
          <p className="text-gray-600 text-lg">
            {!teamA && !teamB && 'Select two teams to start comparing'}
            {teamA && !teamB && 'Select Team B to begin comparison'}
            {!teamA && teamB && 'Select Team A to begin comparison'}
          </p>
        </div>
      )}
    </div>
  );
};

export default CompareSection;
