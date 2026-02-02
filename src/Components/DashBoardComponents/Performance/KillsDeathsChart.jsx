import React from 'react';
import Chart from 'react-apexcharts';

const KillsDeathsChart = ({ stats }) => {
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
        speed: 800
      }
    },
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        borderRadius: 10,
        borderRadiusApplication: 'end',
        dataLabels: {
          position: 'top'
        },
        distributed: true // This enables different colors per bar
      }
    },
    dataLabels: {
      enabled: true,
      offsetY: -25,
      style: {
        fontSize: '16px',
        fontWeight: 700,
        colors: ['#374151']
      },
      formatter: function(val) {
        return val.toFixed(0);
      }
    },
    colors: ['#22c55e', '#ef4444'], // Green for kills, Red for deaths
    xaxis: {
      categories: ['Total Kills', 'Total Deaths'],
      labels: {
        style: {
          fontSize: '14px',
          fontWeight: 600,
          colors: ['#22c55e', '#ef4444']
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
      labels: {
        style: {
          fontSize: '12px',
          fontWeight: 500,
          colors: '#6b7280'
        },
        formatter: function(val) {
          return val.toFixed(0);
        }
      }
    },
    grid: {
      borderColor: '#f3f4f6',
      strokeDashArray: 4,
      padding: {
        top: 0,
        right: 10,
        bottom: 0,
        left: 10
      }
    },
    legend: {
      show: false
    },
    tooltip: {
      enabled: true,
      y: {
        formatter: function(val) {
          return val.toFixed(0);
        }
      },
      style: {
        fontSize: '14px'
      },
      marker: {
        show: true
      }
    },
    states: {
      hover: {
        filter: {
          type: 'darken',
          value: 0.15
        }
      },
      active: {
        filter: {
          type: 'darken',
          value: 0.2
        }
      }
    }
  };

  const series = [
    {
      name: 'Count',
      data: [stats.totalKills, stats.totalDeaths]
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Kills vs Deaths</h3>
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-600">K/D Ratio:</span>
          <span className={`text-lg font-bold ${
            parseFloat(stats.kd) >= 1 ? 'text-green-600' : 'text-red-600'
          }`}>
            {stats.kd}
          </span>
        </div>
      </div>
      
      {/* Color Legend */}
      <div className="flex items-center justify-center gap-6 mb-4">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-green-500"></div>
          <span className="text-sm font-medium text-gray-700">Kills</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-red-500"></div>
          <span className="text-sm font-medium text-gray-700">Deaths</span>
        </div>
      </div>

      <Chart options={chartOptions} series={series} type="bar" height={280} />
    </div>
  );
};

export default KillsDeathsChart;
