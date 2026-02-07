// src/components/DashBoardComponents/Topbar.jsx
import { useState, useEffect, useRef } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import { useTeamSearch } from '../../hooks/useTeamSearch';
import { FiMenu, FiSearch, FiBell, FiChevronLeft } from 'react-icons/fi';

const Topbar = () => {
    const { sidebarOpen, setSidebarOpen, selectedTeam, setSelectedTeam } = useDashboard();
    const [searchOpen, setSearchOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const [showResults, setShowResults] = useState(false);
    const searchRef = useRef(null);

    const { searchResults, isSearching, searchTeams } = useTeamSearch();

    // 🔥 AUTO-LOAD TEAM FROM HOMEPAGE
    useEffect(() => {
        const stored = sessionStorage.getItem('preselectedTeam');
        if (stored) {
            try {
                const team = JSON.parse(stored);
                console.log('Auto-loading team from homepage:', team);
                
                // Set the team in dashboard context
                setSelectedTeam({
                    id: team.id,
                    name: team.name,
                    logoUrl: team.logoUrl,
                    gameName: team.gameName || 'ESPORTS'
                });
                
                // Clear from sessionStorage
                sessionStorage.removeItem('preselectedTeam');
            } catch (error) {
                console.error('Error loading preselected team:', error);
                sessionStorage.removeItem('preselectedTeam');
            }
        }
    }, [setSelectedTeam]);

    // Search with debounce
    useEffect(() => {
        const debounceTimer = setTimeout(async () => {
            if (searchQuery.trim().length >= 2) {
                const results = await searchTeams(searchQuery);
                setShowResults(results.length > 0);
            } else {
                setShowResults(false);
            }
        }, 300);

        return () => clearTimeout(debounceTimer);
    }, [searchQuery, searchTeams]);

    // Click outside to close
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchRef.current && !searchRef.current.contains(event.target)) {
                if (!searchQuery) setSearchOpen(false);
                setShowResults(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [searchQuery]);

    const handleTeamSelect = (team) => {
        setSelectedTeam({
            id: team.id,
            name: team.name,
            logoUrl: team.logoUrl,
            gameName: team.gameName || 'ESPORTS'
        });
        setSearchQuery('');
        setShowResults(false);
        setSearchOpen(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && searchResults.length > 0) {
            handleTeamSelect(searchResults[0]);
        }
    };

    return (
        <header
            className={`fixed top-0 right-0 h-16 bg-white/80 backdrop-blur-xl border-b border-gray-200/50 z-40 transition-all duration-300 ${
                sidebarOpen ? 'left-64' : 'left-20'
            }`}
        >
            <div className="flex items-center justify-between h-full px-4">

                {/* Left: Sidebar Toggle */}
                <button
                    onClick={() => setSidebarOpen(!sidebarOpen)}
                    className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                >
                    {sidebarOpen ? (
                        <FiChevronLeft className="w-4 h-4 text-gray-600" />
                    ) : (
                        <FiMenu className="w-4 h-4 text-gray-600" />
                    )}
                </button>

                {/* Center: Team Name */}
                <div className="flex items-center gap-2">
                    {selectedTeam ? (
                        <>
                            {selectedTeam.logoUrl ? (
                                <img
                                    src={selectedTeam.logoUrl}
                                    alt={selectedTeam.name}
                                    className="w-7 h-7 rounded-full object-cover"
                                />
                            ) : (
                                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                                    <span className="text-white font-semibold text-xs">
                                        {selectedTeam.name.charAt(0)}
                                    </span>
                                </div>
                            )}
                            <div>
                                <h1 className="text-gray-900 font-medium text-sm">{selectedTeam.name}</h1>
                                <p className="text-gray-500 text-[10px]">{selectedTeam.gameName}</p>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-gray-300 to-gray-400 flex items-center justify-center">
                                <FiSearch className="w-3 h-3 text-white" />
                            </div>
                            <div>
                                <h1 className="text-gray-600 font-medium text-sm">Select a team</h1>
                                <p className="text-gray-400 text-[10px]">Search to get started</p>
                            </div>
                        </>
                    )}
                </div>

                {/* Right: Search, Notifications, Profile */}
                <div className="flex items-center gap-2">

                    {/* Search */}
                    <div className="relative" ref={searchRef}>
                        {searchOpen ? (
                            <div>
                                <div className="flex items-center gap-2 bg-gray-50 rounded-lg px-3 py-1.5 border border-gray-200">
                                    <FiSearch className="w-4 h-4 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Search teams..."
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        onKeyPress={handleKeyPress}
                                        autoFocus
                                        className="bg-transparent border-none outline-none text-gray-900 placeholder:text-gray-400 text-xs w-40"
                                    />
                                    {isSearching && (
                                        <svg className="animate-spin w-3 h-3 text-orange-500" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                    )}
                                </div>

                                {/* Search Results Dropdown */}
                                {showResults && (
                                    <div className="absolute top-full right-0 mt-2 w-72 bg-white border border-gray-200 rounded-xl shadow-lg max-h-72 overflow-y-auto">
                                        {searchResults.map((team) => (
                                            <div
                                                key={team.id}
                                                onMouseDown={(e) => {
                                                    e.preventDefault();
                                                    handleTeamSelect(team);
                                                }}
                                                className="flex items-center gap-3 px-3 py-2.5 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-100 last:border-b-0"
                                            >
                                                {team.logoUrl ? (
                                                    <img
                                                        src={team.logoUrl}
                                                        alt={team.name}
                                                        className="w-8 h-8 rounded-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                                                        <span className="text-white font-semibold text-xs">
                                                            {team.name.charAt(0)}
                                                        </span>
                                                    </div>
                                                )}
                                                <div className="flex-1">
                                                    <p className="text-gray-900 font-medium text-xs">{team.name}</p>
                                                    <p className="text-gray-400 text-[10px]">Click to analyze</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <button
                                onClick={() => setSearchOpen(true)}
                                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                                <FiSearch className="w-4 h-4 text-gray-600" />
                            </button>
                        )}
                    </div>

                    {/* Notifications */}
                    <button className="relative p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <FiBell className="w-4 h-4 text-gray-600" />
                        <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-orange-500 rounded-full"></span>
                    </button>

                    {/* Profile */}
                    <button className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                            <span className="text-white text-[10px] font-semibold">U</span>
                        </div>
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Topbar;
