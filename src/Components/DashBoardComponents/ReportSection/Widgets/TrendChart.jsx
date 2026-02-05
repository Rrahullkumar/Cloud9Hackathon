import React from 'react';
import Chart from 'react-apexcharts';

const TrendChart = ({ teamA, teamB, teamATrend, teamBTrend }) => {
  const categories = teamATrend.map(d => d.period);

  const chartOptions = {
    chart: {
      type: 'line',
      fontFamily: 'Inter, system-ui, sans-serif',
      toolbar: { show: false },
      animations: {
        enabled: true,
        speed: 800
      }
    },
    stroke: {
      curve: 'smooth',
      width: 3
    },
    colors: ['#3b82f6', '#f97316'],
    xaxis: {
      categories: categories,
      labels: {
        style: {
          fontSize: '12px',
          fontWeight: 500
        }
      }
    },
    yaxis: {
      min: 0,
      max: 100,
      title: {
        text: 'Win Rate (%)',
        style: {
          fontSize: '12px',
          fontWeight: 600
        }
      },
      labels: {
        formatter: (value) => `${value.toFixed(0)}%`
      }
    },
    legend: {
      show: true,
      position: 'top',
      fontSize: '14px',
      fontWeight: 600,
      markers: {
        width: 12,
        height: 12,
        radius: 3
      }
    },
    markers: {
      size: 6,
      hover: {
        size: 8
      }
    },
    grid: {
      borderColor: '#e5e7eb',
      strokeDashArray: 4
    },
    tooltip: {
      y: {
        formatter: (value) => `${value.toFixed(1)}%`
      }
    }
  };

  const series = [
    {
      name: teamA.name,
      data: teamATrend.map(d => d.wr)
    },
    {
      name: teamB.name,
      data: teamBTrend.map(d => d.wr)
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-4">
      <Chart options={chartOptions} series={series} type="line" height={300} />
    </div>
  );
};

export default TrendChart;
