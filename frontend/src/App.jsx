import { useEffect, useState } from 'react';
import { portfolioAPI } from './api';
import AddItemForm from './components/AddItemForm';
import PortfolioTable from './components/PortfolioTable';
import PortfolioChart from './components/PortfolioChart';
import ErrorAlert from './components/ErrorAlert';

function App() {
  const [portfolioItems, setPortfolioItems] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  const fetchPortfolioItems = async () => {
    try {
      const response = await portfolioAPI.getAll();
      setPortfolioItems(response.data.data);
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to fetch portfolio items';
      setErrorMessage(errorMessage);
    }
  };

  useEffect(() => {
    fetchPortfolioItems();
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <header className="text-center mb-10">
        <h1 className="text-3xl font-bold text-gray-800">📈 Portfolio Management</h1>
        <p className="text-gray-600 mt-2">Track and manage your investments easily</p>
      </header>

      <ErrorAlert message={errorMessage} onClose={() => setErrorMessage('')} />

      <AddItemForm onAdd={fetchPortfolioItems} onError={setErrorMessage} />

      <PortfolioTable items={portfolioItems} onDelete={fetchPortfolioItems} onError={setErrorMessage} />

      <PortfolioChart items={portfolioItems} />
    </div>
  );
}

export default App;

