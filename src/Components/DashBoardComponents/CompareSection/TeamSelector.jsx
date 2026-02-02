import React, { useState, useEffect, useRef } from 'react';
import { useTeamSearch } from '../../../hooks/useTeamSearch';
import { IoSearch, IoClose } from 'react-icons/io5';

const TeamSelector = ({ selectedTeam, onSelectTeam, label, color }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const { searchResults, isSearching, searchTeams } = useTeamSearch();
  const dropdownRef = useRef(null);

  const colorClasses = {
    blue: {
      border: 'border-blue-500',
      bg: 'bg-blue-50',
      text: 'text-blue-600',
      gradient: 'from-blue-500 to-cyan-500'
    },
    orange: {
      border: 'border-orange-500',
      bg: 'bg-orange-50',
      text: 'text-orange-600',
      gradient: 'from-orange-500 to-red-500'
    }
  };

  const colors = colorClasses[color];

  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm.length >= 2) {
        searchTeams(searchTerm);
        setShowDropdown(true);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectTeam = (team) => {
    onSelectTeam(team);
    setSearchTerm('');
    setShowDropdown(false);
  };

  const handleClear = () => {
    onSelectTeam(null);
    setSearchTerm('');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <label className={`block text-sm font-medium mb-2 ${colors.text}`}>
        {label}
      </label>

      {selectedTeam ? (
        <div className={`flex items-center justify-between p-4 rounded-lg border-2 ${colors.border} ${colors.bg}`}>
          <div className="flex items-center gap-3">
            {selectedTeam.logoUrl ? (
              <img src={selectedTeam.logoUrl} alt={selectedTeam.name} className="w-10 h-10 rounded-full" />
            ) : (
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${colors.gradient} flex items-center justify-center text-white font-bold`}>
                {selectedTeam.name.charAt(0)}
              </div>
            )}
            <div>
              <p className="font-semibold text-gray-900">{selectedTeam.name}</p>
              <p className="text-xs text-gray-500">{selectedTeam.gameName}</p>
            </div>
          </div>
          <button
            onClick={handleClear}
            className="p-2 hover:bg-white rounded-lg transition-colors"
          >
            <IoClose className="text-gray-500" />
          </button>
        </div>
      ) : (
        <div className="relative">
          <IoSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search teams..."
            className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-gray-400 focus:outline-none"
          />
          
          {showDropdown && searchTerm.length >= 2 && (
            <div className="absolute z-10 w-full mt-2 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {isSearching ? (
                <div className="p-4 text-center text-gray-500">Searching...</div>
              ) : searchResults.length === 0 ? (
                <div className="p-4 text-center text-gray-500">No teams found</div>
              ) : (
                searchResults.map((team) => (
                  <button
                    key={team.id}
                    onClick={() => handleSelectTeam(team)}
                    className="w-full flex items-center gap-3 p-3 hover:bg-gray-50 transition-colors"
                  >
                    {team.logoUrl ? (
                      <img src={team.logoUrl} alt={team.name} className="w-8 h-8 rounded-full" />
                    ) : (
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 flex items-center justify-center text-white text-sm font-bold">
                        {team.name.charAt(0)}
                      </div>
                    )}
                    <div className="text-left">
                      <p className="font-medium text-gray-900">{team.name}</p>
                      <p className="text-xs text-gray-500">{team.gameName}</p>
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TeamSelector;
