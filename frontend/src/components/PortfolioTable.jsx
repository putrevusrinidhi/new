import { useState } from 'react';
import { portfolioAPI } from '../api';

export default function PortfolioTable({ items, onDelete, onError }) {
  const [deletingId, setDeletingId] = useState(null);

  const handleDelete = async (id, stockTicker) => {
    if (!window.confirm(`Are you sure you want to delete ${stockTicker} from your portfolio?`)) {
      return;
    }

    setDeletingId(id);
    try {
      await portfolioAPI.delete(id);
      onDelete(); // Refresh the portfolio list
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to delete portfolio item';
      onError(errorMessage);
    } finally {
      setDeletingId(null);
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (items.length === 0) {
    return (
      <div className="bg-white p-8 rounded-lg shadow-md text-center">
        <div className="text-gray-500 text-lg">📈 No portfolio items yet</div>
        <p className="text-gray-400 mt-2">Add your first stock to get started!</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
      <div className="px-6 py-4 bg-gray-50 border-b">
        <h2 className="text-xl font-semibold text-gray-800">Portfolio Holdings</h2>
        <p className="text-gray-600 text-sm mt-1">{items.length} holdings</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock Ticker
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Volume
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Added Date
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Last Updated
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {items.map((item) => (
              <tr key={item._id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="flex-shrink-0 h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-semibold text-sm">
                        {item.stockTicker.charAt(0)}
                      </span>
                    </div>
                    <div className="ml-3">
                      <div className="text-sm font-medium text-gray-900">
                        {item.stockTicker}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900 font-medium">
                    {item.volume.toLocaleString()} shares
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(item.createdAt)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(item.updatedAt)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button
                    onClick={() => handleDelete(item._id, item.stockTicker)}
                    disabled={deletingId === item._id}
                    className={`inline-flex items-center px-3 py-1 rounded-md text-sm font-medium transition-colors ${\n                      deletingId === item._id\n                        ? 'bg-gray-100 text-gray-400 cursor-not-allowed'\n                        : 'bg-red-100 text-red-700 hover:bg-red-200'\n                    }`}\n                  >\n                    {deletingId === item._id ? (\n                      <>\n                        <svg className=\"animate-spin -ml-1 mr-2 h-4 w-4\" fill=\"none\" viewBox=\"0 0 24 24\">\n                          <circle \n                            className=\"opacity-25\" \n                            cx=\"12\" \n                            cy=\"12\" \n                            r=\"10\" \n                            stroke=\"currentColor\" \n                            strokeWidth=\"4\"\n                          />\n                          <path \n                            className=\"opacity-75\" \n                            fill=\"currentColor\" \n                            d=\"M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z\"\n                          />\n                        </svg>\n                        Deleting...\n                      </>\n                    ) : (\n                      <>\n                        <svg className=\"w-4 h-4 mr-1\" fill=\"none\" stroke=\"currentColor\" viewBox=\"0 0 24 24\">\n                          <path strokeLinecap=\"round\" strokeLinejoin=\"round\" strokeWidth={2} d=\"M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16\" />\n                        </svg>\n                        Delete\n                      </>\n                    )}\n                  </button>\n                </td>\n              </tr>\n            ))}\n          </tbody>\n        </table>\n      </div>\n    </div>\n  );\n}
