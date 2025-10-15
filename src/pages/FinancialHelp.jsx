import React, { useState } from 'react';

const FinancialHelp = ({ language }) => {
  // --- We are replacing the API call with a realistic, pre-filled list of schemes ---
  const [schemes] = useState([
    {
      id: 1,
      name: 'Mudra Yojana for Women',
      description: 'Provides loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises. Special consideration for women entrepreneurs.',
      eligibilityCriteria: 'Indian citizen, woman entrepreneur with a viable business plan.',
      linkToApply: 'https://www.mudra.org.in/'
    },
    {
      id: 2,
      name: 'Stand-Up India Scheme',
      description: 'Facilitates bank loans between ₹10 lakh and ₹1 Crore to at least one woman borrower per bank branch for setting up a greenfield enterprise.',
      eligibilityCriteria: 'Must be a woman entrepreneur over 18 years of age.',
      linkToApply: 'https://www.standupmitra.in/'
    },
    {
      id: 3,
      name: 'Mahila Coir Yojana',
      description: 'Provides training and modern equipment to rural women artisans to start their own coir-based businesses.',
      eligibilityCriteria: 'Rural women artisans who have completed training in the coir industry.',
      linkToApply: 'https://coirboard.gov.in/?page_id=74'
    }
  ]);

  const translations = {
    en: {
      title: "Financial Help & Government Schemes",
      subtitle: "Discover programs designed to support and empower women entrepreneurs.",
      applyNow: "Apply Now",
      eligibility: "Eligibility",
    },
    kn: {
      title: "ಆರ್ಥಿಕ ಸಹಾಯ ಮತ್ತು ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
      subtitle: "ಮಹಿಳಾ ಉದ್ಯಮಿಗಳನ್ನು ಬೆಂಬಲಿಸಲು ಮತ್ತು ಸಬಲೀಕರಣಗೊಳಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಕಾರ್ಯಕ್ರಮಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
      applyNow: "ಈಗ ಅನ್ವಯಿಸಿ",
      eligibility: "ಅರ್ಹತೆ",
    }
  };
  const t = translations[language];

  const handleApply = (link) => {
    if (link) {
      window.open(link, '_blank');
    } else {
      alert("Application link is not available for this scheme.");
    }
  };

  return (
    <div className="page-content">
      <div className="container">
        <div className="page-header">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        {/* The page now directly displays the schemes from our list */}
        <div className="features-grid">
          {schemes.map(scheme => (
            <div key={scheme.id} className="feature-card">
              <div className="feature-icon">💰</div>
              <h3>{scheme.name}</h3>
              <p>{scheme.description}</p>
              {scheme.eligibilityCriteria && (
                <div style={{ textAlign: 'left', marginTop: '15px' }}>
                  <strong>{t.eligibility}:</strong>
                  <p>{scheme.eligibilityCriteria}</p>
                </div>
              )}
              <button 
                className="btn-primary" 
                style={{marginTop: 'auto'}} 
                onClick={() => handleApply(scheme.linkToApply)}
              >
                {t.applyNow}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FinancialHelp;