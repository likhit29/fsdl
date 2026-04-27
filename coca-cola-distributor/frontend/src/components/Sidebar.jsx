import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { LayoutDashboard, Receipt, Package, BarChart2, Settings, LogOut, Plus } from 'lucide-react';

const Sidebar = ({ user, setUser }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem('userInfo');
    setUser(null);
    navigate('/');
  };

  const navItems = [
    { name: 'Overview', path: user && user.role === 'admin' ? '/admin/dashboard' : '/retailer/dashboard', icon: <LayoutDashboard size={20} /> },
    { name: 'Order History', path: user && user.role === 'retailer' ? '/retailer/orders' : '#', icon: <Receipt size={20} /> },
    { name: 'Inventory', path: '#', icon: <Package size={20} /> },
    { name: 'Analytics', path: '#', icon: <BarChart2 size={20} /> },
    { name: 'Settings', path: '#', icon: <Settings size={20} /> },
  ];

  return (
    <aside style={{
      width: '260px',
      position: 'fixed',
      left: 0,
      top: 0,
      bottom: 0,
      backgroundColor: 'var(--surface-hover)',
      borderRight: '1px solid var(--border-zinc)',
      display: 'flex',
      flexDirection: 'column',
      padding: '2rem 1rem',
      zIndex: 50
    }}>
      {/* Brand Header */}
      <div style={{ marginBottom: '2.5rem', padding: '0 1rem' }}>
        <h1 style={{ color: 'var(--cc-red)', fontSize: '1.4rem', marginBottom: '0.2rem' }}>Coca-Cola Global</h1>
        <p className="font-label" style={{ fontSize: '0.65rem' }}>Logistics Hub</p>
      </div>

      {/* Navigation */}
      <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.name}
              to={item.path}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                padding: '0.8rem 1rem',
                borderRadius: '8px',
                textDecoration: 'none',
                fontWeight: '600',
                color: isActive ? 'var(--cc-red)' : 'var(--text-muted)',
                backgroundColor: isActive ? 'var(--cc-red-bg)' : 'transparent',
                transition: 'all 0.2s'
              }}
              onMouseEnter={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'var(--surface)';
              }}
              onMouseLeave={(e) => {
                if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
              }}
            >
              {item.icon}
              <span style={{ fontSize: '0.95rem' }}>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer Actions */}
      <div style={{ marginTop: 'auto', paddingTop: '1.5rem', borderTop: '1px solid var(--border-zinc)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <button 
          className="btn btn-primary" 
          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
        >
          <Plus size={18} /> New Order
        </button>
        
        {/* User Card */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '0.5rem 1rem' }}>
          <div style={{ 
            width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--border-zinc)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-main)', fontWeight: 'bold'
          }}>
            {user && user.name ? user.name[0].toUpperCase() : 'U'}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <p style={{ fontWeight: '800', fontSize: '0.85rem', color: 'var(--text-main)', whiteSpace: 'nowrap', textOverflow: 'ellipsis', overflow: 'hidden', margin: 0 }}>
              {user ? user.name : 'Unknown User'}
            </p>
            <p className="font-label" style={{ fontSize: '0.6rem', margin: 0 }}>
              {user && user.role === 'admin' ? 'Administrator' : 'Premium Partner'}
            </p>
          </div>
        </div>

        <button 
          onClick={handleLogout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            padding: '0.5rem 1rem',
            background: 'none',
            border: 'none',
            color: 'var(--text-muted)',
            fontWeight: '600',
            cursor: 'pointer',
            textAlign: 'left'
          }}
          onMouseEnter={(e) => e.currentTarget.style.color = 'var(--text-main)'}
          onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
        >
          <LogOut size={20} />
          <span style={{ fontSize: '0.95rem' }}>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
