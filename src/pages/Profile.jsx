import React, { useState, useEffect } from 'react';
import API from '../api'; // Import our API client

const Profile = ({ user, onUpdateProfile, language }) => {
  // --- NEW: State to manage form data ---
  const [formData, setFormData] = useState({
    name: '',
    skills: '' // We'll handle skills as a comma-separated string in the form
  });
  const [message, setMessage] = useState(''); // For success/error messages

  const translations = {
    en: {
      title: "My Profile",
      subtitle: "Update your personal information and skills.",
      fullName: "Full Name",
      yourSkills: "Your Skills (comma-separated)",
      skillsPlaceholder: "e.g., Tailoring, Painting, English",
      updateProfile: "Update Profile",
      profileUpdated: "Profile updated successfully!",
      updateFailed: "Failed to update profile."
    },
    kn: {
      title: "ನನ್ನ ಪ್ರೊಫೈಲ್",
      subtitle: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಮತ್ತು ಕೌಶಲ್ಯಗಳನ್ನು ನವೀಕರಿಸಿ.",
      fullName: "ಪೂರ್ಣ ಹೆಸರು",
      yourSkills: "ನಿಮ್ಮ ಕೌಶಲ್ಯಗಳು (ಕಾಮಾದಿಂದ ಬೇರ್ಪಡಿಸಿ)",
      skillsPlaceholder: "ಉದಾ., ಟೈಲರಿಂಗ್, ಪೇಂಟಿಂಗ್, ಇಂಗ್ಲಿಷ್",
      updateProfile: "ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಿ",
      profileUpdated: "ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ!",
      updateFailed: "ಪ್ರೊಫೈಲ್ ನವೀಕರಿಸಲು ವಿಫಲವಾಗಿದೆ."
    }
  };
  const t = translations[language];

  // --- NEW: useEffect to load user data into the form when the page loads ---
  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        skills: user.skills ? user.skills.join(', ') : '' // Convert skills array to a string
      });
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // --- NEW: Function to handle form submission ---
  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      // Convert the skills string back to an array for the backend
      const skillsArray = formData.skills.split(',').map(skill => skill.trim()).filter(skill => skill);
      
      const response = await API.put('/api/auth/profile', {
        name: formData.name,
        skills: skillsArray
      });

      // Update the user state in the main App.jsx component
      onUpdateProfile(response.data); 
      setMessage(t.profileUpdated);
    } catch (err) {
      setMessage(t.updateFailed);
      console.error(err);
    }
  };

  if (!user) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="page-content">
      <div className="container">
        <div className="page-header">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        {/* --- NEW: Profile Update Form --- */}
        <div className="product-form" style={{ maxWidth: '600px', margin: '0 auto' }}>
          {message && (
            <div 
              style={{ 
                padding: '15px', 
                borderRadius: '8px', 
                marginBottom: '20px', 
                backgroundColor: message === t.profileUpdated ? '#d4edda' : '#f8d7da',
                color: message === t.profileUpdated ? '#155724' : '#721c24'
              }}
            >
              {message}
            </div>
          )}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>{t.fullName}</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            <div className="form-group">
              <label>{t.yourSkills}</label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder={t.skillsPlaceholder}
              />
            </div>
            <div className="form-actions" style={{justifyContent: 'center'}}>
              <button type="submit" className="btn-primary">{t.updateProfile}</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;