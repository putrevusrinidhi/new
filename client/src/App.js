import React, { useEffect, useState } from 'react';
import AddItemForm from './components/AddItemForm';
import PortfolioTable from './components/PortfolioTable';
import PortfolioChart from './components/PortfolioChart';
import { portfolioAPI } from './api';
import './index.css';

const App = () => {
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchPortfolioItems = async () => {
    setLoading(true);
    setError('');
    try {
      const items = await portfolioAPI.getAllItems();
      setPortfolioItems(items);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch portfolio items');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPortfolioItems();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Portfolio Tracker Dashboard
            </h1>
            <p className="text-gray-600">
              Manage and track your investment portfolio
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-lg p-4">
            <div className="flex items-center">
              <svg className="w-5 h-5 text-red-400 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
              <p className="text-red-700 font-medium">{error}</p>
            </div>
          </div>
        )}

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-600">Loading your portfolio...</p>
          </div>
        ) : (
          /* 2-Column Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Panel - Add Item Form */}
            <div className="lg:col-span-4">
              <AddItemForm onItemAdded={fetchPortfolioItems} />
            </div>

            {/* Right Panel - Portfolio Overview */}
            <div className="lg:col-span-8 space-y-6">
              <PortfolioTable items={portfolioItems} onItemDeleted={fetchPortfolioItems} onItemUpdated={fetchPortfolioItems} />
              <PortfolioChart items={portfolioItems} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
