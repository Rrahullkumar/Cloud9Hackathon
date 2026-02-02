import React from 'react';
import Chart from 'react-apexcharts';

const SeriesPerformanceChart = ({ stats }) => {
  // Calculate middle series value (total - min - max)
  const middleValue = stats.totalKills - stats.minKills - stats.maxKills;
  
  const chartOptions = {
    chart: {
      type: 'bar',
      fontFamily: 'Inter, system-ui, sans-serif',
      toolbar: {
        show: false
      },
      background: 'transparent',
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
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        borderRadius: 12,
        borderRadiusApplication: 'end',
        dataLabels: {
          position: 'top'
        },
        distributed: true
      }
    },
    dataLabels: {
      enabled: true,
      offsetY: -25,
      style: {
        fontSize: '14px',
        fontWeight: 700,
        colors: ['#fff']
      },
      formatter: function(val) {
        return val + ' kills';
      },
      background: {
        enabled: true,
        foreColor: '#fff',
        padding: 6,
        borderRadius: 6,
        borderWidth: 0,
        opacity: 0.9
      }
    },
    colors: ['#ef4444', '#f59e0b', '#10b981'],
    fill: {
      type: 'gradient',
      gradient: {
        shade: 'dark',
        type: 'vertical',
        shadeIntensity: 0.5,
        gradientToColors: ['#dc2626', '#f97316', '#059669'],
        inverseColors: false,
        opacityFrom: 0.95,
        opacityTo: 0.75,
        stops: [0, 100]
      }
    },
    xaxis: {
      categories: ['Series 1', 'Series 2', 'Series 3'],
      labels: {
        style: {
          fontSize: '13px',
          fontWeight: 600,
          colors: '#9ca3af'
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
        text: 'Total Kills',
        style: {
          fontSize: '12px',
          fontWeight: 600,
          color: '#6b7280'
        }
      },
      labels: {
        style: {
          fontSize: '12px',
          colors: '#6b7280'
        }
      }
    },
    grid: {
      borderColor: '#374151',
      strokeDashArray: 3,
      xaxis: {
        lines: {
          show: false
        }
      },
      yaxis: {
        lines: {
          show: true
        }
      },
      padding: {
        top: 0,
        right: 0,
        bottom: 0,
        left: 10
      }
    },
    legend: {
      show: false
    },
    tooltip: {
      theme: 'dark',
      y: {
        formatter: function(val) {
          return val + ' kills';
        }
      },
      style: {
        fontSize: '12px',
        fontFamily: 'Inter, system-ui, sans-serif'
      },
      marker: {
        show: true
      }
    },
    states: {
      hover: {
        filter: {
          type: 'lighten',
          value: 0.15
        }
      },
      active: {
        filter: {
          type: 'darken',
          value: 0.1
        }
      }
    }
  };

  const series = [
    {
      name: 'Kills',
      data: [stats.minKills, middleValue, stats.maxKills]
    }
  ];

  return (
    <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 rounded-xl border border-gray-700 p-6 shadow-2xl">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-bold text-white mb-1">Series Performance</h3>
          <p className="text-sm text-gray-400">Kill distribution across series</p>
        </div>
        <div className="flex items-center gap-2 bg-gray-800/50 px-4 py-2 rounded-lg border border-gray-700">
          <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
          <span className="text-sm font-semibold text-gray-300">3 Series</span>
        </div>
      </div>

      {/* Chart */}
      <div className="relative">
        <Chart options={chartOptions} series={series} type="bar" height={320} />
      </div>

      {/* Simple Legend */}
      <div className="mt-4 flex items-center justify-center gap-6 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span className="text-gray-400">Worst: <span className="text-white font-semibold">{stats.minKills}</span></span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-amber-500"></div>
          <span className="text-gray-400">Average: <span className="text-white font-semibold">{stats.avgKills}</span></span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span className="text-gray-400">Best: <span className="text-white font-semibold">{stats.maxKills}</span></span>
        </div>
      </div>
    </div>
  );
};

export default SeriesPerformanceChart;
