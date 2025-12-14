import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { authService, sweetService } from '../services/api';
import './Auth.css';

interface LoginProps {
  onLogin: (user: any) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [productCount, setProductCount] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    // Get product count for statistics
    sweetService.getAll()
      .then(sweets => setProductCount(sweets.length))
      .catch(() => setProductCount(20)); // Fallback to default
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await authService.login(email, password);
      onLogin(response.user);
      navigate('/');
    } catch (err: any) {
      setError(err.response?.data?.error || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-decor" aria-hidden="true">
        <div className="candy candy-1" />
        <div className="candy candy-2" />
        <div className="candy candy-3" />
        <div className="candy candy-4" />
        <div className="candy candy-5" />
        <div className="candy candy-6" />
      </div>
      <div className="auth-wrapper">
        <div className="auth-left">
          <div className="logo-section">
            <div className="logo">🍬</div>
            <h1 className="brand-name">Sweet Shop</h1>
            <h2 className="brand-subtitle">Management System</h2>
          </div>
          
          <div className="summary-section">
            <p className="summary-text">
              Your comprehensive solution for managing a sweet shop inventory with ease.
              Streamline operations, track inventory, and delight customers with our intuitive platform.
              Experience seamless inventory management designed for modern sweet shop businesses.
            </p>
          </div>

          <div className="stats-section">
            <div className="stat-item">
              <div className="stat-icon">📦</div>
              <div className="stat-content">
                <div className="stat-number">{productCount}+</div>
                <div className="stat-label">Products Managed</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">😊</div>
              <div className="stat-content">
                <div className="stat-number">1000+</div>
                <div className="stat-label">Happy Customers</div>
              </div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">🕐</div>
              <div className="stat-content">
                <div className="stat-number">24/7</div>
                <div className="stat-label">Support</div>
              </div>
            </div>
          </div>
        </div>

        <div className="auth-card">
          <h2>Login</h2>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <div className="input-wrapper">
                <span className="input-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M4 7.5C4 6.11929 5.11929 5 6.5 5H17.5C18.8807 5 20 6.11929 20 7.5V16.5C20 17.8807 18.8807 19 17.5 19H6.5C5.11929 19 4 17.8807 4 16.5V7.5Z" stroke="currentColor" strokeWidth="1.8" />
                    <path d="M6 8L11.2 12.1C11.6733 12.4733 12.3267 12.4733 12.8 12.1L18 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-wrapper">
                <span className="input-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M8 10V8C8 5.79086 9.79086 4 12 4C14.2091 4 16 5.79086 16 8V10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                    <path d="M7.5 10H16.5C17.8807 10 19 11.1193 19 12.5V17.5C19 18.8807 17.8807 20 16.5 20H7.5C6.11929 20 5 18.8807 5 17.5V12.5C5 11.1193 6.11929 10 7.5 10Z" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <input
                  type="password"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary">
              {loading ? 'Logging in...' : 'Login'}
            </button>
          </form>
          <p className="auth-link">
            Don't have an account? <Link to="/register">Register here</Link>
          </p>
          <p className="auth-hint">
            Demo: admin@sweetshop.com / admin123
          </p>
        </div>
      </div>
      
      <footer className="auth-footer">
        <p>&copy; {new Date().getFullYear()} Sweet Shop Management System. All rights reserved.</p>
      </footer>
    </div>
  );
}

