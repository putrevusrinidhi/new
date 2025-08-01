import React from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import '../chartSetup';

const PortfolioChart = ({ items }) => {
  const getDataForChart = () => {
    const assetsByType = items.reduce((acc, item) => {
      acc[item.type] = acc[item.type] ? acc[item.type] + item.quantity * item.purchasePrice : item.quantity * item.purchasePrice;
      return acc;
    }, {});

    const labels = Object.keys(assetsByType);
    const data = Object.values(assetsByType);
    
    // HSBC color palette
    const hsbcColors = [
      '#db0011', '#7e0068', '#f3f3f3', '#555555',
      '#ee1c25', '#a7a9ac', '#58595b', '#242424',
      '#8b8c8e', '#e6e7e8', '#c1c2c3', '#fff'
    ];

    return {
      labels,
      datasets: [
        {
          label: 'Portfolio Value by Asset Type',
          backgroundColor: hsbcColors,
          borderColor: hsbcColors.map(color => color + 'FF'),
          borderWidth: 1,
          data: data,
          hoverBackgroundColor: hsbcColors.map(color => color + 'CC'),
          hoverBorderColor: hsbcColors.map(color => color + 'FF'),
          hoverBorderWidth: 1
        }
      ]
    };
  };

  if (!items || items.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-black mb-4">Portfolio Distribution</h2>
        <div className="text-center py-12 text-gray-500">
          <div className="w-12 h-12 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-500" fill="currentColor" viewBox="0 0 20 20">
              <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z" />
            </svg>
          </div>
          <p className="text-sm">No data available for chart visualization.</p>
          <p className="text-xs mt-1">Add some portfolio items to see the distribution!</p>
        </div>
      </div>
    );
  }


  const assetsByType = items.reduce((acc, item) => {
    acc[item.type] = acc[item.type] ? acc[item.type] + item.quantity * item.purchasePrice : item.quantity * item.purchasePrice;
    return acc;
  }, {});

  const hsbcColorsForPie = [
    '#db0011', '#7e0068', '#555555', '#ee1c25',
    '#a7a9ac', '#58595b', '#242424', '#8b8c8e',
    '#e6e7e8', '#c1c2c3'
  ];

  const pieData = {
    labels: Object.keys(assetsByType),
    datasets: [
      {
        data: Object.values(assetsByType),
        backgroundColor: hsbcColorsForPie,
        hoverBackgroundColor: hsbcColorsForPie.map(color => color + 'CC')
      }
    ]
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-black mb-4">Portfolio Distribution</h2>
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
                       size: 13
                     },
                     color: '#000'
                   }
                 },
                 tooltip: {
                   backgroundColor: '#000',
                   titleColor: '#fff',
                   bodyColor: '#fff',
                   borderColor: '#444',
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
                     color: '#e5e7eb',
                     borderColor: '#9ca3af'
                   },
                   ticks: {
                     callback: function(value) {
                       return '$' + value.toLocaleString();
                     },
                     font: {
                       size: 12
                     },
                     color: '#000'
                   }
                 },
                 x: {
                   grid: {
                     display: false
                   },
                   ticks: {
                     font: {
                       size: 12
                     },
                     color: '#000'
                   }
                 }
               }
             }}
        />
      </div>
      <div className="mt-6 h-64">
        <Pie data={pieData} options={{
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              display: true,
              position: 'right',
              labels: {
                font: {
                  size: 13
                },
                color: '#000',
                padding: 12
              }
            },
            tooltip: {
              backgroundColor: '#000',
              titleColor: '#fff',
              bodyColor: '#fff',
              borderColor: '#444',
              borderWidth: 1,
              cornerRadius: 6,
              callbacks: {
                label: function(context) {
                  const total = context.dataset.data.reduce((a, b) => a + b, 0);
                  const percentage = ((context.parsed * 100) / total).toFixed(1);
                  return `${context.label}: $${context.parsed.toLocaleString()} (${percentage}%)`;
                }
              }
            }
          }
        }}/>
      </div>
    </div>
  );
};

export default PortfolioChart;

