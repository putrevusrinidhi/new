import React, { useEffect, useState } from 'react';
import AddItemForm from './components/AddItemForm';
import PortfolioTable from './components/PortfolioTable';
import PortfolioChart from './components/PortfolioChart';
import { portfolioAPI } from './api';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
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
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 via-white to-cyan-100">
      <div className="max-w-7xl mx-auto py-10 px-4">
        <div className="text-center mb-10">
          <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-600 via-blue-600 to-green-600 bg-clip-text text-transparent mb-4">
            📊 Portfolio Management
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Track, manage, and grow your investment portfolio with real-time insights
          </p>
        </div>
      <AddItemForm onItemAdded={fetchPortfolioItems} />
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}
      {loading ? (
        <div className="text-center py-10">
          <p className="text-xl text-gray-500">Loading...</p>
        </div>
      ) : (
        <>
          <PortfolioTable items={portfolioItems} onItemDeleted={fetchPortfolioItems} />
          <PortfolioChart items={portfolioItems} />
        </>
      )}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
      </div>
    </div>
  );
};

export default App;

