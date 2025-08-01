import { useState } from 'react';
import { portfolioAPI } from '../api';

export default function AddItemForm({ onAdd, onError }) {
  const [form, setForm] = useState({
    name: '',
    type: '',
    quantity: '',
    purchasePrice: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: (name === 'quantity' || name === 'purchasePrice') ? value : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!form.name || !form.type || !form.quantity || !form.purchasePrice) {
      onError('Please fill in all fields');
      return;
    }

    if (parseFloat(form.quantity) <= 0) {
      onError('Quantity must be greater than 0');
      return;
    }

    if (parseFloat(form.purchasePrice) <= 0) {
      onError('Price must be greater than 0');
      return;
    }

    setLoading(true);
    try {
      await portfolioAPI.create({
        name: form.name.trim(),
        type: form.type.toLowerCase(),
        quantity: parseFloat(form.quantity),
        purchasePrice: parseFloat(form.purchasePrice),
        purchaseDate: new Date().toISOString()
      });
      
      setForm({ name: '', type: '', quantity: '', purchasePrice: '' });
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
            <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
              Asset Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={form.name}
              onChange={handleChange}
              placeholder="e.g., Bitcoin, Apple Inc."
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700 mb-1">
              Type *
            </label>
            <select
              id="type"
              name="type"
              value={form.type}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              disabled={loading}
            >
              <option value="">Select a type</option>
              <option value="stock">Stock</option>
              <option value="bond">Bond</option>
              <option value="crypto">Crypto</option>
              <option value="etf">ETF</option>
              <option value="real_estate">Real Estate</option>
              <option value="mutual_fund">Mutual Fund</option>
            </select>
          </div>

          <div>
            <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
              Quantity *
            </label>
            <input
              id="quantity"
              name="quantity"
              type="number"
              value={form.quantity}
              onChange={handleChange}
              placeholder="e.g., 100"
              min="0"
              step="1"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
              disabled={loading}
            />
          </div>

          <div>
            <label htmlFor="purchasePrice" className="block text-sm font-medium text-gray-700 mb-1">
              Purchase Price ($) *
            </label>
            <input
              id="purchasePrice"
              name="purchasePrice"
              type="number"
              value={form.purchasePrice}
              onChange={handleChange}
              placeholder="e.g., 1000"
              min="0"
              step="0.01"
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
