import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogIn, LogOut, User } from 'lucide-react';
import { motion } from 'framer-motion';
// Removing Topbar.css so it pairs correctly with global index.css variables 

const Topbar = ({ user, setUser }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <nav className="glass-nav">
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
        <Link 
          to="/" 
          style={{ fontWeight: '800', fontSize: '1.4rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.6rem' }}
        >
          <div style={{ backgroundColor: 'var(--cc-red)', color: 'white', padding: '0.2rem 0.7rem', borderRadius: '8px', fontSize: '1.2rem', boxShadow: 'var(--shadow-md)' }}>C</div>
          <span>Distributor <span style={{ color: 'var(--cc-red)', fontWeight: '500' }}>Portal</span></span>
        </Link>
        
        <div className="nav-links" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          {!user && (
            <>
              <Link to="/">Home</Link>
              <Link to="/catalog">Catalog</Link>
              <Link 
                to="/retailer/login" 
                className="btn btn-outline" 
                style={{ padding: '0.5rem 1.2rem', display: 'flex', gap: '0.5rem', alignItems: 'center', borderColor: 'var(--border-ghost)', marginLeft: '1rem', background: 'var(--surface)' }}
              >
                <LogIn size={16} /> Retailer Login
              </Link>
              <Link 
                to="/admin/login" 
                style={{ fontSize: '0.85rem', color: 'var(--text-light)', marginLeft: '0.5rem', fontWeight: '600' }}
              >
                Admin Access
              </Link>
            </>
          )}

          {user?.role === 'retailer' && (
            <>
              <Link to="/retailer/dashboard">Order Dashboard</Link>
              <Link to="/retailer/orders">My Orders</Link>
            </>
          )}

          {user?.role === 'admin' && (
             <Link to="/admin/dashboard" style={{ color: 'var(--cc-red)', fontWeight: '600' }}>Admin Panel</Link>
          )}

          {user && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginLeft: '1rem', borderLeft: '1px solid var(--border-ghost)', paddingLeft: '1.5rem' }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: '600' }}>
                <User size={16} color="var(--cc-red)" />
                {user.role === 'admin' ? 'Admin' : 'Retailer'}
              </span>
              <button 
                className="btn btn-outline" 
                style={{ padding: '0.4rem 1rem', fontSize: '0.9rem', color: 'var(--text-main)', borderColor: '#e2e8f0' }}
                onClick={handleLogout}
              >
                Logout
              </button>
            </div>
          )}
        </div>

        <style>{`
          .nav-links a {
            color: var(--text-muted);
            font-weight: 500;
            transition: color 0.2s ease;
            position: relative;
          }
          .nav-links a:hover:not(.btn) {
            color: var(--text-main);
          }
          .nav-links a:hover:not(.btn)::after {
            content: '';
            position: absolute;
            width: 100%;
            height: 2px;
            bottom: -6px;
            left: 0;
            background-color: var(--cc-red);
            border-radius: 2px;
            animation: slideIn 0.2s ease forwards;
          }
          @keyframes slideIn {
            from { transform: scaleX(0); transform-origin: left; }
            to { transform: scaleX(1); transform-origin: left; }
          }
        `}</style>
      </div>
    </nav>
  );
};

export default Topbar;
