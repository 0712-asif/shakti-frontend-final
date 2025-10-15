import React, { useState, useEffect } from 'react';
import API from '../api';

const MyCourses = ({ language }) => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const translations = {
    en: {
      title: "My Learning",
      subtitle: "Continue your learning journey and track your progress.",
      noCourses: "You are not enrolled in any courses yet.",
      progress: "Progress"
    },
    kn: {
      title: "ನನ್ನ ಕಲಿಕೆ",
      subtitle: "ನಿಮ್ಮ ಕಲಿಕೆಯ ಪ್ರಯಾಣವನ್ನು ಮುಂದುವರಿಸಿ ಮತ್ತು ನಿಮ್ಮ ಪ್ರಗತಿಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
      noCourses: "ನೀವು ಇನ್ನೂ ಯಾವುದೇ ಕೋರ್ಸ್‌ಗಳಿಗೆ ನೋಂದಾಯಿಸಿಲ್ಲ.",
      progress: "ಪ್ರಗತಿ"
    }
  };
  const t = translations[language];

  useEffect(() => {
    const fetchEnrollments = async () => {
      try {
        setLoading(true);
        const { data } = await API.get('/api/courses/my-enrollments');
        setEnrollments(data);
        setError('');
      } catch (err) {
        setError("Failed to fetch your enrolled courses.");
      } finally {
        setLoading(false);
      }
    };
    fetchEnrollments();
  }, []);

  return (
    <div className="page-content">
      <div className="container">
        <div className="page-header">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
        {loading ? ( <div className="loading"><div className="spinner"></div></div> ) 
        : error ? ( <div className="error-message">{error}</div> ) 
        : enrollments.length === 0 ? (
          <div className="no-products-prompt"><h3>{t.noCourses}</h3></div>
        ) : (
          <div className="features-grid">
            {enrollments.map(({ Course, progress }) => (
              <div key={Course.id} className="feature-card">
                <div className="feature-icon">📚</div>
                <h3>{Course.title}</h3>
                <p>{Course.description}</p>
                <div style={{ marginTop: 'auto', width: '100%' }}>
                  <p>{t.progress}: {progress}%</p>
                  <div style={{ width: '100%', background: '#e0e0de', borderRadius: '5px', height: '10px', overflow: 'hidden' }}>
                    <div style={{ width: `${progress}%`, background: 'var(--primary)', height: '100%', transition: 'width 0.5s ease' }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;