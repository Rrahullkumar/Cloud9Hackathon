import React, { useState } from 'react';
import { useDashboard } from '../../../context/DashboardContext';
import { usePlayersData } from '../../../hooks/usePlayersData';
import PlayerCard from './PlayerCard';
import PlayersComparisonTable from './PlayersComparisonTable';
import TopPerformersCards from './TopPerformersCards';
import PlayerStatsModal from './PlayerStatsModal';

const PlayersSection = () => {
  const { selectedTeam } = useDashboard();
  const { players, playersStats, loading, error } = usePlayersData(selectedTeam?.id);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [viewMode, setViewMode] = useState('cards'); // 'cards' or 'table'

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500"></div>
        <span className="ml-3 text-gray-600">Loading players data...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Error loading players data: {error}</p>
      </div>
    );
  }

  if (players.length === 0) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">No players found for this team</p>
      </div>
    );
  }

  const playersWithStats = players
    .map(player => playersStats[player.id])
    .filter(Boolean);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {selectedTeam?.name || 'Team'} Roster
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            {players.length} players • {selectedTeam?.gameName || 'Valorant'} • Last 3 Months
          </p>
        </div>
        
        {/* View Toggle */}
        <div className="flex gap-2 bg-gray-100 p-1 rounded-lg">
          <button
            onClick={() => setViewMode('cards')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              viewMode === 'cards'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Cards
          </button>
          <button
            onClick={() => setViewMode('table')}
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              viewMode === 'table'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Table
          </button>
        </div>
      </div>

      {/* Top Performers */}
      {playersWithStats.length > 0 && (
        <TopPerformersCards players={playersWithStats} />
      )}

      {/* Players Grid or Table */}
      {viewMode === 'cards' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {playersWithStats.map((playerStats) => (
            <PlayerCard
              key={playerStats.playerId}
              playerStats={playerStats}
              onClick={() => setSelectedPlayer(playerStats)}
            />
          ))}
        </div>
      ) : (
        <PlayersComparisonTable players={playersWithStats} />
      )}

      {/* Player Detail Modal */}
      {selectedPlayer && (
        <PlayerStatsModal
          playerStats={selectedPlayer}
          onClose={() => setSelectedPlayer(null)}
        />
      )}
    </div>
  );
};

export default PlayersSection;
