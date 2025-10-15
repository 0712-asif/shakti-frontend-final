import React, { useState } from 'react';

const FindJob = ({ user, language }) => {
  const [allJobs, setAllJobs] = useState([
    { id: 201, title: 'Tailor for Local Boutique', company: 'Rani Designs', location: 'Bengaluru', description: 'Skilled tailor for stitching blouses and kurtis. Flexible hours.', employerId: 999, requiredSkills: ['Stitching'] },
    { id: 202, title: 'Catering Assistant for Events', company: 'Annapoorna Catering', location: 'Mysuru', description: 'Assist in preparing and serving food for weddings. Part-time.', employerId: 998, requiredSkills: ['Cooking'] }
  ]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ title: '', company: '', location: '', description: '', requiredSkills: '' });

  const translations = {
    en: {
      title: "Find Job Opportunities",
      subtitle: "Discover jobs that match your skills and interests.",
      postJob: "Post New Job",
      recommendations: "Recommended For You",
      allJobs: "All Available Jobs",
      apply: "Apply Now",
      noRecommendations: "Add skills to your profile to get personalized job suggestions!",
      noJobs: "No jobs have been posted yet.",
      jobTitle: "Job Title",
      companyName: "Company Name",
      location: "Location",
      description: "Job Description",
      skills: "Required Skills (comma-separated)",
      save: "Save Job",
      cancel: "Cancel",
    },
    kn: {
        title: "ಉದ್ಯೋಗಾವಕಾಶಗಳನ್ನು ಹುಡುಕಿ",
        subtitle: "ನಿಮ್ಮ ಕೌಶಲ್ಯ ಮತ್ತು ಆಸಕ್ತಿಗಳಿಗೆ ಹೊಂದುವ ಉದ್ಯೋಗಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
        postJob: "ಹೊಸ ಉದ್ಯೋಗವನ್ನು ಪೋಸ್ಟ್ ಮಾಡಿ",
        recommendations: "ನಿಮಗಾಗಿ ಶಿಫಾರಸು ಮಾಡಲಾಗಿದೆ",
        allJobs: "ಲಭ್ಯವಿರುವ ಎಲ್ಲಾ ಉದ್ಯೋಗಗಳು",
        apply: "ಈಗ ಅನ್ವಯಿಸಿ",
        noRecommendations: "ವೈಯಕ್ತಿಕಗೊಳಿಸಿದ ಉದ್ಯೋಗ ಸಲಹೆಗಳನ್ನು ಪಡೆಯಲು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಕೌಶಲ್ಯಗಳನ್ನು ಸೇರಿಸಿ!",
        noJobs: "ಇನ್ನೂ ಯಾವುದೇ ಉದ್ಯೋಗಗಳನ್ನು ಪೋಸ್ಟ್ ಮಾಡಲಾಗಿಲ್ಲ.",
        jobTitle: "ಉದ್ಯೋಗ ಶೀರ್ಷಿಕೆ",
        companyName: "ಕಂಪನಿ ಹೆಸರು",
        location: "ಸ್ಥಳ",
        description: "ಉದ್ಯೋಗ ವಿವರಣೆ",
        skills: "ಅಗತ್ಯವಿರುವ ಕೌಶಲ್ಯಗಳು (ಕಾಮಾದಿಂದ ಬೇರ್ಪಡಿಸಿ)",
        save: "ಉದ್ಯೋಗವನ್ನು ಉಳಿಸಿ",
        cancel: "ರದ್ದುಮಾಡಿ",
    }
  };
  const t = translations[language];

  const handleFormChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  
  const handleSubmit = (e) => {
    e.preventDefault();
    const skillsArray = formData.requiredSkills.split(',').map(skill => skill.trim());
    const newJob = { id: Date.now(), employerId: user.id, ...formData, requiredSkills: skillsArray };
    setAllJobs(prevJobs => [newJob, ...prevJobs]);
    setShowForm(false);
    setFormData({ title: '', company: '', location: '', description: '', requiredSkills: '' });
  };
  
  const handleApply = (jobId) => alert(`Applying for job ID: ${jobId}.`);

  const JobCard = ({ job }) => (
    <div className="feature-card">
      <div className="feature-icon">💼</div>
      <h3>{job.title}</h3>
      <p style={{ color: '#64748b', fontWeight: '600', marginBottom: '15px' }}>{job.company} - {job.location}</p>
      <p>{job.description}</p>
      <button className="btn-primary" style={{ marginTop: 'auto' }} onClick={() => handleApply(job.id)}>{t.apply}</button>
    </div>
  );

  return (
    <div className="page-content">
      <div className="container">
        <div className="page-header">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>
        <div className="action-bar">
          <button className="btn-primary" onClick={() => setShowForm(true)}>
            <i className="fas fa-plus"></i> {t.postJob}
          </button>
        </div>
        {showForm && (
          <div className="product-form-overlay">
            <div className="product-form">
              <h3>{t.postJob}</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group"><label>{t.jobTitle}</label><input type="text" name="title" value={formData.title} onChange={handleFormChange} required /></div>
                <div className="form-group"><label>{t.companyName}</label><input type="text" name="company" value={formData.company} onChange={handleFormChange} required /></div>
                <div className="form-group"><label>{t.location}</label><input type="text" name="location" value={formData.location} onChange={handleFormChange} required /></div>
                <div className="form-group"><label>{t.skills}</label><input type="text" name="requiredSkills" value={formData.requiredSkills} onChange={handleFormChange} placeholder="e.g., Stitching, Painting" /></div>
                <div className="form-group"><label>{t.description}</label><textarea name="description" value={formData.description} onChange={handleFormChange} rows="5" required /></div>
                <div className="form-actions">
                  <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>{t.cancel}</button>
                  <button type="submit" className="btn-primary">{t.save}</button>
                </div>
              </form>
            </div>
          </div>
        )}
        <>
          <div className="jobs-section" style={{ marginBottom: '50px' }}>
            <h2>{t.recommendations}</h2>
            <p>{t.noRecommendations}</p>
          </div>
          <div className="jobs-section">
            <h2>{t.allJobs}</h2>
            <div className="features-grid">
              {allJobs.map(job => <JobCard key={`all-${job.id}`} job={job} />)}
            </div>
          </div>
        </>
      </div>
    </div>
  );
};

export default FindJob;