import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { FiArrowLeft, FiSend, FiStar, FiUser, FiBook, FiGrid } from 'react-icons/fi';
import { toast } from 'react-toastify';

const FeedbackForm = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [facultyList, setFacultyList] = useState([]);
  const [formData, setFormData] = useState({
    faculty: '',
    course: '',
    semester: 'Fall 2025',
    ratings: {
      teachingQuality: 5,
      courseContent: 4,
      communication: 5,
      punctuality: 4,
      overallSatisfaction: 5
    },
    comments: '',
    isAnonymous: false
  });

  useEffect(() => {
    const fetchFaculty = async () => {
      try {
        const res = await axios.get('/api/auth/users?role=faculty');
        setFacultyList(res.data);
      } catch (err) {
        toast.error('Could not load faculty list');
      }
    };
    fetchFaculty();
  }, []);

  const handleRating = (category, rating) => {
    setFormData({
      ...formData,
      ratings: {
        ...formData.ratings,
        [category]: rating
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.faculty || !formData.course) return toast.error('Please fill critical fields');

    try {
      await axios.post('/api/feedback', formData);
      toast.success('Feedback submitted successfully! Thank you.');
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error submitting feedback');
    }
  };

  return (
    <div className="main-content" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
      <Link to="/dashboard" className="nav-link" style={{ display: 'inline-flex', marginBottom: '1rem', width: 'auto' }}>
        <FiArrowLeft /> Back to Dashboard
      </Link>
      
      <div className="glass-card animate-fade-up">
        <div style={{ marginBottom: '2rem' }}>
          <h1>Submit Feedback</h1>
          <p style={{ color: 'var(--text-secondary)' }}>Your feedback helps us improve the quality of education.</p>
        </div>

        <form onSubmit={handleSubmit}>
          {/* General Info */}
          <div className="feedback-grid">
            <div className="input-group">
              <label><FiUser style={{ marginRight: '8px' }} />Select Faculty</label>
              <select 
                className="custom-input" 
                value={formData.faculty}
                onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                required
              >
                <option value="">Choose a Faculty member</option>
                {facultyList.map(f => (
                  <option key={f._id} value={f._id}>{f.name} - {f.department}</option>
                ))}
              </select>
            </div>
            
            <div className="input-group">
              <label><FiBook style={{ marginRight: '8px' }} />Course Name</label>
              <input 
                type="text" 
                className="custom-input" 
                placeholder="e.g. Advanced AI Algorithms"
                value={formData.course}
                onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                required
              />
            </div>
          </div>

          <div style={{ margin: '2rem 0', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Evaluation Ratings (1-5)</h3>
            
            {Object.keys(formData.ratings).map(category => (
              <div key={category} className="rating-row">
                <span className="nav-text" style={{ textTransform: 'capitalize' }}>
                  {category.replace(/([A-Z])/g, ' $1')}
                </span>
                <div className="star-rating">
                  {[1, 2, 3, 4, 5].map(star => (
                    <FiStar 
                      key={star}
                      className="star-input"
                      size={24}
                      fill={star <= formData.ratings[category] ? '#fbbf24' : 'none'}
                      color={star <= formData.ratings[category] ? '#fbbf24' : 'var(--text-muted)'}
                      onClick={() => handleRating(category, star)}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="input-group">
            <label>Additional Comments</label>
            <textarea 
              className="custom-input" 
              rows="4"
              value={formData.comments}
              onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
              placeholder="What did you like? What can be improved?"
            ></textarea>
          </div>

          <div className="input-group" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '1rem' }}>
            <input 
              type="checkbox" 
              id="anonymous" 
              checked={formData.isAnonymous}
              onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
              style={{ width: '1.25rem', height: '1.25rem' }}
            />
            <label htmlFor="anonymous" style={{ marginBottom: '0', cursor: 'pointer' }}>Submit Anonymously</label>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '2rem' }}>
            <FiSend /> Send Feedback Review
          </button>
        </form>
      </div>
    </div>
  );
};

export default FeedbackForm;
