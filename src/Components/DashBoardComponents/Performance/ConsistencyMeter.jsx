import React from 'react';
import Chart from 'react-apexcharts';
import { IoTrendingUp, IoTrendingDown, IoRemove } from 'react-icons/io5';

const ConsistencyMeter = ({ stats }) => {
  const avgKills = parseFloat(stats.avgKills);
  const minKills = stats.minKills;
  const maxKills = stats.maxKills;
  const killRange = maxKills - minKills;
  
  // Calculate middle value for the 3 series
  const middleKills = stats.totalKills - minKills - maxKills;
  
  // Better game data generation - more realistic distribution
  const generateGameData = () => {
    const totalGames = stats.gamesPlayed;
    
    // Create a more realistic distribution based on 3 series
    // Assuming series are played sequentially
    return [
      minKills,      // Series 1 total (worst)
      minKills,      // Continuation
      middleKills,   // Series 2 total (middle)
      middleKills,   // Continuation
      middleKills,   // Continuation
      maxKills,      // Series 3 total (best)
      maxKills,      // Continuation
      maxKills       // Continuation (if 8 games)
    ].slice(0, totalGames);
  };
  
  const gameData = generateGameData();
  
  // Calculate trend - compare last 2 games vs first 2 games
  const recentGames = gameData.slice(-2);
  const earlyGames = gameData.slice(0, 2);
  
  const recentAvg = recentGames.reduce((a, b) => a + b, 0) / recentGames.length;
  const earlyAvg = earlyGames.reduce((a, b) => a + b, 0) / earlyGames.length;
  
  // Calculate trend based on improvement from early to recent
  const trendPercentage = (((recentAvg - earlyAvg) / earlyAvg) * 100).toFixed(1);
  
  let trendStatus = 'Stable';
  let trendColor = 'text-slate-600';
  let trendBg = 'bg-slate-50';
  let trendIcon = IoRemove;
  
  if (trendPercentage > 15) {
    trendStatus = 'Improving';
    trendColor = 'text-emerald-600';
    trendBg = 'bg-emerald-50';
    trendIcon = IoTrendingUp;
  } else if (trendPercentage < -15) {
    trendStatus = 'Declining';
    trendColor = 'text-rose-600';
    trendBg = 'bg-rose-50';
    trendIcon = IoTrendingDown;
  }
  
  const TrendIcon = trendIcon;
  
  // Chart configuration
  const chartOptions = {
    chart: {
      type: 'bar',
      fontFamily: 'Inter, system-ui, sans-serif',
      toolbar: {
        show: false
      },
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 600
      }
    },
    plotOptions: {
      bar: {
        borderRadius: 6,
        columnWidth: '70%',
        distributed: false,
        dataLabels: {
          position: 'top'
        }
      }
    },
    dataLabels: {
      enabled: false
    },
    colors: ['#3b82f6'],
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'light',
        type: 'vertical',
        shadeIntensity: 0.3,
        gradientToColors: ['#60a5fa'],
        inverseColors: false,
        opacityFrom: 0.95,
        opacityTo: 0.7,
        stops: [0, 100]
      }
    },
    xaxis: {
      categories: gameData.map((_, i) => `G${i + 1}`),
      labels: {
        style: {
          fontSize: '11px',
          fontWeight: 500,
          colors: '#64748b'
        }
      },
      axisBorder: {
        show: false
      },
      axisTicks: {
        show: false
      }
    },
    yaxis: {
      title: {
        text: 'Kills per Game',
        style: {
          fontSize: '12px',
          fontWeight: 600,
          color: '#64748b'
        }
      },
      labels: {
        style: {
          fontSize: '11px',
          colors: '#64748b'
        }
      }
    },
    grid: {
      borderColor: '#e2e8f0',
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false
        }
      }
    },
    tooltip: {
      theme: 'light',
      y: {
        formatter: function(val) {
          return val + ' kills';
        }
      }
    },
    annotations: {
      yaxis: [
        {
          y: avgKills,
          borderColor: '#f59e0b',
          strokeDashArray: 5,
          label: {
            text: `Avg: ${avgKills}`,
            style: {
              color: '#fff',
              background: '#f59e0b',
              fontSize: '11px',
              fontWeight: 600
            }
          }
        }
      ]
    }
  };
  
  const series = [
    {
      name: 'Kills',
      data: gameData
    }
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 p-8 shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl font-bold text-slate-900">Performance Trend</h3>
          <p className="text-sm text-slate-500 mt-1">Series performance comparison</p>
        </div>
        <div className={`flex items-center gap-2 px-4 py-2 rounded-lg ${trendBg}`}>
          <TrendIcon className={`text-lg ${trendColor}`} />
          {/* <span className={`text-sm font-semibold ${trendColor}`}>
            {trendStatus}
          </span> */}
        </div>
      </div>

      {/* Chart */}
      <div className="mb-6">
        <Chart options={chartOptions} series={series} type="bar" height={260} />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-4">
        <div className="text-center p-4 bg-slate-50 rounded-lg">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
            Min
          </p>
          <p className="text-2xl font-bold text-slate-900">{minKills}</p>
        </div>
        
        <div className="text-center p-4 bg-blue-50 rounded-lg">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
            Average
          </p>
          <p className="text-2xl font-bold text-blue-600">{avgKills}</p>
        </div>
        
        <div className="text-center p-4 bg-emerald-50 rounded-lg">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
            Max
          </p>
          <p className="text-2xl font-bold text-emerald-600">{maxKills}</p>
        </div>
        
        <div className="text-center p-4 bg-violet-50 rounded-lg">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">
            Range
          </p>
          <p className="text-2xl font-bold text-violet-600">{killRange}</p>
        </div>
      </div>
    </div>
  );
};

export default ConsistencyMeter;
