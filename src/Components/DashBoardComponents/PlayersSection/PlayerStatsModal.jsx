import React from 'react';
import { IoClose, IoTrophy, IoSkull, IoPeople, IoGameController } from 'react-icons/io5';
import Chart from 'react-apexcharts';

const PlayerStatsModal = ({ playerStats, onClose }) => {
  // K/D/A Breakdown Chart
  const kdaChartOptions = {
    chart: {
      type: 'bar',
      toolbar: { show: false }
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '60%',
        borderRadius: 8
      }
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: '14px',
        fontWeight: 600
      }
    },
    colors: ['#10b981', '#ef4444', '#3b82f6'],
    xaxis: {
      categories: ['Kills', 'Deaths', 'Assists']
    },
    legend: { show: false }
  };

  const kdaSeries = [{
    name: 'Total',
    data: [playerStats.totalKills, playerStats.totalDeaths, playerStats.totalAssists]
  }];

  // Win Rate Donut
  const winRateOptions = {
    chart: { type: 'donut' },
    labels: ['Wins', 'Losses'],
    colors: ['#10b981', '#ef4444'],
    legend: { position: 'bottom' },
    plotOptions: {
      pie: {
        donut: {
          size: '70%',
          labels: {
            show: true,
            total: {
              show: true,
              label: 'Win Rate',
              formatter: () => `${playerStats.winRate.toFixed(1)}%`
            }
          }
        }
      }
    }
  };

  const wins = Math.round(playerStats.gamesPlayed * (playerStats.winRate / 100));
  const losses = playerStats.gamesPlayed - wins;
  const winRateSeries = [wins, losses];

  return (
    <div className="fixed inset-0 bg-black/50 bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-orange-500 to-red-500 p-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-orange-500 font-bold text-2xl">
              {playerStats.nickname.charAt(0).toUpperCase()}
            </div>
            <div className="text-white">
              <h2 className="text-2xl font-bold">{playerStats.nickname}</h2>
              <p className="text-orange-100">Detailed Statistics</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-colors"
          >
            <IoClose className="text-2xl" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <IoGameController className="text-blue-600 text-2xl mb-2" />
              <p className="text-2xl font-bold text-gray-900">{playerStats.gamesPlayed}</p>
              <p className="text-sm text-gray-600">Games Played</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <IoTrophy className="text-green-600 text-2xl mb-2" />
              <p className="text-2xl font-bold text-gray-900">{playerStats.kd}</p>
              <p className="text-sm text-gray-600">K/D Ratio</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <IoPeople className="text-orange-600 text-2xl mb-2" />
              <p className="text-2xl font-bold text-gray-900">{playerStats.kda}</p>
              <p className="text-sm text-gray-600">KDA</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4">
              <IoSkull className="text-red-600 text-2xl mb-2" />
              <p className="text-2xl font-bold text-gray-900">{playerStats.winRate.toFixed(1)}%</p>
              <p className="text-sm text-gray-600">Win Rate</p>
            </div>
          </div>

          {/* Charts Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* K/D/A Breakdown */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-4">K/D/A Breakdown</h3>
              <Chart options={kdaChartOptions} series={kdaSeries} type="bar" height={250} />
            </div>

            {/* Win Rate */}
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-900 mb-4">Win/Loss Distribution</h3>
              <Chart options={winRateOptions} series={winRateSeries} type="donut" height={250} />
            </div>
          </div>

          {/* Detailed Stats Table */}
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-4">Detailed Statistics</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-gray-600">Avg Kills/Game</p>
                <p className="text-lg font-bold text-gray-900">{playerStats.avgKills}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg Deaths/Game</p>
                <p className="text-lg font-bold text-gray-900">{playerStats.avgDeaths}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Avg Assists/Game</p>
                <p className="text-lg font-bold text-gray-900">{playerStats.avgAssists}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Best Series</p>
                <p className="text-lg font-bold text-green-600">{playerStats.maxKills} kills</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Worst Series</p>
                <p className="text-lg font-bold text-red-600">{playerStats.minKills} kills</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Rounds</p>
                <p className="text-lg font-bold text-gray-900">{playerStats.roundsPlayed}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerStatsModal;
