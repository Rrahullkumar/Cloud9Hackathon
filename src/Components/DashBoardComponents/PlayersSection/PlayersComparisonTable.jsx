import React, { useState } from 'react';
import { IoArrowUp, IoArrowDown } from 'react-icons/io5';

const PlayersComparisonTable = ({ players }) => {
  const [sortKey, setSortKey] = useState('kd');
  const [sortOrder, setSortOrder] = useState('desc');

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortKey(key);
      setSortOrder('desc');
    }
  };

  const sortedPlayers = [...players].sort((a, b) => {
    let aVal = parseFloat(a[sortKey]) || 0;
    let bVal = parseFloat(b[sortKey]) || 0;
    
    if (sortKey === 'nickname') {
      return sortOrder === 'asc' 
        ? a.nickname.localeCompare(b.nickname)
        : b.nickname.localeCompare(a.nickname);
    }
    
    return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
  });

  const SortButton = ({ columnKey, label }) => (
    <button
      onClick={() => handleSort(columnKey)}
      className="flex items-center gap-1 hover:text-orange-600 transition-colors"
    >
      {label}
      {sortKey === columnKey && (
        sortOrder === 'desc' ? <IoArrowDown /> : <IoArrowUp />
      )}
    </button>
  );

  return (
    <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                <SortButton columnKey="nickname" label="Player" />
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                <SortButton columnKey="gamesPlayed" label="Games" />
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                <SortButton columnKey="totalKills" label="Kills" />
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                <SortButton columnKey="totalDeaths" label="Deaths" />
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                <SortButton columnKey="totalAssists" label="Assists" />
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                <SortButton columnKey="kd" label="K/D" />
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                <SortButton columnKey="kda" label="KDA" />
              </th>
              <th className="px-4 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                <SortButton columnKey="winRate" label="Win %" />
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {sortedPlayers.map((player, index) => {
              const kdColor = player.kd >= 1.0 ? 'text-green-600' : 'text-red-600';
              const wrColor = player.winRate >= 50 ? 'text-green-600' : 'text-red-600';
              
              return (
                <tr key={player.playerId} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-400 to-red-500 flex items-center justify-center text-white font-bold text-sm">
                        {player.nickname.charAt(0).toUpperCase()}
                      </div>
                      <span className="font-medium text-gray-900">{player.nickname}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-center text-gray-700">{player.gamesPlayed}</td>
                  <td className="px-4 py-3 text-center font-medium text-gray-900">{player.totalKills}</td>
                  <td className="px-4 py-3 text-center font-medium text-gray-900">{player.totalDeaths}</td>
                  <td className="px-4 py-3 text-center font-medium text-gray-900">{player.totalAssists}</td>
                  <td className={`px-4 py-3 text-center font-bold ${kdColor}`}>{player.kd}</td>
                  <td className="px-4 py-3 text-center font-bold text-orange-600">{player.kda}</td>
                  <td className={`px-4 py-3 text-center font-bold ${wrColor}`}>
                    {player.winRate.toFixed(1)}%
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlayersComparisonTable;
