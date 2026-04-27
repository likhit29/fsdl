import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div style={{ backgroundColor: 'var(--surface)' }}>
      {/* Hero Section: Precision Velocity */}
      <section style={{ position: 'relative', minHeight: '900px', display: 'flex', alignItems: 'center', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 10, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '3rem', alignItems: 'center' }}>
          
          <div style={{ maxWidth: '650px' }}>
            <span className="font-label" style={{ color: 'var(--cc-red)', marginBottom: '1.5rem', display: 'block' }}>
              Official B2B Distributor Portal
            </span>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
              style={{ fontSize: '4.5rem', fontWeight: 800, lineHeight: 1.05, marginBottom: '2rem' }}
            >
              Coca-Cola Wholesale <span style={{ color: 'var(--cc-red)', fontStyle: 'italic' }}>Excellence.</span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
              style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '500px' }}
            >
              Empowering verified Coca-Cola distributors with real-time inventory intelligence, automated supply chains, and clinical delivery precision.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
              style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}
            >
              <Link to="/retailer/login" style={{ textDecoration: 'none' }}>
                <button className="btn btn-primary" style={{ padding: '1.25rem 2rem', fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                  Access Distributor Hub <ArrowRight size={20} />
                </button>
              </Link>
              <Link to="/catalog" style={{ textDecoration: 'none' }}>
                <button className="btn btn-outline" style={{ padding: '1.25rem 2rem', fontSize: '1.1rem' }}>
                  View Network Map
                </button>
              </Link>
            </motion.div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }}
            style={{ position: 'relative' }}
          >
            <div style={{ position: 'absolute', inset: '-1rem', backgroundColor: 'rgba(220, 38, 38, 0.05)', borderRadius: '2rem', transform: 'rotate(-2deg)', transition: 'transform 0.7s' }}></div>
            <div style={{ position: 'relative', borderRadius: '1rem', overflow: 'hidden', aspectRatio: '4/5', boxShadow: 'var(--shadow-lg)' }}>
              <img 
                src="https://images.unsplash.com/photo-1554866585-cd94860890b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80" 
                alt="Coca-Cola Refreshment" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
              />
              <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(220, 38, 38, 0.1)', mixBlendMode: 'overlay' }}></div>
            </div>
            
            {/* Floating KPI Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
              style={{ 
                position: 'absolute', bottom: '-2rem', left: '-2rem', 
                backgroundColor: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(16px)', 
                padding: '2rem', borderRadius: '0.75rem', 
                boxShadow: '0 20px 40px rgba(28, 27, 27, 0.04)', 
                border: '1px solid rgba(228, 228, 231, 0.5)', maxWidth: '280px' 
              }}
            >
              <div className="font-label" style={{ marginBottom: '0.5rem' }}>Fleet Reliability</div>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--cc-red)', fontStyle: 'italic', lineHeight: 1, marginBottom: '0.5rem' }}>99.8%</div>
              <div style={{ fontSize: '0.875rem', fontWeight: 500, color: 'var(--text-main)' }}>Uptime recorded across global fulfillment nodes.</div>
            </motion.div>
          </motion.div>
        </div>

        {/* Background Decorative Text */}
        <div style={{ position: 'absolute', top: '50%', right: '-10%', transform: 'translateY(-50%)', opacity: 0.03, pointerEvents: 'none', userSelect: 'none' }}>
          <div style={{ fontFamily: 'Manrope', fontWeight: 900, fontSize: '25rem', lineHeight: 1 }}>COKE</div>
        </div>
      </section>

      {/* Feature Bento Grid */}
      <section style={{ backgroundColor: 'var(--surface-hover)', padding: '6rem 0' }}>
        <div className="container">
          <div style={{ marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>The Coca-Cola Ecosystem</h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: '600px', fontSize: '1.1rem' }}>
              From vast production facilities directly into the hands of your local consumers. Every bottle tracked and verified.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(1, 1fr)', gap: '1.5rem' }}>
            {/* Wide Feature */}
            <div style={{ backgroundColor: '#18181b', borderRadius: '0.75rem', padding: '3rem', display: 'flex', alignItems: 'center', gap: '3rem', color: 'white', overflow: 'hidden' }}>
              <div style={{ flex: 1 }}>
                <h3 style={{ fontSize: '2rem', marginBottom: '1rem', color: 'white' }}>Global Reach, Local Impact</h3>
                <p style={{ color: '#a1a1aa', marginBottom: '2rem' }}>
                  Our network connects local micro-distributors with global infrastructure, ensuring the Coca-Cola promise reaches every corner of the planet.
                </p>
                <div style={{ display: 'flex', gap: '3rem' }}>
                  <div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--cc-red)' }}>200+</div>
                    <div className="font-label" style={{ fontSize: '0.65rem' }}>Countries</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--cc-red)' }}>30M+</div>
                    <div className="font-label" style={{ fontSize: '0.65rem' }}>Retail Points</div>
                  </div>
                </div>
              </div>
              <div style={{ flex: 1, backgroundColor: '#27272a', borderRadius: '0.5rem', overflow: 'hidden', height: '100%', minHeight: '300px', backgroundImage: 'url(https://images.unsplash.com/photo-1622483767028-3f66f32aef97?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', opacity: 0.8 }}>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
