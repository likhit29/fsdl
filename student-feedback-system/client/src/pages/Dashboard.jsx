import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FiMessageSquare, FiStar, FiClock, FiCheckCircle, FiPlus, FiLogOut, FiMenu, FiGrid } from 'react-icons/fi';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentFeedback, setRecentFeedback] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, feedbackRes] = await Promise.all([
          axios.get('/api/feedback/stats'),
          axios.get('/api/feedback')
        ]);
        setStats(statsRes.data);
        setRecentFeedback(feedbackRes.data);
      } catch (err) {
        toast.error('Error fetching dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
    toast.info('Logged out successfully');
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const res = await axios.put(`/api/feedback/${id}/status`, { status: newStatus });
      setRecentFeedback(recentFeedback.map(f => f._id === id ? res.data : f));
      toast.success(`Feedback marked as ${newStatus}`);
    } catch (err) {
      toast.error('Failed to update status');
    }
  };

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', color: 'var(--primary)' }}>
      <h3>Loading your insights...</h3>
    </div>
  );

  return (
    <div className="dashboard-layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div className="logo-container">
          <FiStar size={32} />
          <span className="logo-text">FeedbackPro</span>
        </div>
        
        <nav className="nav-links">
          <Link to="/dashboard" className="nav-link active">
            <FiGrid /> <span className="nav-text">Dashboard</span>
          </Link>
          {user.role === 'student' && (
            <Link to="/submit-feedback" className="nav-link">
              <FiPlus /> <span className="nav-text">Submit Review</span>
            </Link>
          )}
          <a href="#" className="nav-link" onClick={handleLogout}>
            <FiLogOut /> <span className="nav-text">Logout</span>
          </a>
        </nav>

        <div style={{ position: 'absolute', bottom: '2rem', left: '1.5rem', right: '1.5rem' }}>
          <div className="glass-card" style={{ padding: '1rem', textAlign: 'center' }}>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Welcome back,</p>
            <p style={{ fontWeight: '600' }}>{user.name.split(' ')[0]}</p>
            <span className="badge badge-resolved" style={{ marginTop: '0.5rem', display: 'inline-block' }}>{user.role}</span>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
          <div>
            <h1 style={{ fontSize: '2.5rem' }}>Overview Dashboard</h1>
            <p style={{ color: 'var(--text-secondary)' }}>Track and manage feedback effectively.</p>
          </div>
          
          <div className="profile-chip">
            <div style={{ width: '32px', height: '32px', background: 'var(--primary)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {user.name[0]}
            </div>
            <span>{user.name}</span>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="glass-card stat-card">
            <div className="stat-header">
              <div className="stat-icon" style={{ background: 'rgba(79, 70, 229, 0.1)', color: 'var(--primary)' }}>
                <FiMessageSquare size={24} />
              </div>
            </div>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Total Reviews</h3>
            <h2 style={{ fontSize: '2rem' }}>{stats?.overview?.totalFeedbacks || 0}</h2>
          </div>

          <div className="glass-card stat-card">
            <div className="stat-header">
              <div className="stat-icon" style={{ background: 'rgba(16, 185, 129, 0.1)', color: 'var(--secondary)' }}>
                <FiStar size={24} />
              </div>
            </div>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Avg. Rating</h3>
            <h2 style={{ fontSize: '2rem' }}>{stats?.overview?.avgOverall?.toFixed(1) || 0} / 5</h2>
          </div>

          <div className="glass-card stat-card">
            <div className="stat-header">
              <div className="stat-icon" style={{ background: 'rgba(251, 191, 36, 0.1)', color: '#fbbf24' }}>
                <FiClock size={24} />
              </div>
            </div>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Pending</h3>
            <h2 style={{ fontSize: '2rem' }}>{stats?.overview?.pendingCount || 0}</h2>
          </div>

          <div className="glass-card stat-card">
            <div className="stat-header">
              <div className="stat-icon" style={{ background: 'rgba(244, 63, 94, 0.1)', color: 'var(--accent)' }}>
                <FiCheckCircle size={24} />
              </div>
            </div>
            <h3 style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Resolved</h3>
            <h2 style={{ fontSize: '2rem' }}>{stats?.overview?.resolvedCount || 0}</h2>
          </div>
        </div>

        {/* Feedback List Section */}
        <div className="glass-card animate-fade-up">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h2>Recent Feedbacks</h2>
            {user.role === 'student' && (
              <Link to="/submit-feedback" className="btn btn-primary btn-sm">
                <FiPlus /> New Review
              </Link>
            )}
          </div>

          <div className="data-table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{user.role === 'student' ? 'Faculty' : 'Student'}</th>
                  <th>Course</th>
                  <th>Rating</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {recentFeedback.length === 0 ? (
                  <tr>
                    <td colSpan="5" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                      No feedback data available yet.
                    </td>
                  </tr>
                ) : (
                  recentFeedback.map((fb) => (
                    <tr key={fb._id}>
                      <td>
                        <div style={{ fontWeight: '500' }}>
                          {user.role === 'student' ? fb.faculty.name : fb.student.name}
                        </div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {user.role === 'student' ? fb.faculty.department : fb.student.department}
                        </div>
                      </td>
                      <td>{fb.course}</td>
                      <td>
                        <div className="star-rating">
                          {[...Array(5)].map((_, i) => (
                            <FiStar key={i} fill={i < fb.ratings.overallSatisfaction ? 'currentColor' : 'none'} size={14} />
                          ))}
                        </div>
                      </td>
                      <td>
                        <span className={`badge badge-${fb.status}`}>{fb.status}</span>
                      </td>
                      <td>
                        {user.role !== 'student' && fb.status === 'pending' ? (
                          <div style={{ display: 'flex', gap: '0.5rem' }}>
                            <button 
                              className="btn btn-secondary btn-sm" 
                              onClick={() => updateStatus(fb._id, 'reviewed')}
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                            >
                              Mark Reviewed
                            </button>
                            <button 
                              className="btn btn-primary btn-sm" 
                              onClick={() => updateStatus(fb._id, 'resolved')}
                              style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem' }}
                            >
                              Resolve
                            </button>
                          </div>
                        ) : (
                          <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>-</span>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
