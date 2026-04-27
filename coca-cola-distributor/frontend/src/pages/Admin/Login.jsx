import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { ShieldAlert, Badge, Key, ChevronRight, Lock, ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';

const AdminLogin = ({ setUser }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.message || 'Invalid credentials');
      }

      if (data.role !== 'admin') {
        setError('Unauthorized access. Admin credentials required.');
        return;
      }
      localStorage.setItem('userInfo', JSON.stringify(data));
      setUser(data);
      navigate('/admin/dashboard');
    } catch (err) {
      setError(err.message || 'Invalid email or password');
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundColor: '#ffffff', backgroundImage: 'radial-gradient(var(--cc-red) 0.8px, transparent 0.8px)', backgroundSize: '30px 30px', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background Overlay to soften the dots */}
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(255,255,255,0.7)', zIndex: 0 }}></div>
      <div style={{ position: 'absolute', top: '-10%', right: '-10%', width: '600px', height: '600px', borderRadius: '50%', background: 'rgba(244,0,9,0.05)', filter: 'blur(100px)', zIndex: 0 }}></div>

      {/* Top Navbar */}
      <nav style={{ position: 'relative', zIndex: 10, padding: '2rem 4rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span className="font-headline" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--cc-red)', letterSpacing: '-0.02em' }}>
          Coca-Cola<span style={{ color: 'var(--text-main)' }}>Global</span>
        </span>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <Link to="/retailer/login" className="font-headline" style={{ color: 'var(--text-muted)', fontWeight: 600, textDecoration: 'none', fontSize: '0.9rem' }}>Retailer Login</Link>
          <span className="font-headline" style={{ color: 'var(--cc-red)', fontWeight: 800, borderBottom: '2px solid var(--cc-red)', fontSize: '0.9rem' }}>Admin Access</span>
        </div>
      </nav>

      {/* Main Content */}
      <main style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem', zIndex: 10 }}>
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }}
          style={{ width: '100%', maxWidth: '440px' }}
        >
          
          {/* Header */}
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div style={{ display: 'inline-flex', padding: '1.5rem', background: 'linear-gradient(135deg, var(--cc-red) 0%, #a30006 100%)', borderRadius: '1.25rem', marginBottom: '1.5rem', boxShadow: '0 10px 25px rgba(244,0,9,0.2)' }}>
              <ShieldAlert color="white" size={40} />
            </div>
            <h1 className="font-headline" style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '-0.02em', marginBottom: '0.25rem' }}>Admin Console</h1>
            <p className="font-label" style={{ color: 'var(--cc-red)', fontWeight: 'bold', fontSize: '0.75rem', letterSpacing: '0.1em' }}>DISTRIBUTOR MASTER AUTHORITY</p>
          </div>

          {/* Form Card */}
          <div style={{ backgroundColor: 'white', borderRadius: '1rem', padding: '3rem', boxShadow: '0 32px 64px -12px rgba(244,0,9,0.12)', border: '1px solid rgba(228,228,231,0.5)' }}>
            {error && <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', fontSize: '0.85rem', fontWeight: 'bold', textAlign: 'center' }}>{error}</div>}

            <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <label className="font-label" style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-main)' }}>COMMAND ID / EMAIL</label>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="email" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter credentials"
                    required
                    style={{ width: '100%', padding: '1.25rem 1rem', paddingLeft: '3.5rem', backgroundColor: 'var(--surface-hover)', border: '2px solid transparent', borderRadius: '8px', fontSize: '0.95rem', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--cc-red)'}
                    onBlur={(e) => e.target.style.borderColor = 'transparent'}
                  />
                  <div style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', display: 'flex' }}>
                    <Key size={18} color="var(--cc-red)" />
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label className="font-label" style={{ fontSize: '0.7rem', fontWeight: 800, color: 'var(--text-main)' }}>SECURITY PROTOCOL</label>
                  <a href="#" style={{ color: 'var(--cc-red)', fontSize: '0.75rem', fontWeight: 'bold', textDecoration: 'none' }}>Override?</a>
                </div>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••••••"
                    required
                    style={{ width: '100%', padding: '1.25rem 1rem', paddingLeft: '3.5rem', backgroundColor: 'var(--surface-hover)', border: '2px solid transparent', borderRadius: '8px', fontSize: '0.95rem', color: 'var(--text-main)', outline: 'none', transition: 'border-color 0.2s' }}
                    onFocus={(e) => e.target.style.borderColor = 'var(--cc-red)'}
                    onBlur={(e) => e.target.style.borderColor = 'transparent'}
                  />
                  <div style={{ position: 'absolute', left: '1.25rem', top: '50%', transform: 'translateY(-50%)', display: 'flex' }}>
                    <Lock size={18} color="var(--cc-red)" />
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginTop: '0.5rem' }}>
                <input type="checkbox" id="trust" style={{ width: '20px', height: '20px', accentColor: 'var(--cc-red)' }} />
                <label htmlFor="trust" style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>Trust this secure workstation</label>
              </div>

              <button type="submit" className="font-headline" style={{ background: 'linear-gradient(135deg, var(--cc-red) 0%, #a30006 100%)', color: 'white', border: 'none', padding: '1.25rem', borderRadius: '8px', fontWeight: 800, fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '1rem', cursor: 'pointer', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem', boxShadow: '0 10px 20px rgba(244,0,9,0.2)', transition: 'transform 0.1s' }} onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'} onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                Authorize Access <ChevronRight size={20} />
              </button>
            </form>

            <div style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-zinc)', display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
              <ShieldAlert size={20} color="var(--cc-red)" style={{ flexShrink: 0 }} />
              <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.6, margin: 0 }}>
                Secure session authorization required. All administrative actions are recorded within the legacy audit logs.
              </p>
            </div>
          </div>

          <div style={{ textAlign: 'center', marginTop: '2.5rem' }}>
            <Link to="/retailer/login" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.2s' }} onMouseEnter={(e) => e.currentTarget.style.color = 'var(--cc-red)'} onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}>
              <ArrowLeft size={16} />
              <span className="font-headline" style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.1em' }}>Retailer Portal</span>
            </Link>
          </div>

        </motion.div>
      </main>

    </div>
  );
};

export default AdminLogin;
