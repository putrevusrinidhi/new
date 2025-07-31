import { useState } from 'react';
import { portfolioAPI } from '../api';

export default function AddItemForm({ onAdd, onError }) {
  const [form, setForm] = useState({
    stockTicker: '',
    volume: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: name === 'volume' ? parseFloat(value) || '' : value.toUpperCase()
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!form.stockTicker || !form.volume) {
      onError('Please fill in all fields');
      return;
    }

    if (form.volume <= 0) {
      onError('Volume must be greater than 0');
      return;
    }

    setLoading(true);
    try {
      await portfolioAPI.create({
        stockTicker: form.stockTicker.toUpperCase(),
        volume: parseFloat(form.volume)
      });
      
      setForm({ stockTicker: '', volume: '' });
      onAdd(); // Refresh the portfolio list
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to add portfolio item';
      onError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Add Portfolio Item</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="stockTicker" className="block text-sm font-medium text-gray-700 mb-1">
              Stock Ticker *
            </label>
            <input
              id="stockTicker"
              name="stockTicker"
              type="text"
              value={form.stockTicker}
              onChange={handleChange}
              placeholder="e.g., AAPL, GOOGL"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              disabled={loading}
            />
          </div>
          
          <div>
            <label htmlFor="volume" className="block text-sm font-medium text-gray-700 mb-1">
              Volume (Shares) *
            </label>
            <input
              id="volume"
              name="volume"
              type="number"
              value={form.volume}
              onChange={handleChange}
              placeholder="e.g., 100"
              min="0"
              step="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              disabled={loading}
            />
          </div>
        </div>
        
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
            loading
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-blue-600 hover:bg-blue-700 text-white'
          }`}
        >
          {loading ? 'Adding...' : 'Add to Portfolio'}
        </button>
      </form>
    </div>
  );
}
