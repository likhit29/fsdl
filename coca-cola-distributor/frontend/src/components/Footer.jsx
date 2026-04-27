import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer style={{
      marginTop: '5rem',
      borderTop: '1px solid var(--border-zinc)',
      padding: '3rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: 'var(--surface-hover)',
    }}>
      <div className="font-label" style={{ fontWeight: '500', color: 'var(--text-light)' }}>
        © 2024 Coca-Cola Distribution. All rights reserved.
      </div>
      <div style={{ display: 'flex', gap: '2rem' }}>
        {['Privacy Policy', 'Terms of Service', 'Contact Support', 'Global Reach'].map((item) => (
          <Link 
            key={item} 
            to="#" 
            className="font-label"
            style={{ 
              fontWeight: '700', 
              transition: 'color 0.2s',
              textDecoration: 'none'
            }}
            onMouseEnter={(e) => e.target.style.color = 'var(--cc-red)'}
            onMouseLeave={(e) => e.target.style.color = 'var(--text-light)'}
          >
            {item}
          </Link>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
