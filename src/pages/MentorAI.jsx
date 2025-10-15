import React from 'react';

const MentorAI = ({ user, language }) => {
  // This guard clause permanently fixes the blank page crash.
  if (!user) {
    return (
      <div className="page-content">
        <div className="loading"><div className="spinner"></div></div>
      </div>
    );
  }

  const translations = {
    en: {
      title: "Meet Your AI Mentor",
      subtitle: `Hello, ${user.name}! Get expert advice from a powerful AI assistant to help you grow your business.`,
      buttonText: "Go to Mentor AI"
    },
    kn: {
      title: "ನಿಮ್ಮ AI ಮಾರ್ಗದರ್ಶಕರನ್ನು ಭೇಟಿ ಮಾಡಿ",
      subtitle: `ನಮಸ್ಕಾರ, ${user.name}! ನಿಮ್ಮ ವ್ಯಾಪಾರವನ್ನು ಬೆಳೆಸಲು ಸಹಾಯ ಮಾಡಲು ಶಕ್ತಿಯುತ AI ಸಹಾಯಕರಿಂದ ತಜ್ಞರ ಸಲಹೆ ಪಡೆಯಿರಿ.`,
      buttonText: "AI ಮಾರ್ಗದರ್ಶಕರಿಗೆ ಹೋಗಿ"
    }
  };
  const t = translations[language];

  // This is the external AI Chatbot URL. We can change this to any chatbot you like.
  const mentorAIUrl = "https://gemini.google.com/";

  const goToMentor = () => {
    // Opens the chatbot in a new browser tab.
    window.open(mentorAIUrl, '_blank');
  };

  return (
    <div className="page-content">
      <div className="container">
        {/* We will reuse the beautiful welcome screen style */}
        <div className="welcome-mentor-container" style={{ textAlign: 'center' }}>
          <img 
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1171&q=80" 
            alt="Empowered Women" 
            className="welcome-mentor-image"
          />
          <div className="welcome-mentor-content">
            <h1>{t.title}</h1>
            <p>{t.subtitle}</p>
            <button className="btn-primary" onClick={goToMentor} style={{ fontSize: '18px', padding: '15px 40px' }}>
              {t.buttonText} <i className="fas fa-external-link-alt" style={{ marginLeft: '10px' }}></i>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MentorAI;