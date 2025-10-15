import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api';

const LearnSkills = ({ user, language }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const navigate = useNavigate();

  const translations = {
    en: {
      title: "Learn New Skills",
      subtitle: "Browse our courses to enhance your capabilities.",
      enroll: "Enroll Now",
      createCourse: "Create New Course",
      courseTitle: "Course Title",
      courseDescription: "Course Description",
      save: "Save Course",
      cancel: "Cancel",
      edit: "Edit",
      delete: "Delete",
      noCourses: "No courses available. Create one to get started!"
    },
    kn: {
      title: "ಹೊಸ ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ",
      subtitle: "ನಿಮ್ಮ ಸಾಮರ್ಥ್ಯಗಳನ್ನು ಹೆಚ್ಚಿಸಲು ನಮ್ಮ ಕೋರ್ಸ್‌ಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ.",
      enroll: "ಈಗ ನೋಂದಾಯಿಸಿ",
      createCourse: "ಹೊಸ ಕೋರ್ಸ್ ರಚಿಸಿ",
      courseTitle: "ಕೋರ್ಸ್ ಶೀರ್ಷಿಕೆ",
      courseDescription: "ಕೋರ್ಸ್ ವಿವರಣೆ",
      save: "ಕೋರ್ಸ್ ಉಳಿಸಿ",
      cancel: "ರದ್ದುಮಾಡಿ",
      edit: "ಸಂಪಾದಿಸಿ",
      delete: "ಅಳಿಸಿ",
      noCourses: "ಯಾವುದೇ ಕೋರ್ಸ್‌ಗಳು ಲಭ್ಯವಿಲ್ಲ. ಪ್ರಾರಂಭಿಸಲು ಒಂದನ್ನು ರಚಿಸಿ!"
    }
  };
  const t = translations[language];

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const { data } = await API.get('/api/courses');
        setCourses(data);
        setError('');
      } catch (err) {
        setError("Failed to fetch courses.");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);
  
  const handleFormChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await API.post('/api/courses', formData);
      setCourses(prev => [data, ...prev]);
      setShowForm(false);
      setFormData({ title: '', description: '' });
    } catch (err) {
      alert("Failed to create course.");
    }
  };

  const handleEnroll = async (courseId) => {
    try {
      await API.post(`/api/courses/${courseId}/enroll`);
      alert(language === 'en' ? 'Enrollment successful!' : 'ನೋಂದಣಿ ಯಶಸ್ವಿಯಾಗಿದೆ!');
      navigate('/my-courses');
    } catch (err) {
      alert(err.response?.data?.message || 'Enrollment failed.');
    }
  };

  const handleDelete = async (courseId) => {
    if (window.confirm(language === 'en' ? 'Are you sure you want to delete this course?' : 'ಈ ಕೋರ್ಸ್ ಅಳಿಸಲು ನೀವು ಖಚಿತವಾಗಿ ಬಯಸುವಿರಾ?')) {
      try {
        await API.delete(`/api/courses/${courseId}`);
        setCourses(prev => prev.filter(c => c.id !== courseId));
      } catch (err) {
        alert('Failed to delete course.');
      }
    }
  };
  
  return (
    <div className="page-content">
      <div className="container">
        <div className="page-header">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <div className="action-bar">
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            <i className="fas fa-plus"></i> {t.createCourse}
          </button>
        </div>

        {showForm && (
          <div className="product-form-overlay">
            <div className="product-form">
              <h3>{t.createCourse}</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>{t.courseTitle}</label>
                  <input type="text" name="title" value={formData.title} onChange={handleFormChange} required />
                </div>
                <div className="form-group">
                  <label>{t.courseDescription}</label>
                  <textarea name="description" value={formData.description} onChange={handleFormChange} rows="4" required />
                </div>
                <div className="form-actions">
                  <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>{t.cancel}</button>
                  <button type="submit" className="btn-primary">{t.save}</button>
                </div>
              </form>
            </div>
          </div>
        )}

        {loading ? ( <div className="loading"><div className="spinner"></div></div> )
        : error ? ( <div className="error-message">{error}</div> )
        : courses.length === 0 ? (
          <div className="no-products-prompt"><h3>{t.noCourses}</h3></div>
        ) : (
          <div className="features-grid">
            {courses.map(course => (
              <div key={course.id} className="feature-card">
                <div className="feature-icon">🎓</div>
                <h3>{course.title}</h3>
                <p>{course.description}</p>
                <div className="product-actions" style={{ marginTop: 'auto' }}>
                  {user && user.id === course.instructorId ? (
                    <>
                      <button className="btn-secondary"><i className="fas fa-edit"></i> {t.edit}</button>
                      <button className="btn-danger" onClick={() => handleDelete(course.id)}>
                        <i className="fas fa-trash"></i> {t.delete}
                      </button>
                    </>
                  ) : (
                    <button className="btn-primary" onClick={() => handleEnroll(course.id)}>
                      {t.enroll}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default LearnSkills;