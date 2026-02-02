import React from 'react';
import Chart from 'react-apexcharts';

const WinLossChart = ({ stats }) => {
  const chartOptions = {
    chart: {
      type: 'donut',
      fontFamily: 'Inter, system-ui, sans-serif',
      toolbar: {
        show: false
      },
      animations: {
        enabled: true,
        easing: 'easeinout',
        speed: 800,
        animateGradually: {
          enabled: true,
          delay: 150
        },
        dynamicAnimation: {
          enabled: true,
          speed: 350
        }
      }
    },
    labels: ['Wins', 'Losses'],
    colors: ['#818cf8', '#f87171'], // Soft indigo & soft red - minimal aesthetic
    legend: {
      position: 'bottom',
      fontSize: '13px',
      fontWeight: 500,
      fontFamily: 'Inter, system-ui, sans-serif',
      labels: {
        colors: ['#64748b', '#64748b']
      },
      markers: {
        width: 10,
        height: 10,
        radius: 10
      },
      itemMargin: {
        horizontal: 12,
        vertical: 8
      }
    },
    dataLabels: {
      enabled: true,
      style: {
        fontSize: '13px',
        fontWeight: 600,
        fontFamily: 'Inter, system-ui, sans-serif',
        colors: ['#000']
      },
      formatter: function(val) {
        return val.toFixed(1) + '%';
      },
      dropShadow: {
        enabled: false
      }
    },
    plotOptions: {
      pie: {
        donut: {
          size: '72%',
          labels: {
            show: true,
            name: {
              show: true,
              fontSize: '14px',
              fontWeight: 500,
              color: '#94a3b8',
              offsetY: -10
            },
            value: {
              show: true,
              fontSize: '28px',
              fontWeight: 700,
              color: '#1e293b',
              offsetY: 5,
              formatter: function(val) {
                return val;
              }
            },
            total: {
              show: true,
              label: 'Win Rate',
              fontSize: '13px',
              fontWeight: 500,
              color: '#94a3b8',
              formatter: function(w) {
                const total = w.globals.seriesTotals.reduce((a, b) => a + b, 0);
                const wins = w.globals.seriesTotals[0];
                return ((wins / total) * 100).toFixed(1) + '%';
              }
            }
          }
        },
        expandOnClick: false
      }
    },
    stroke: {
      show: true,
      width: 3,
      colors: ['#ffffff']
    },
    states: {
      hover: {
        filter: {
          type: 'lighten',
          value: 0.08
        }
      },
      active: {
        filter: {
          type: 'none'
        }
      }
    },
    tooltip: {
      enabled: true,
      theme: 'light',
      style: {
        fontSize: '13px',
        fontFamily: 'Inter, system-ui, sans-serif'
      },
      y: {
        formatter: function(val) {
          return val + ' games';
        }
      },
      fillSeriesColor: false,
      marker: {
        show: true
      }
    }
  };

  const series = [stats.wins, stats.losses];

  return (
    <div className="bg-white rounded-xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-base font-semibold text-gray-800">Win/Loss Distribution</h3>
          <p className="text-xs text-gray-500 mt-1">Last 3 months performance</p>
        </div>
        <div className="flex items-center gap-2 bg-gray-50 px-3 py-1.5 rounded-lg">
          <div className="w-1.5 h-1.5 rounded-full bg-indigo-400"></div>
          <span className="text-xs font-medium text-gray-700">{stats.gamesPlayed} Games</span>
        </div>
      </div>
      <Chart options={chartOptions} series={series} type="donut" height={280} />
    </div>
  );
};

export default WinLossChart;
