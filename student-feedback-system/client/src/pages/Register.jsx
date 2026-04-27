import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiMail, FiLock, FiChevronRight, FiUser, FiInfo } from 'react-icons/fi';
import { toast } from 'react-toastify';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    department: 'Computer Science'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.password) return toast.error('Please fill all fields');
    
    setIsSubmitting(true);
    try {
      await register(formData);
      toast.success('Registration successful!');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Registration failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="auth-container">
      <div className="glass-card auth-card animate-fade-up">
        <div className="auth-header">
          <h1>Join Feedback</h1>
          <p>Create your account as a Student or Faculty member</p>
        </div>
        
        <form onSubmit={handleSubmit}>
          <div className="input-row" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <div className="input-group">
              <label><FiUser style={{ marginRight: '8px' }} />Full Name</label>
              <input 
                type="text" 
                className="custom-input" 
                placeholder="John Doe"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="input-group">
              <label><FiInfo style={{ marginRight: '8px' }} />Department</label>
              <input 
                type="text" 
                className="custom-input" 
                placeholder="CSE / IT"
                value={formData.department}
                onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                required
              />
            </div>
          </div>
          
          <div className="input-group">
            <label><FiMail style={{ marginRight: '8px' }} />Email Address</label>
            <input 
              type="email" 
              className="custom-input" 
              placeholder="student@university.edu"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              required
            />
          </div>
          
          <div className="input-group">
            <label><FiLock style={{ marginRight: '8px' }} />Create Password</label>
            <input 
              type="password" 
              className="custom-input" 
              placeholder="••••••••"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              required
            />
          </div>

          <div className="input-group">
            <label>Select Role</label>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="role" 
                  value="student" 
                  checked={formData.role === 'student'}
                  onChange={() => setFormData({ ...formData, role: 'student' })}
                  style={{ marginRight: '0.5rem' }}
                /> Student
              </label>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input 
                  type="radio" 
                  name="role" 
                  value="faculty" 
                  checked={formData.role === 'faculty'}
                  onChange={() => setFormData({ ...formData, role: 'faculty' })}
                  style={{ marginRight: '0.5rem' }}
                /> Faculty
              </label>
            </div>
          </div>
          
          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ width: '100%', marginTop: '1rem' }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Registering...' : 'Complete Registration'} <FiChevronRight />
          </button>
        </form>
        
        <p style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)' }}>
          Already have an account? <Link to="/login" style={{ color: 'var(--primary)', fontWeight: '600', textDecoration: 'none' }}>Login Here</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
