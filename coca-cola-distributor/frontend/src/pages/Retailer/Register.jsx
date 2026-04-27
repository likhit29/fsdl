import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, Store, Lock, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const RetailerRegister = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    
    try {
      const res = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      
      setMessage(data.message);
      setTimeout(() => navigate('/retailer/login'), 3000);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', width: '100vw', margin: 0, padding: 0, overflow: 'hidden' }}>
      
      {/* Left Side: Editorial Content (60%) */}
      <section style={{ flex: '0 0 60%', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--cc-red)' }} className="hide-on-mobile">
        <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
          <img 
            src="https://images.unsplash.com/photo-1601598851547-4302969d0614?ixlib=rb-1.2.1&auto=format&fit=crop&w=1200&q=80" 
            alt="Retail Store" 
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.3, mixBlendMode: 'overlay' }} 
          />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top right, var(--cc-red), rgba(220,38,38,0.6), transparent)' }}></div>
        </div>

        <div style={{ position: 'relative', zIndex: 10, maxWidth: '650px', padding: '0 4rem' }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '4rem', fontWeight: 800, color: 'white', lineHeight: 1.1, marginBottom: '2rem' }}
          >
            Become a partner. <br />Join the network.
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1.2rem', fontWeight: 500, lineHeight: 1.6, marginBottom: '3rem' }}
          >
            Apply for access to the global logistics platform. Streamline your procurement and gain real-time inventory insights.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', backgroundColor: 'rgba(255,255,255,0.05)', backdropFilter: 'blur(12px)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.2)' }}
          >
            <CheckCircle size={32} color="white" />
            <div>
              <p className="font-headline" style={{ color: 'white', fontWeight: 800, fontSize: '0.9rem', textTransform: 'uppercase', marginBottom: 0 }}>Verified Application</p>
              <p className="font-label" style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.65rem' }}>Secure Onboarding Process</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Right Side: Registration Form (40%) */}
      <section style={{ flex: 1, backgroundColor: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '4rem', overflowY: 'auto' }}>
        <div style={{ width: '100%', maxWidth: '380px', margin: '0 auto' }}>
          
          <div style={{ marginBottom: '3rem' }}>
            <span className="font-headline" style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--cc-red)', letterSpacing: '-0.05em' }}>
              Coca-Cola<span style={{ color: 'var(--text-main)' }}>Global</span>
            </span>
          </div>

          <div style={{ marginBottom: '2rem' }}>
            <h2 className="font-headline" style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem', letterSpacing: '-0.02em' }}>Partner Application</h2>
            <p style={{ color: 'var(--text-muted)', fontWeight: 500, fontSize: '0.9rem' }}>Register your retail store to purchase wholesale stock directly from the source.</p>
          </div>

          {message && <div style={{ backgroundColor: '#dcfce7', border: '1px solid #bbf7d0', color: '#166534', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.85rem', fontWeight: 'bold' }}>{message}</div>}
          {error && <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.85rem', fontWeight: 'bold' }}>{error}</div>}

          <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="font-label" style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>STORE / BUSINESS NAME</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. ABC Supermarket"
                  required
                  style={{ width: '100%', padding: '1.25rem 1rem', paddingRight: '3rem', backgroundColor: 'var(--surface-hover)', border: '1px solid var(--border-zinc)', borderRadius: '8px', fontSize: '0.9rem', color: 'var(--text-main)', outline: 'none' }}
                />
                <Store size={18} color="var(--text-muted)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="font-label" style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>INSTITUTIONAL EMAIL</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@organization.com"
                  required
                  style={{ width: '100%', padding: '1.25rem 1rem', paddingRight: '3rem', backgroundColor: 'var(--surface-hover)', border: '1px solid var(--border-zinc)', borderRadius: '8px', fontSize: '0.9rem', color: 'var(--text-main)', outline: 'none' }}
                />
                <Mail size={18} color="var(--text-muted)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <label className="font-label" style={{ fontSize: '0.65rem', fontWeight: 'bold' }}>SECURE PASSWORD</label>
              <div style={{ position: 'relative' }}>
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  style={{ width: '100%', padding: '1.25rem 1rem', paddingRight: '3rem', backgroundColor: 'var(--surface-hover)', border: '1px solid var(--border-zinc)', borderRadius: '8px', fontSize: '0.9rem', color: 'var(--text-main)', outline: 'none' }}
                />
                <Lock size={18} color="var(--text-muted)" style={{ position: 'absolute', right: '1rem', top: '50%', transform: 'translateY(-50%)' }} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary font-headline" style={{ width: '100%', padding: '1.25rem', marginTop: '1rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Submit Application
            </button>
          </form>

          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border-zinc)', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 'bold' }}>
              Already registered? <Link to="/retailer/login" style={{ color: 'var(--cc-red)', marginLeft: '0.5rem', textDecoration: 'none' }}>Authorize Access</Link>
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default RetailerRegister;
