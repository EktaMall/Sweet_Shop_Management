import { useState, useEffect } from 'react';
import { sweetService } from '../services/api';
import { Sweet } from '../types';
import SweetCard from '../components/SweetCard';
import SearchBar from '../components/SearchBar';
import AddSweetModal from '../components/AddSweetModal';
import Cart from '../components/Cart';
import { useCart } from '../contexts/CartContext';
import './Dashboard.css';

interface DashboardProps {
  user: any;
  onLogout: () => void;
}

export default function Dashboard({ user, onLogout }: DashboardProps) {
  const [sweets, setSweets] = useState<Sweet[]>([]);
  const [filteredSweets, setFilteredSweets] = useState<Sweet[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showCart, setShowCart] = useState(false);
  const [searchParams, setSearchParams] = useState({
    name: '',
    category: '',
    minPrice: '',
    maxPrice: '',
  });

  const { getTotalItems } = useCart();
  const isAdmin = user.role === 'admin';

  useEffect(() => {
    loadSweets();
  }, []);

  // Remove auto-search on param change - user will click Search button
  // useEffect(() => {
  //   if (searchParams.name || searchParams.category || searchParams.minPrice || searchParams.maxPrice) {
  //     handleSearch();
  //   } else {
  //     setFilteredSweets(sweets);
  //   }
  // }, [searchParams, sweets]);

  const loadSweets = async () => {
    try {
      setLoading(true);
      setError(''); // Clear previous errors
      const data = await sweetService.getAll();
      setSweets(data);
      setFilteredSweets(data);
      if (data.length === 0) {
        setError('No sweets available. Add some sweets to get started!');
      }
    } catch (err: any) {
      console.error('Load sweets error:', err);
      const errorMessage = err.response?.data?.error || 'Failed to load sweets';
      setError(errorMessage);
      setSweets([]);
      setFilteredSweets([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async () => {
    try {
      setError(''); // Clear previous errors
      const params: any = {};
      if (searchParams.name.trim()) params.name = searchParams.name.trim();
      if (searchParams.category.trim()) params.category = searchParams.category.trim();
      if (searchParams.minPrice && !isNaN(parseFloat(searchParams.minPrice))) {
        params.minPrice = parseFloat(searchParams.minPrice);
      }
      if (searchParams.maxPrice && !isNaN(parseFloat(searchParams.maxPrice))) {
        params.maxPrice = parseFloat(searchParams.maxPrice);
      }

      // Only search if at least one parameter is provided
      if (Object.keys(params).length === 0) {
        setFilteredSweets(sweets);
        return;
      }

      const results = await sweetService.search(params);
      setFilteredSweets(results);
      if (results.length === 0) {
        setError('No sweets found matching your search criteria');
      }
    } catch (err: any) {
      console.error('Search error:', err);
      const errorMessage = err.response?.data?.error || err.response?.data?.errors?.[0]?.msg || 'Search failed';
      setError(errorMessage);
      // On error, show all sweets
      setFilteredSweets(sweets);
    }
  };

  const handlePurchase = async (id: number) => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    if (!token) {
      setError('Please log in to purchase sweets');
      return;
    }

    try {
      setError(''); // Clear previous errors
      const updatedSweet = await sweetService.purchase(id, 1);
      // Reload sweets to get updated quantities
      await loadSweets();
      // Show success message briefly
      const sweet = sweets.find(s => s.id === id);
      if (sweet) {
        setError(`Successfully purchased ${sweet.name}!`);
        setTimeout(() => setError(''), 3000);
      }
    } catch (err: any) {
      console.error('Purchase error:', err);
      const errorMessage = err.response?.data?.error || err.message || 'Purchase failed';
      setError(errorMessage);
      // Check if it's an authentication error
      if (err.response?.status === 401 || err.response?.status === 403) {
        setError('Authentication failed. Please log in again.');
        // Optionally redirect to login
        // window.location.href = '/login';
      } else if (err.response?.status === 400) {
        // Keep the specific error message from backend (e.g., "Insufficient quantity")
        setError(errorMessage);
      }
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this sweet?')) {
      return;
    }
    try {
      await sweetService.delete(id);
      await loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Delete failed');
    }
  };

  const handleRestock = async (id: number, quantity: number) => {
    try {
      await sweetService.restock(id, quantity);
      await loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Restock failed');
    }
  };

  const handleAddSweet = async (sweetData: any) => {
    try {
      await sweetService.create(sweetData);
      setShowAddModal(false);
      await loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Failed to add sweet');
    }
  };

  const handleUpdateSweet = async (id: number, sweetData: any) => {
    try {
      await sweetService.update(id, sweetData);
      await loadSweets();
    } catch (err: any) {
      alert(err.response?.data?.error || 'Update failed');
    }
  };

  if (loading) {
    return <div className="loading">Loading sweets...</div>;
  }

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>🍬 Sweet Shop Management</h1>
          <div className="header-actions">
            {!isAdmin && (
              <button onClick={() => setShowCart(true)} className="btn-cart">
                🛒 Cart ({getTotalItems()})
              </button>
            )}
            <span className="user-info">Welcome, {user.email} ({user.role})</span>
            <button onClick={onLogout} className="btn-logout">
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="dashboard-main">
        {error && (
          <div className={`error-banner ${error.includes('Successfully') ? 'success' : ''}`}>
            {error}
            <button onClick={() => setError('')}>×</button>
          </div>
        )}

        <div className="dashboard-controls">
          <SearchBar
            searchParams={searchParams}
            onSearchChange={setSearchParams}
            onSearch={handleSearch}
            onClear={() => {
              setFilteredSweets(sweets);
              setError('');
            }}
          />
          {isAdmin && (
            <button onClick={() => setShowAddModal(true)} className="btn-add">
              + Add New Sweet
            </button>
          )}
        </div>

        <div className="sweets-grid">
          {filteredSweets.length === 0 ? (
            <div className="empty-state">No sweets found</div>
          ) : (
            filteredSweets.map((sweet) => (
              <SweetCard
                key={sweet.id}
                sweet={sweet}
                isAdmin={isAdmin}
                onPurchase={handlePurchase}
                onDelete={handleDelete}
                onRestock={handleRestock}
                onUpdate={handleUpdateSweet}
                showAddToCart={!isAdmin}
              />
            ))
          )}
        </div>
      </main>

      {showAddModal && (
        <AddSweetModal
          onClose={() => setShowAddModal(false)}
          onSave={handleAddSweet}
        />
      )}

      {showCart && (
        <Cart
          onClose={() => setShowCart(false)}
          onPurchaseComplete={loadSweets}
        />
      )}
    </div>
  );
}

