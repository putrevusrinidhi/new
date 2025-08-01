import React from 'react';
import { Bar } from 'react-chartjs-2';
import '../chartSetup';

const PortfolioChart = ({ items }) => {
  const getDataForChart = () => {
    const assetsByType = items.reduce((acc, item) => {
      acc[item.type] = acc[item.type] ? acc[item.type] + item.quantity * item.purchasePrice : item.quantity * item.purchasePrice;
      return acc;
    }, {});

    const labels = Object.keys(assetsByType);
    const data = Object.values(assetsByType);

    return {
      labels,
      datasets: [
        {
          label: 'Portfolio Value by Asset Type',
          backgroundColor: [
            'rgba(54, 162, 235, 0.6)',
            'rgba(75, 192, 192, 0.6)',
            'rgba(255, 206, 86, 0.6)',
            'rgba(231, 233, 237, 0.6)',
            'rgba(255, 159, 64, 0.6)',
            'rgba(153, 102, 255, 0.6)',
            'rgba(201, 203, 207, 0.6)'
          ],
          borderColor: [
            'rgba(54, 162, 235, 1)',
            'rgba(75, 192, 192, 1)',
            'rgba(255, 206, 86, 1)',
            'rgba(231, 233, 237, 1)',
            'rgba(255, 159, 64, 1)',
            'rgba(153, 102, 255, 1)',
            'rgba(201, 203, 207, 1)'
          ],
          borderWidth: 1,
          data: data
        }
      ]
    };
  };

  if (!items || items.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Portfolio Distribution</h2>
        <div className="text-center py-12 text-gray-400">
          <div className="w-12 h-12 mx-auto mb-4 bg-gray-100 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </div>
          <p className="text-sm">No data available for chart visualization.</p>
          <p className="text-xs mt-1">Add some portfolio items to see the distribution!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Portfolio Distribution</h2>
      <div className="h-80">
        <Bar data={getDataForChart()}
             options={{
               responsive: true,
               maintainAspectRatio: false,
               plugins: {
                 legend: {
                   display: true,
                   position: 'top',
                   labels: {
                     usePointStyle: true,
                     padding: 16,
                     font: {
                       size: 11
                     },
                     color: '#6B7280'
                   }
                 },
                 tooltip: {
                   backgroundColor: '#374151',
                   titleColor: '#F9FAFB',
                   bodyColor: '#F9FAFB',
                   borderColor: '#6B7280',
                   borderWidth: 1,
                   cornerRadius: 6,
                   callbacks: {
                     label: function(context) {
                       return `Value: $${context.parsed.y.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})}`;
                     }
                   }
                 }
               },
               scales: {
                 y: {
                   beginAtZero: true,
                   grid: {
                     color: '#F3F4F6',
                     borderColor: '#E5E7EB'
                   },
                   ticks: {
                     callback: function(value) {
                       return '$' + value.toLocaleString();
                     },
                     font: {
                       size: 10
                     },
                     color: '#6B7280'
                   }
                 },
                 x: {
                   grid: {
                     display: false
                   },
                   ticks: {
                     font: {
                       size: 10
                     },
                     color: '#6B7280'
                   }
                 }
               }
             }}
        />
      </div>
    </div>
  );
};

export default PortfolioChart;

