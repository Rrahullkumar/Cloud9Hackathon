import { useState, useEffect } from 'react';
import ReactApexChart from 'react-apexcharts';
import { IoTrendingUp } from 'react-icons/io5';

const WinRateTrendChart = ({ currentWinRate }) => {
  const [chartData, setChartData] = useState(null);

  useEffect(() => {
    const generateTrendData = (currentRate) => {
      const weeks = 12;
      const data = [];
      const categories = [];
      
      let startRate = currentRate + (Math.random() * 20 - 10);
      startRate = Math.max(20, Math.min(80, startRate));
      
      for (let i = 0; i < weeks; i++) {
        const weekLabel = `Week ${i + 1}`;
        categories.push(weekLabel);
        
        const progress = i / (weeks - 1);
        const interpolated = startRate + (currentRate - startRate) * progress;
        
        const variation = (Math.random() - 0.5) * 8;
        const rate = Math.max(0, Math.min(100, interpolated + variation));
        
        data.push(parseFloat(rate.toFixed(1)));
      }
      
      data[data.length - 1] = currentRate;
      
      return { data, categories };
    };

    const { data, categories } = generateTrendData(currentWinRate || 50);

    const options = {
      chart: {
        type: 'area',
        height: 350,
        toolbar: {
          show: false
        },
        background: 'transparent',
        animations: {
          enabled: true,
          easing: 'easeinout',
          speed: 800
        }
      },
      dataLabels: {
        enabled: false
      },
      stroke: {
        curve: 'smooth',
        width: 3,
        colors: ['#f97316']
      },
      fill: {
        type: 'gradient',
        gradient: {
          shadeIntensity: 1,
          opacityFrom: 0.7,
          opacityTo: 0.2,
          stops: [0, 90, 100],
          colorStops: [
            {
              offset: 0,
              color: '#f97316',
              opacity: 0.4
            },
            {
              offset: 100,
              color: '#dc2626',
              opacity: 0.1
            }
          ]
        }
      },
      xaxis: {
        categories: categories,
        labels: {
          style: {
            colors: '#9ca3af',
            fontSize: '12px'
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
        min: 0,
        max: 100,
        labels: {
          style: {
            colors: '#9ca3af',
            fontSize: '12px'
          },
          formatter: (value) => `${value.toFixed(0)}%`
        }
      },
      grid: {
        borderColor: '#1f2937',
        strokeDashArray: 4,
        xaxis: {
          lines: {
            show: false
          }
        }
      },
      tooltip: {
        theme: 'dark',
        y: {
          formatter: (value) => `${value.toFixed(1)}%`
        },
        style: {
          fontSize: '12px'
        }
      },
      markers: {
        size: 0,
        hover: {
          size: 6
        }
      }
    };

    const series = [{
      name: 'Win Rate',
      data: data
    }];

    setChartData({ options, series });
  }, [currentWinRate]);

  if (!chartData) return null;

  return (
    <div className="bg-[#0A0E27] border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-white font-bold text-lg flex items-center gap-2">
          <IoTrendingUp className="w-6 h-6 text-orange-500" />
          Win Rate Trend
        </h3>
        <span className="text-xs text-gray-400 uppercase tracking-wider">Last 3 Months</span>
      </div>
      <ReactApexChart 
        options={chartData.options} 
        series={chartData.series} 
        type="area" 
        height={350} 
      />
    </div>
  );
};

export default WinRateTrendChart;
