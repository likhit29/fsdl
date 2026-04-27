
import { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Topbar from './components/Topbar'
import Footer from './components/Footer'
import Home from './pages/Public/Home'
import Catalog from './pages/Public/Catalog'
import RetailerLogin from './pages/Retailer/Login'
import RetailerRegister from './pages/Retailer/Register'
import RetailerDashboard from './pages/Retailer/Dashboard'
import RetailerOrders from './pages/Retailer/Orders'
import AdminLogin from './pages/Admin/Login'
import AdminDashboard from './pages/Admin/Dashboard'
import Sidebar from './components/Sidebar'
import { useLocation } from 'react-router-dom'

const LayoutRenderer = ({ children, user, setUser }) => {
  const location = useLocation();
  const isAuthRoute = location.pathname.includes('/dashboard') || location.pathname.includes('/orders');

  return (
    <div className={isAuthRoute ? "auth-layout" : "app-layout"} style={{ display: 'flex', flexDirection: isAuthRoute ? 'row' : 'column', minHeight: '100vh' }}>
      {isAuthRoute ? <Sidebar user={user} setUser={setUser} /> : <Topbar user={user} setUser={setUser} />}
      
      <main className="main-content" style={{ flex: 1, marginLeft: isAuthRoute ? '260px' : '0' }}>
        {children}
      </main>
      
      {!isAuthRoute && <Footer />}
    </div>
  );
};

function App() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userInfo = localStorage.getItem('userInfo');
    if (userInfo) {
      setUser(JSON.parse(userInfo));
    }
  }, []);

  const handleSetUser = (userData) => {
    if (userData) {
      localStorage.setItem('userInfo', JSON.stringify(userData));
    } else {
      localStorage.removeItem('userInfo');
    }
    setUser(userData);
  };

  return (
    <Router>
      <LayoutRenderer user={user} setUser={handleSetUser}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />

          {/* Retailer Routes */}
          <Route path="/retailer/login" element={<RetailerLogin setUser={handleSetUser} />} />
          <Route path="/retailer/register" element={<RetailerRegister />} />
          <Route path="/retailer/dashboard" element={
            user && user.role === 'retailer' ? <RetailerDashboard user={user} /> : <Navigate to="/retailer/login" />
          } />
          <Route path="/retailer/orders" element={
            user && user.role === 'retailer' ? <RetailerOrders user={user} /> : <Navigate to="/retailer/login" />
          } />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin setUser={handleSetUser} />} />
          <Route path="/admin/dashboard" element={
            user && user.role === 'admin' ? <AdminDashboard user={user} /> : <Navigate to="/admin/login" />
          } />
          
        </Routes>
      </LayoutRenderer>
    </Router>
  )
}

export default App
