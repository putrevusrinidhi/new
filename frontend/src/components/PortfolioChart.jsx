import { Pie, Doughnut } from "react-chartjs-2";
import { Chart, ArcElement, Tooltip, Legend } from "chart.js";
Chart.register(ArcElement, Tooltip, Legend);

export default function PortfolioChart({ items }) {
  if (items.length === 0) {
    return (
      <div className="bg-white p-6 rounded-lg shadow-md text-center">
        <div className="text-gray-500 text-lg">📊 No data to visualize</div>
        <p className="text-gray-400 mt-2">Add portfolio items to see the breakdown</p>
      </div>
    );
  }

  // Filter and validate data, then group by name and sum quantities
  const validItems = items.filter(item => item.name && !isNaN(item.quantity));
  const dataByStock = validItems.reduce((acc, curr) => {
    acc[curr.name] = (acc[curr.name] || 0) + curr.quantity;
    return acc;
  }, {});

  // Generate colors for each stock
  const colors = [
    '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6',
    '#06b6d4', '#84cc16', '#f97316', '#ec4899', '#6366f1'
  ];

  const chartData = {
    labels: Object.keys(dataByStock),
    datasets: [
      {
        label: 'Shares',
        data: Object.values(dataByStock),
        backgroundColor: colors.slice(0, Object.keys(dataByStock).length),
        borderColor: colors.slice(0, Object.keys(dataByStock).length),
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 20,
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: function(context) {
            const label = context.label || '';
            const value = context.parsed || 0;
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((value / total) * 100).toFixed(1);
            return `${label}: ${value.toLocaleString()} shares (${percentage}%)`;
          }
        }
      }
    },
  };

  const totalShares = Object.values(dataByStock).reduce((a, b) => a + b, 0);

  return (
    <div className="bg-white p-6 rounded-lg shadow-md">
      <div className="text-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Portfolio Distribution</h2>
        <p className="text-gray-600 text-sm mt-1">
          Total: {totalShares.toLocaleString()} shares across {Object.keys(dataByStock).length} stocks
        </p>
      </div>
      
      <div className="h-80">
        <Doughnut data={chartData} options={chartOptions} />
      </div>
      
      <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
        {Object.entries(dataByStock).map(([ticker, shares], index) => {
          const percentage = ((shares / totalShares) * 100).toFixed(1);
          return (
            <div key={ticker} className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full" 
                style={{ backgroundColor: colors[index] }}
              />
              <span className="font-medium">{ticker}:</span>
              <span className="text-gray-600">{shares} ({percentage}%)</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

