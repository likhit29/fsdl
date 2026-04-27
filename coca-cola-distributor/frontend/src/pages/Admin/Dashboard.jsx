import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, ChevronDown, ChevronUp, Users, Activity, DollarSign, Package, Download, UserPlus } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AdminDashboard = ({ user }) => {
  const [orders, setOrders] = useState([]);
  const [retailers, setRetailers] = useState([]);
  const [expandedOrder, setExpandedOrder] = useState(null);

  useEffect(() => {
    fetch('http://localhost:5000/api/orders', {
      headers: { Authorization: `Bearer ${user.token}` }
    })
      .then(res => res.json())
      .then(data => setOrders(data));

    fetch('http://localhost:5000/api/retailers', {
      headers: { Authorization: `Bearer ${user.token}` }
    })
      .then(res => res.json())
      .then(data => setRetailers(data));
  }, [user.token]);

  // Aggregate Data for Chart
  const revenueData = orders.reduce((acc, order) => {
    // We assume backend has createdAt but let's safely format
    const date = new Date(order.createdAt || Date.now()).toLocaleDateString();
    const existing = acc.find(item => item.date === date);
    if (existing) {
      existing.revenue += order.total;
    } else {
      acc.push({ date, revenue: order.total });
    }
    return acc;
  }, []).reverse(); // Reverse if orders are oldest first, etc. Adjust as needed.

  const updateOrderStatus = (orderId, status) => {
    fetch(`http://localhost:5000/api/orders/${orderId}/status`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`
      },
      body: JSON.stringify({ status })
    }).then(() => {
      setOrders(orders.map(o => o._id === orderId ? { ...o, status } : o));
    });
  };

  const updateRetailerStatus = (retailerId, status) => {
    fetch(`http://localhost:5000/api/retailers/${retailerId}/approve`, {
      method: 'PUT',
      headers: { 
        'Content-Type': 'application/json',
        Authorization: `Bearer ${user.token}`
      },
      body: JSON.stringify({ status })
    }).then(() => {
      setRetailers(retailers.map(r => r._id === retailerId ? { ...r, status } : r));
    });
  };

  // KPI Calculations
  const activeRetailers = retailers.filter(r => r.status === 'Approved').length;
  const pendingOrdersCount = orders.filter(o => o.status === 'Pending').length;
  const totalRevenue = orders.filter(o => o.status === 'Completed').reduce((sum, o) => sum + o.total, 0);

  const kpiCards = [
    { title: 'Total Active Retailers', value: activeRetailers, icon: <Users size={24} color="var(--cc-red)" />, delay: 0.1 },
    { title: 'Total Revenue', value: `₹${totalRevenue.toFixed(0)}`, icon: <DollarSign size={24} color="var(--cc-red)" />, delay: 0.2 },
    { title: 'Orders Pending Dispatch', value: pendingOrdersCount, icon: <Package size={24} color="var(--cc-red)" />, delay: 0.3 },
    { title: 'System Health', value: '99.98%', icon: <Activity size={24} color="#166534" />, delay: 0.4 }
  ];

  return (
    <div className="container" style={{ padding: '3rem 4rem', maxWidth: '1400px' }}>
      
      {/* Stitch Contextual Operations Header */}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <span className="font-label" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--cc-red)' }}>Executive Overview</span>
          <h1 style={{ margin: 0, lineHeight: 1 }}>Platform Dashboard</h1>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
            <Download size={18} /> Export Report
          </button>
          <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 'bold' }}>
            <UserPlus size={18} /> Invite Retailer
          </button>
        </motion.div>
      </header>

      {/* Stitch KPI Overview Layer */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
        {kpiCards.map((kpi, idx) => (
          <motion.div 
            key={idx}
            className="glass-panel" 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: kpi.delay }}
            style={{ padding: '1.5rem', display: 'flex', alignItems: 'flex-start', gap: '1rem' }}
          >
            <div style={{ padding: '1rem', backgroundColor: 'var(--surface-container)', borderRadius: '12px' }}>
              {kpi.icon}
            </div>
            <div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600', marginBottom: '0.2rem' }}>{kpi.title}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: '800', fontFamily: 'Manrope, sans-serif', color: 'var(--text-main)', lineHeight: '1.1' }}>{kpi.value}</div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Analytics Bento Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2.5rem', marginBottom: '2.5rem' }}>
        
        {/* Main Chart */}
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} style={{ padding: '2.5rem', gridColumn: '1 / span 2' }}>
          <h3 style={{ marginBottom: '2rem', color: 'var(--text-main)', borderBottom: '1px solid var(--border-ghost)', paddingBottom: '1rem' }}>Volume Thru-put</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="date" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" tickFormatter={(value) => `₹${value}`} />
                <Tooltip 
                  formatter={(value) => [`₹${value.toFixed(2)}`, 'Revenue']}
                  contentStyle={{ borderRadius: '8px', border: '1px solid var(--border-zinc)', boxShadow: 'var(--shadow-lg)' }} 
                />
                <Line type="monotone" dataKey="revenue" stroke="var(--cc-red)" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Demand Velocity Grid - High Energy Red */}
        <motion.div 
          className="glass-panel" 
          initial={{ opacity: 0, y: 20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ delay: 0.1 }}
          style={{ 
            backgroundColor: 'var(--cc-red)', 
            color: 'white', 
            padding: '2.5rem', 
            display: 'flex', 
            flexDirection: 'column', 
            justifyContent: 'space-between',
            boxShadow: 'var(--shadow-glow)'
          }}
        >
          <div>
            <h3 style={{ marginBottom: '2rem', color: 'white' }}>Demand Velocity</h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', display: 'flex' }}>
                    <Package size={20} />
                  </div>
                  <span style={{ fontWeight: 'bold' }}>Coke Classic 500ml</span>
                </div>
                <span style={{ fontWeight: '900', fontSize: '1.2rem' }}>42%</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', display: 'flex' }}>
                    <Package size={20} />
                  </div>
                  <span style={{ fontWeight: 'bold' }}>Zero Sugar Range</span>
                </div>
                <span style={{ fontWeight: '900', fontSize: '1.2rem' }}>28%</span>
              </li>
              <li style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ padding: '0.5rem', backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '8px', display: 'flex' }}>
                    <Package size={20} />
                  </div>
                  <span style={{ fontWeight: 'bold' }}>SmartWater Still</span>
                </div>
                <span style={{ fontWeight: '900', fontSize: '1.2rem' }}>15%</span>
              </li>
            </ul>
          </div>
          <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
            <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.9)', fontStyle: 'italic', margin: 0 }}>
              "High-velocity ordering detected in metropolitan sectors. Suggest increasing stock by 10%."
            </p>
          </div>
        </motion.div>
      </div>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2.5rem' }}>
        {/* Orders Section */}
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-ghost)', backgroundColor: 'var(--surface)', borderRadius: '12px 12px 0 0' }}>
            <h3 style={{ margin: 0 }}>Recent Orders</h3>
          </div>
          <div style={{ padding: '1rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-ghost)' }}>
                  <th className="font-label" style={{ padding: '1.2rem 0.5rem' }}>ID</th>
                  <th className="font-label" style={{ padding: '1.2rem 0.5rem' }}>Retailer</th>
                  <th className="font-label" style={{ padding: '1.2rem 0.5rem' }}>Total</th>
                  <th className="font-label" style={{ padding: '1.2rem 0.5rem' }}>Status</th>
                  <th className="font-label" style={{ padding: '1.2rem 0.5rem' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {orders.map(order => (
                  <React.Fragment key={order._id}>
                    <tr style={{ 
                      borderBottom: '1px solid var(--border-ghost)', 
                      transition: 'background-color 0.2s ease', 
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-container-high)'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                    >
                      <td style={{ padding: '1rem 0.5rem', fontWeight: '500', color: 'var(--text-light)' }}>...{order._id.substring(order._id.length-4)}</td>
                      <td style={{ padding: '1rem 0.5rem', fontWeight: '600' }}>{order.retailerName || 'Retailer Phase1'}</td>
                      <td style={{ padding: '1rem 0.5rem' }}>₹{order.total.toFixed(2)}</td>
                      <td style={{ padding: '1rem 0.5rem' }}>
                         <span style={{ 
                           padding: '0.2rem 0.6rem', 
                           borderRadius: '2rem', 
                           fontSize: '0.8rem', 
                           fontWeight: 'bold',
                           backgroundColor: order.status === 'Completed' ? '#dcfce7' : '#fef3c7',
                           color: order.status === 'Completed' ? '#166534' : '#ca8a04' 
                         }}>
                           {order.status}
                         </span>
                      </td>
                      <td style={{ padding: '1rem 0.5rem', display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <select 
                          value={order.status} 
                          onChange={(e) => updateOrderStatus(order._id, e.target.value)}
                          className="input-field"
                          style={{ padding: '0.3rem', fontSize: '0.8rem', width: '100px' }}
                        >
                          <option value="Pending">Pending</option>
                          <option value="Dispatched">Dispatched</option>
                          <option value="Completed">Completed</option>
                        </select>
                        <button 
                          className="btn btn-outline" 
                          style={{ padding: '0.3rem', borderColor: 'var(--border-ghost)', background: 'var(--surface)' }}
                          onClick={() => setExpandedOrder(expandedOrder === order._id ? null : order._id)}
                        >
                          {expandedOrder === order._id ? <ChevronUp size={18}/> : <ChevronDown size={18}/>}
                        </button>
                      </td>
                    </tr>
                    {expandedOrder === order._id && (
                      <tr style={{ backgroundColor: 'var(--surface-container)' }}>
                        <td colSpan="5" style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-ghost)' }}>
                          <h4 style={{ marginBottom: '0.8rem', color: 'var(--text-main)', fontSize: '0.9rem' }}>Payload Details</h4>
                          {order.items && order.items.length > 0 ? (
                            <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                              {order.items.map((item, idx) => (
                                <li key={idx} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.6rem 0', borderBottom: '1px dashed var(--border-ghost)', fontSize: '0.85rem' }}>
                                  <span><span style={{ fontWeight: '700', color: 'var(--text-main)' }}>{item.quantity}x</span> {item.name}</span>
                                  <span style={{ color: 'var(--text-muted)' }}>₹{(item.price * item.quantity).toFixed(2)}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No item details available for legacy order.</p>
                          )}
                        </td>
                      </tr>
                    )}
                  </React.Fragment>
                ))}
                {orders.length === 0 && (
                  <tr><td colSpan="5" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No orders pending.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Retailers Section */}
        <motion.div className="glass-panel" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-ghost)', backgroundColor: 'var(--surface)', borderRadius: '12px 12px 0 0' }}>
            <h3 style={{ margin: 0 }}>Retailer Approvals</h3>
          </div>
          <div style={{ padding: '1rem' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--border-ghost)' }}>
                  <th className="font-label" style={{ padding: '1.2rem 0.5rem' }}>Name</th>
                  <th className="font-label" style={{ padding: '1.2rem 0.5rem' }}>Email</th>
                  <th className="font-label" style={{ padding: '1.2rem 0.5rem' }}>Status</th>
                  <th className="font-label" style={{ padding: '1.2rem 0.5rem' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {retailers.map(ret => (
                  <tr key={ret._id} style={{ 
                    borderBottom: '1px solid var(--border-ghost)',
                    transition: 'background-color 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--surface-container-high)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <td style={{ padding: '1rem 0.5rem', fontWeight: '600' }}>{ret.name}</td>
                    <td style={{ padding: '1rem 0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>{ret.email}</td>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      <span style={{ 
                         padding: '0.2rem 0.6rem', 
                         borderRadius: '2rem', 
                         fontSize: '0.8rem', 
                         fontWeight: 'bold',
                         backgroundColor: ret.status === 'Approved' ? '#dcfce7' : '#fee2e2',
                         color: ret.status === 'Approved' ? '#166534' : '#b91c1c' 
                       }}>
                         {ret.status}
                       </span>
                    </td>
                    <td style={{ padding: '1rem 0.5rem' }}>
                      {ret.status === 'Pending' ? (
                        <button onClick={() => updateRetailerStatus(ret._id, 'Approved')} className="btn btn-primary" style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}>Approve</button>
                      ) : (
                        <button onClick={() => updateRetailerStatus(ret._id, 'Pending')} className="btn btn-outline" style={{ padding: '0.3rem 0.8rem', fontSize: '0.8rem' }}>Revoke</button>
                      )}
                    </td>
                  </tr>
                ))}
                {retailers.length === 0 && (
                  <tr><td colSpan="4" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)' }}>No retailers found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
