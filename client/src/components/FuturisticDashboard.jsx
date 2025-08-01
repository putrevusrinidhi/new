import React, { useState, useEffect } from 'react';
import { Line, Doughnut, Bar, Radar, PolarArea } from 'react-chartjs-2';

const FuturisticDashboard = ({ portfolioItems }) => {
  const [activeMetric, setActiveMetric] = useState('overview');
  const [animationClass, setAnimationClass] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [marketStatus, setMarketStatus] = useState('LIVE');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setAnimationClass('animate-fadeInUp');
    const timer = setTimeout(() => setAnimationClass(''), 600);
    return () => clearTimeout(timer);
  }, [activeMetric]);

  // Advanced calculations
  const totalValue = portfolioItems.reduce((sum, item) => sum + (item.quantity * item.purchasePrice), 0);
  const totalItems = portfolioItems.length;
  const assetTypes = [...new Set(portfolioItems.map(item => item.type))];
  const avgValue = totalValue / totalItems || 0;
  const highestValue = Math.max(...portfolioItems.map(item => item.quantity * item.purchasePrice), 0);
  const lowestValue = Math.min(...portfolioItems.map(item => item.quantity * item.purchasePrice), 0);

  // Performance metrics
  const performanceData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [{
      label: 'Portfolio Growth',
      data: [65, 69, 80, 81, 76, 85],
      borderColor: 'rgb(147, 51, 234)',
      backgroundColor: 'rgba(147, 51, 234, 0.1)',
      borderWidth: 3,
      fill: true,
      tension: 0.4,
      pointBackgroundColor: '#9333ea',
      pointBorderColor: '#ffffff',
      pointBorderWidth: 2,
      pointRadius: 6,
      pointHoverRadius: 8
    }]
  };

  // Asset distribution
  const distributionData = {
    labels: assetTypes.map(type => type.toUpperCase()),
    datasets: [{
      data: assetTypes.map(type => 
        portfolioItems
          .filter(item => item.type === type)
          .reduce((sum, item) => sum + (item.quantity * item.purchasePrice), 0)
      ),
      backgroundColor: [
        'rgba(147, 51, 234, 0.8)',
        'rgba(59, 130, 246, 0.8)',
        'rgba(16, 185, 129, 0.8)',
        'rgba(245, 158, 11, 0.8)',
        'rgba(239, 68, 68, 0.8)',
        'rgba(168, 85, 247, 0.8)',
        'rgba(6, 182, 212, 0.8)'
      ],
      borderColor: [
        'rgba(147, 51, 234, 1)',
        'rgba(59, 130, 246, 1)',
        'rgba(16, 185, 129, 1)',
        'rgba(245, 158, 11, 1)',
        'rgba(239, 68, 68, 1)',
        'rgba(168, 85, 247, 1)',
        'rgba(6, 182, 212, 1)'
      ],
      borderWidth: 2,
      hoverBorderWidth: 4,
      cutout: '60%'
    }]
  };

  // Risk assessment radar
  const riskData = {
    labels: ['Volatility', 'Liquidity', 'Diversification', 'Market Cap', 'Growth Potential', 'Stability'],
    datasets: [{
      label: 'Risk Profile',
      data: [65, 59, 90, 81, 56, 75],
      fill: true,
      backgroundColor: 'rgba(147, 51, 234, 0.2)',
      borderColor: 'rgba(147, 51, 234, 1)',
      pointBackgroundColor: 'rgba(147, 51, 234, 1)',
      pointBorderColor: '#fff',
      pointHoverBackgroundColor: '#fff',
      pointHoverBorderColor: 'rgba(147, 51, 234, 1)'
    }]
  };

  const metrics = [
    {
      id: 'overview',
      title: 'Portfolio Overview',
      icon: '📊',
      cards: [
        { title: 'Total Value', value: `$${totalValue.toLocaleString()}`, change: '+5.7%', color: 'text-green-400' },
        { title: 'Total Items', value: totalItems, change: `+${totalItems}`, color: 'text-blue-400' },
        { title: 'Asset Types', value: assetTypes.length, change: `${assetTypes.length} types`, color: 'text-purple-400' },
        { title: 'Avg Value', value: `$${avgValue.toFixed(2)}`, change: '+2.3%', color: 'text-yellow-400' }
      ]
    },
    {
      id: 'performance',
      title: 'Performance Analytics',
      icon: '📈',
      cards: [
        { title: 'Monthly Return', value: '+8.4%', change: '+1.2%', color: 'text-green-400' },
        { title: 'YTD Return', value: '+24.7%', change: '+3.1%', color: 'text-green-400' },
        { title: 'Best Performer', value: `$${highestValue.toFixed(2)}`, change: '+15.2%', color: 'text-green-400' },
        { title: 'Risk Score', value: '7.2/10', change: 'Moderate', color: 'text-yellow-400' }
      ]
    },
    {
      id: 'analytics',
      title: 'Advanced Analytics',
      icon: '🧠',
      cards: [
        { title: 'Sharpe Ratio', value: '1.45', change: 'Excellent', color: 'text-green-400' },
        { title: 'Beta', value: '0.89', change: 'Low Risk', color: 'text-blue-400' },
        { title: 'Alpha', value: '2.3%', change: 'Outperforming', color: 'text-green-400' },
        { title: 'Max Drawdown', value: '-8.2%', change: 'Good', color: 'text-yellow-400' }
      ]
    }
  ];

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: true,
        position: 'top',
        labels: {
          color: '#e5e7eb',
          font: { size: 12 },
          usePointStyle: true,
          padding: 20
        }
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#ffffff',
        bodyColor: '#e5e7eb',
        borderColor: '#6366f1',
        borderWidth: 1,
        cornerRadius: 8
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        ticks: { color: '#9ca3af' }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.1)' },
        ticks: { color: '#9ca3af' }
      }
    }
  };

  // Matrix Rain Component
  const MatrixRain = () => {
    useEffect(() => {
      const canvas = document.getElementById('matrix-bg');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      
      const matrix = '01010101PORTFOLIO$$';
      const drops = [];
      const columns = canvas.width / 15;
      
      for (let x = 0; x < columns; x++) {
        drops[x] = 1;
      }
      
      const draw = () => {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.04)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        ctx.fillStyle = '#00ff41';
        ctx.font = '10px Orbitron';
        
        for (let i = 0; i < drops.length; i++) {
          const text = matrix[Math.floor(Math.random() * matrix.length)];
          ctx.fillText(text, i * 15, drops[i] * 15);
          
          if (drops[i] * 15 > canvas.height && Math.random() > 0.975) {
            drops[i] = 0;
          }
          drops[i]++;
        }
      };
      
      const interval = setInterval(draw, 100);
      return () => clearInterval(interval);
    }, []);
    
    return (
      <canvas 
        id="matrix-bg" 
        className="fixed top-0 left-0 w-full h-full pointer-events-none z-0 opacity-20"
        style={{ background: 'transparent' }}
      />
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-900 p-6 relative overflow-hidden">
      {/* Matrix Background */}
      <MatrixRain />
      
      {/* Cyber Grid Background */}
      <div className="fixed inset-0 cyber-grid opacity-10 z-0" />
      
      {/* Holographic Corner Elements */}
      <div className="fixed top-0 left-0 w-32 h-32 border-t-4 border-l-4 border-cyan-400 opacity-60 z-10" />
      <div className="fixed top-0 right-0 w-32 h-32 border-t-4 border-r-4 border-cyan-400 opacity-60 z-10" />
      <div className="fixed bottom-0 left-0 w-32 h-32 border-b-4 border-l-4 border-cyan-400 opacity-60 z-10" />
      <div className="fixed bottom-0 right-0 w-32 h-32 border-b-4 border-r-4 border-cyan-400 opacity-60 z-10" />
      
      {/* Scanning Lines */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-10">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60 animate-pulse" />
        <div className="absolute top-2/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-400 to-transparent opacity-60 animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-pink-400 to-transparent opacity-60 animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <span className="text-2xl">🚀</span>
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Futuristic Portfolio Dashboard
              </h1>
              <p className="text-gray-400">Advanced AI-Powered Investment Analytics</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-gray-700">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${marketStatus === 'LIVE' ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
                <span className="text-gray-300 text-sm">{marketStatus}</span>
              </div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-sm rounded-lg px-4 py-2 border border-gray-700">
              <span className="text-gray-300 text-sm font-mono">
                {currentTime.toLocaleTimeString()}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex space-x-2 bg-gray-800/30 backdrop-blur-sm rounded-xl p-2 border border-gray-700">
          {metrics.map((metric) => (
            <button
              key={metric.id}
              onClick={() => setActiveMetric(metric.id)}
              className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all duration-300 ${
                activeMetric === metric.id
                  ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg transform scale-105'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              <span className="text-lg">{metric.icon}</span>
              <span className="font-medium">{metric.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className={`${animationClass}`}>
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.find(m => m.id === activeMetric)?.cards.map((card, index) => (
            <div
              key={index}
              className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105 hover:shadow-xl"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-gray-400 text-sm font-medium">{card.title}</h3>
                <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                </div>
              </div>
              <div className="flex items-end space-x-2">
                <span className="text-2xl font-bold text-white">{card.value}</span>
                <span className={`text-sm font-medium ${card.color}`}>{card.change}</span>
              </div>
              <div className="mt-3 h-1 bg-gray-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse" style={{width: `${Math.random() * 100}%`}}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Performance Chart */}
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold text-white">Portfolio Performance</h3>
              <div className="flex space-x-2">
                <button className="px-3 py-1 bg-purple-600 text-white rounded-lg text-sm hover:bg-purple-700 transition-colors">6M</button>
                <button className="px-3 py-1 bg-gray-700 text-gray-300 rounded-lg text-sm hover:bg-gray-600 transition-colors">1Y</button>
              </div>
            </div>
            <div className="h-48">
              <Line data={performanceData} options={{...chartOptions, maintainAspectRatio: false}} />
            </div>
          </div>

          {/* Asset Distribution */}
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300">
            <h3 className="text-xl font-semibold text-white mb-4">Asset Distribution</h3>
            <div className="h-48 flex items-center justify-center">
              <div className="w-40 h-40">
                <Doughnut data={distributionData} options={{
                  ...chartOptions,
                  maintainAspectRatio: false,
                  plugins: {
                    ...chartOptions.plugins,
                    legend: {
                      ...chartOptions.plugins.legend,
                      position: 'bottom',
                      labels: {
                        ...chartOptions.plugins.legend.labels,
                        font: { size: 10 },
                        padding: 10
                      }
                    }
                  }
                }} />
              </div>
            </div>
          </div>
        </div>

        {/* Advanced Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Risk Assessment */}
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300">
            <h3 className="text-xl font-semibold text-white mb-4">Risk Assessment</h3>
            <div className="h-48 flex items-center justify-center">
              <div className="w-44 h-44">
                <Radar data={riskData} options={{
                  ...chartOptions,
                  maintainAspectRatio: false,
                  plugins: {
                    ...chartOptions.plugins,
                    legend: {
                      display: false
                    }
                  },
                  scales: {
                    r: {
                      angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                      grid: { color: 'rgba(255, 255, 255, 0.1)' },
                      pointLabels: { 
                        color: '#9ca3af',
                        font: { size: 10 }
                      },
                      ticks: { color: '#9ca3af', backdropColor: 'transparent' }
                    }
                  }
                }} />
              </div>
            </div>
          </div>

          {/* Market Insights */}
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300">
            <h3 className="text-xl font-semibold text-white mb-4">Market Insights</h3>
            <div className="space-y-4">
              {[
                { label: 'Market Sentiment', value: 'Bullish', color: 'text-green-400' },
                { label: 'Volatility Index', value: 'Low', color: 'text-blue-400' },
                { label: 'Correlation Risk', value: 'Medium', color: 'text-yellow-400' },
                { label: 'Sector Rotation', value: 'Tech Heavy', color: 'text-purple-400' }
              ].map((insight, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-700/30 rounded-lg">
                  <span className="text-gray-300">{insight.label}</span>
                  <span className={`font-semibold ${insight.color}`}>{insight.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Recommendations */}
          <div className="bg-gray-800/40 backdrop-blur-sm rounded-xl p-6 border border-gray-700 hover:border-purple-500 transition-all duration-300">
            <h3 className="text-xl font-semibold text-white mb-4">AI Recommendations</h3>
            <div className="space-y-3">
              {[
                { type: 'BUY', asset: 'Tech ETF', confidence: '87%', color: 'text-green-400' },
                { type: 'HOLD', asset: 'Gold', confidence: '73%', color: 'text-yellow-400' },
                { type: 'SELL', asset: 'Oil Stocks', confidence: '91%', color: 'text-red-400' }
              ].map((rec, index) => (
                <div key={index} className="p-3 bg-gray-700/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className={`font-bold ${rec.color}`}>{rec.type}</span>
                    <span className="text-gray-400 text-sm">{rec.confidence}</span>
                  </div>
                  <p className="text-gray-300">{rec.asset}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-8 right-8">
        <button className="w-16 h-16 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 flex items-center justify-center">
          <span className="text-2xl text-white">+</span>
        </button>
      </div>
    </div>
  );
};

export default FuturisticDashboard;
