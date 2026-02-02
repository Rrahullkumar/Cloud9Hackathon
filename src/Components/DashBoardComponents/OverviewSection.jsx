// src/Components/DashBoardComponents/OverviewSection.jsx
import { useDashboard } from '../../context/DashboardContext';
import { useTeamStats } from '../../hooks/useTeamStats';
import GameBadge from './GameBadge';
import WinRateTrendChart from './WinRateTrendChart';
import CurrentFormCard from './CurrentFormCard';
import StatsCards from './StatsCards';
import ScoutsVerdictCard from './ScoutsVerdictCard';
import PerformanceBreakdownCard from './PerformanceBreakdownCard';

const OverviewSection = () => {
    const { selectedTeam } = useDashboard();
    const { stats, loading, error } = useTeamStats(selectedTeam.id);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <div className="text-center">
                    <svg className="animate-spin w-12 h-12 text-orange-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <p className="text-gray-400">Loading team statistics...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="bg-red-500/10 border border-red-500/30 rounded-2xl p-8 text-center">
                <p className="text-red-400 text-lg">Error loading stats: {error}</p>
            </div>
        );
    }

    if (!stats) {
        return (
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-2xl p-8 text-center">
                <p className="text-yellow-400 text-lg">No statistics available for this team.</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <GameBadge gameName={selectedTeam.gameName || 'ESPORTS'} />
                <p className="text-gray-400 text-sm">
                    Analyzing <span className="text-white font-bold">{selectedTeam.name}</span>
                </p>
            </div>

            {/* Win Rate Trend Chart */}
            <WinRateTrendChart currentWinRate={stats.winRate} />

            {/* Current Form */}
            <CurrentFormCard
                winRate={stats.winRate}
                currentStreak={stats.currentStreak}
                gamesPlayed={stats.gamesPlayed}
            />

            {/* Stats Cards + Performance Breakdown Side by Side */}
            {/* Stats Cards + Performance Breakdown Side by Side */}
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                {/* Left: Stats Cards (20% width) */}
                <div className="lg:col-span-2">
                    <StatsCards stats={stats} />
                </div>

                {/* Right: Performance Breakdown (80% width) */}
                <div className="lg:col-span-3">
                    <PerformanceBreakdownCard stats={stats} />
                </div>
            </div>


            {/* Scout's Verdict */}
            <ScoutsVerdictCard stats={stats} />
        </div>
    );
};

export default OverviewSection;
