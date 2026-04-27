import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Check, Package, Zap } from 'lucide-react';
import '../Public/Catalog.css';

const RetailerDashboard = ({ user }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});
  const [loading, setLoading] = useState(true);
  const [orderPlaced, setOrderPlaced] = useState(false);

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  const handleAddToCart = (product, quantity) => {
    if (quantity < 1) return;
    setCart(prev => ({
      ...prev,
      [product._id]: { product, quantity: (prev[product._id]?.quantity || 0) + quantity }
    }));
  };

  const handleRemove = (productId) => {
    setCart(prev => {
      const newCart = { ...prev };
      delete newCart[productId];
      return newCart;
    });
  };

  const submitOrder = () => {
    if (Object.keys(cart).length === 0) return;
    
    const items = Object.values(cart).map(item => ({
      productId: item.product._id,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));
    
    const total = Object.values(cart).reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

    fetch('http://localhost:5000/api/orders', {
      method: 'POST',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`
      },
      body: JSON.stringify({
        items,
        total
      })
    })
    .then(res => res.json())
    .then(() => {
      setOrderPlaced(true);
      setCart({});
      setTimeout(() => setOrderPlaced(false), 3000);
    });
  };

  const cartTotal = Object.values(cart).reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  return (
    <div className="container" style={{ padding: '3rem 4rem', maxWidth: '1400px' }}>
      
      {/* Stitch Contextual Operations Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <span className="font-label" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cc-red)' }}>Retailer Portal</span>
          <h1 style={{ margin: 0, lineHeight: 1 }}>Order Management</h1>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
            <Package size={18} /> View Inventory
          </button>
          <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
            <Zap size={18} /> Rapid Reorder
          </button>
        </motion.div>
      </header>

      <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
        {loading ? (
          <div>Loading products...</div>
        ) : (
          <motion.div 
            className="product-grid" 
            style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '2rem' }}
            initial="hidden"
            animate="visible"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
            }}
          >
            {products.map(product => (
              <motion.div 
                key={product._id} 
                className="product-card glass-panel"
                variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } }}
                whileHover={{ y: -6, boxShadow: 'var(--shadow-ambient)' }}
                style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', padding: '0.5rem' }}
              >
                <div className="product-image" style={{ height: '180px', padding: '1rem', borderBottom: '1px solid var(--border-ghost)' }}>
                  <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'contain', mixBlendMode: 'multiply' }} />
                </div>
                <div className="product-info" style={{ padding: '1.5rem 1rem' }}>
                  <h3 style={{ fontSize: '1.1rem' }}>{product.name}</h3>
                  <div className="price" style={{ marginBottom: '1rem', fontSize: '1rem' }}>₹{product.price.toFixed(2)}</div>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <input 
                      type="number" 
                      min="1" 
                      defaultValue="10" 
                      id={`qty-${product._id}`}
                      className="input-field" 
                      style={{ width: '80px', padding: '0.5rem' }} 
                    />
                    <button 
                      className="btn btn-outline" 
                      onClick={() => handleAddToCart(product, parseInt(document.getElementById(`qty-${product._id}`).value))}
                      style={{ padding: '0.5rem 1rem', flex: 1 }}
                    >
                      Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      <div style={{ width: '400px', position: 'sticky', top: '100px', padding: '2rem', borderRadius: '12px', background: 'var(--surface-lowest)', border: '1px solid var(--border-zinc)', boxShadow: '0 20px 40px rgba(28, 27, 27, 0.04)' }}>
        <h3 className="font-headline" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-zinc)', textTransform: 'uppercase', fontWeight: 800 }}>
          <ShoppingCart size={22} color="var(--cc-red)" /> Order Manifest
        </h3>
        
        {Object.keys(cart).length === 0 ? (
          <p style={{ color: 'var(--text-light)' }}>Your order cart is empty.</p>
        ) : (
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxHeight: '400px', overflowY: 'auto', marginBottom: '1rem' }}>
              {Object.values(cart).map(item => (
                <div key={item.product._id} style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-zinc)', paddingBottom: '1rem' }}>
                  <div>
                    <div className="font-headline" style={{ fontWeight: '800', fontSize: '1rem', color: 'var(--text-main)' }}>{item.product.name}</div>
                    <div className="font-label" style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>QTY: {item.quantity} x ₹{item.product.price.toFixed(2)}</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div className="font-headline" style={{ fontWeight: '800', color: 'var(--cc-red)' }}>₹{(item.quantity * item.product.price).toFixed(2)}</div>
                    <button 
                      onClick={() => handleRemove(item.product._id)} 
                      style={{ color: 'var(--cc-red)', fontSize: '0.85rem', marginTop: '0.4rem', background: 'transparent', border: 'none', cursor: 'pointer', fontWeight: '500' }}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ borderTop: '2px solid var(--border-zinc)', paddingTop: '1.5rem', marginTop: '1.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '1.25rem', fontWeight: '800' }}>
              <span className="font-headline" style={{ color: 'var(--text-main)', textTransform: 'uppercase' }}>Total:</span>
              <span className="font-headline" style={{ color: 'var(--cc-red)' }}>₹{cartTotal.toFixed(2)}</span>
            </div>
            
            <button className="btn btn-primary" onClick={submitOrder} style={{ width: '100%', marginTop: '2rem', padding: '1.25rem', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              Finalize Bulk Order
            </button>
          </div>
        )}

        {orderPlaced && (
          <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#dcfce7', color: '#166534', borderRadius: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Check size={18} /> Order Placed Successfully!
          </div>
        )}
      </div>
      </div>
    </div>
  );
};

export default RetailerDashboard;
