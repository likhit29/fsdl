import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Truck, CheckCircle, Clock, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';

const RetailerOrders = ({ user }) => {
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    fetch('http://localhost:5000/api/orders', {
      headers: { Authorization: `Bearer ${user.token}` }
    })
      .then(res => res.json())
      .then(data => setOrders(data));
  }, [user.token]);

  const getStatusIcon = (status) => {
    if (status === 'Completed') return <CheckCircle color="#166534" size={20} />;
    if (status === 'Dispatched') return <Truck color="#ca8a04" size={20} />;
    return <Clock color="#4b5563" size={20} />;
  };

  const getStatusColor = (status) => {
    if (status === 'Completed') return { bg: '#dcfce7', color: '#166534' };
    if (status === 'Dispatched') return { bg: '#fef3c7', color: '#ca8a04' };
    return { bg: '#f3f4f6', color: '#4b5563' };
  };

  const downloadInvoice = (order) => {
    const doc = new jsPDF();

    // Header
    doc.setFontSize(20);
    doc.setTextColor(244, 0, 9);
    doc.text("Coca-Cola Distributor", 14, 22);
    
    doc.setFontSize(12);
    doc.setTextColor(50, 50, 50);
    doc.text(`Official Wholesale Invoice`, 14, 30);
    doc.text(`Order ID: ...${order._id.substring(order._id.length-6)}`, 14, 38);
    doc.text(`Date: ${new Date(order.createdAt || order.date).toLocaleDateString()}`, 14, 46);
    doc.text(`Status: ${order.status}`, 14, 54);

    // Table Data
    const tableColumn = ["Item Description", "Qty", "Unit Price", "Total"];
    const tableRows = [];

    if (order.items && order.items.length > 0) {
      order.items.forEach(item => {
        const itemTotal = (item.price * item.quantity).toFixed(2);
        const rowData = [item.name, item.quantity, `Rs ${item.price.toFixed(2)}`, `Rs ${itemTotal}`];
        tableRows.push(rowData);
      });
    } else {
      tableRows.push(["Legacy Order - No Detail", "-", "-", `Rs ${order.total.toFixed(2)}`]);
    }

    doc.autoTable({
      startY: 65,
      head: [tableColumn],
      body: tableRows,
      theme: 'striped',
      headStyles: { fillColor: [244, 0, 9] },
      styles: { fontSize: 10 }
    });

    // Total Footer
    const finalY = doc.lastAutoTable.finalY || 65;
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text(`Grand Total: Rs ${order.total.toFixed(2)}`, 14, finalY + 15);

    // Output
    doc.save(`Invoice_${order._id.substring(0, 6)}.pdf`);
  };

  return (
    <div className="container animate-fade-in" style={{ padding: '3rem 1.5rem', maxWidth: '800px' }}>
      <h2 style={{ marginBottom: '2rem' }}>My Order History</h2>
      
      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <motion.div 
          style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
          initial="hidden" animate="visible"
          variants={{ hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } }}  
        >
          {orders.map(order => {
            const statusStyle = getStatusColor(order.status);
            return (
              <motion.div 
                key={order._id} 
                className="glass-panel" 
                variants={{ hidden: { opacity: 0, y: 15 }, visible: { opacity: 1, y: 0 } }}
                style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem' }}
              >
                <div>
                  <div style={{ fontSize: '0.9rem', color: '#666', marginBottom: '0.2rem' }}>Order ...{order._id.substring(order._id.length-4)}</div>
                  <div style={{ fontWeight: 'bold', fontSize: '1.2rem', marginBottom: '0.5rem' }}>₹{order.total.toFixed(2)}</div>
                  <div style={{ fontSize: '0.85rem', color: '#4b5563' }}>Placed on {new Date(order.createdAt || order.date).toLocaleDateString()}</div>
                </div>
                
                <div style={{ textAlign: 'right' }}>
                    <div style={{ 
                      display: 'inline-flex', 
                      alignItems: 'center', 
                      gap: '0.6rem',
                      backgroundColor: statusStyle.bg, 
                      color: statusStyle.color,
                      padding: '0.5rem 1.2rem',
                      borderRadius: '2rem',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                      boxShadow: 'var(--shadow-sm)'
                    }}>
                      {getStatusIcon(order.status)} {order.status}
                    </div>
                    {order.status === 'Completed' && (
                      <button 
                        onClick={() => downloadInvoice(order)}
                        className="btn" 
                        style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', backgroundColor: 'var(--text-main)', color: 'white', marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem', border: 'none', borderRadius: '8px' }}
                      >
                        <Download size={14}/> Invoice
                      </button>
                    )}
                  </div>
              </motion.div>
            );
          })}
        </motion.div>
      )}
    </div>
  );
};

export default RetailerOrders;
