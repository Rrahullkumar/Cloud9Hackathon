import React from 'react';
import { useTeamStats } from '../../../hooks/useTeamStats';
import { useDashboard } from '../../../context/DashboardContext';
import WinLossChart from './WinLossChart';
import KillsDeathsChart from './KillsDeathsChart';
import SeriesPerformanceChart from './SeriesPerformanceChart';
import PerformanceStatsCards from './PerformanceStatsCards';
import ConsistencyMeter from './ConsistencyMeter';
import StreakAnalysis from './StreakAnalysis';

const PerformanceDashboard = () => {
  const { selectedTeam } = useDashboard();
  const { stats, loading, error } = useTeamStats(selectedTeam?.id);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
        <span className="ml-3 text-gray-600">Loading performance data...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Error loading performance data: {error}</p>
      </div>
    );
  }

  if (!stats) {
    return (
      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <p className="text-yellow-800">No performance data available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Performance Breakdown</h2>
        <span className="text-sm text-gray-500">Last 3 Months</span>
      </div>

      {/* Row 1: Win/Loss Chart + Kills/Deaths Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <WinLossChart stats={stats} />
        <KillsDeathsChart stats={stats} />
      </div>

      {/* Row 2: Series Performance */}
      <SeriesPerformanceChart stats={stats} />

      {/* Row 3: Performance Stats (4 cols) + Performance Trend (8 cols) */}
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-12 lg:col-span-4">
          <PerformanceStatsCards stats={stats} />
        </div>
        <div className="col-span-12 lg:col-span-8">
          <ConsistencyMeter stats={stats} />
        </div>
      </div>

      {/* Row 4: Streak Analysis */}
      <StreakAnalysis stats={stats} />
    </div>
  );
};

export default PerformanceDashboard;
