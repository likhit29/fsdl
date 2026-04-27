import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './Catalog.css';

const Catalog = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch products from the mock backend
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching products", err);
        setLoading(false);
      });
  }, []);

  return (
    <div className="catalog-container container">
      <div className="catalog-header">
        <h1>Product Catalog</h1>
        <p>Explore our wide range of Coca-Cola products available for wholesale ordering.</p>
      </div>

      {loading ? (
        <div className="loading">Loading products...</div>
      ) : (
        <motion.div 
          className="product-grid"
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
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
              }}
              whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
            >
              <div className="product-image" style={{ height: '180px', padding: '1rem' }}>
                <img src={product.image} alt={product.name} style={{ width: 'auto', height: '100%', objectFit: 'contain' }} />
              </div>
              <div className="product-info">
                <span className="product-category">{product.category}</span>
                <h3>{product.name}</h3>
                <p className="product-desc">{product.description}</p>
                <div className="product-footer">
                   <div className="price">₹{product.price.toFixed(2)} <span>/ case</span></div>
                   <button className="btn btn-primary" disabled>Login to Order</button>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}
    </div>
  );
};

export default Catalog;
