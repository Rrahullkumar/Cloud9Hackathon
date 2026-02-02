import React from 'react';
import Chart from 'react-apexcharts';
import { getRadarChartData } from '../../../../utils/comparisonCalculations';

const RadarComparison = ({ teamA, teamB, teamAStats, teamBStats }) => {
  const radarData = getRadarChartData(teamAStats, teamBStats);

  const chartOptions = {
    chart: {
      type: 'radar',
      fontFamily: 'Inter, system-ui, sans-serif',
      toolbar: { show: false },
      animations: {
        enabled: true,
        speed: 800
      }
    },
    xaxis: {
      categories: radarData.categories,
      labels: {
        style: {
          fontSize: '12px',
          fontWeight: 600,
          colors: ['#374151']
        }
      }
    },
    yaxis: {
      show: false,
      min: 0,
      max: 100
    },
    stroke: {
      show: true,
      width: 2
    },
    fill: {
      opacity: 0.2
    },
    markers: {
      size: 4,
      hover: {
        size: 6
      }
    },
    legend: {
      show: true,
      position: 'bottom',
      fontSize: '14px',
      fontWeight: 600,
      markers: {
        width: 12,
        height: 12,
        radius: 3
      }
    },
    colors: ['#3b82f6', '#f97316'],
    dataLabels: {
      enabled: false
    },
    plotOptions: {
      radar: {
        polygons: {
          strokeColors: '#e5e7eb',
          strokeWidth: 1,
          connectorColors: '#e5e7eb',
          fill: {
            colors: ['#f9fafb', '#ffffff']
          }
        }
      }
    }
  };

  const series = [
    {
      name: teamA.name,
      data: radarData.teamAData
    },
    {
      name: teamB.name,
      data: radarData.teamBData
    }
  ];

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4 text-center">
        Performance Radar
      </h3>
      <p className="text-sm text-gray-600 text-center mb-6">
        Normalized comparison across 6 key metrics
      </p>
      <Chart options={chartOptions} series={series} type="radar" height={400} />
    </div>
  );
};

export default RadarComparison;
