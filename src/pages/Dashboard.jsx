import React from 'react'
import { useNavigate } from 'react-router-dom'

const Dashboard = ({ user, language }) => {
  const navigate = useNavigate()

  const translations = {
    en: {
      welcome: "Welcome to Shakti",
      hello: "Hello",
      learnSkills: "Learn Skills",
      findJob: "Find Job",
      mentorAI: "Mentor with AI",
      sellProducts: "Sell Your Products",
      financialHelp: "Financial Help",
      userStatus: "See Your Status",
      learnSkillsDesc: "Enhance your skills with our curated courses",
      findJobDesc: "Find job opportunities matching your skills",
      mentorAIDesc: "Get guidance from our AI mentor",
      sellProductsDesc: "Sell your handmade products online",
      financialHelpDesc: "Government schemes and financial assistance",
      userStatusDesc: "Track your progress and earnings"
    },
    kn: {
      welcome: "ಶಕ್ತಿಗೆ ಸ್ವಾಗತ",
      hello: "ನಮಸ್ಕಾರ",
      learnSkills: "ಕೌಶಲ್ಯಗಳನ್ನು ಕಲಿಯಿರಿ",
      findJob: "ಕೆಲಸ ಹುಡುಕಿ",
      mentorAI: "AI ಸಹಾಯದಿಂದ ಮಾರ್ಗದರ್ಶನ",
      sellProducts: "ನಿಮ್ಮ ಉತ್ಪನ್ನಗಳನ್ನು ಮಾರಾಟ ಮಾಡಿ",
      financialHelp: "ಆರ್ಥಿಕ ಸಹಾಯ",
      userStatus: "ನಿಮ್ಮ ಸ್ಥಿತಿಯನ್ನು ನೋಡಿ",
      learnSkillsDesc: "ನಮ್ಮ ಪಾಠಕ್ರಮಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಕೌಶಲ್ಯಗಳನ್ನು ವರ್ಧಿಸಿ",
      findJobDesc: "ನಿಮ್ಮ ಕೌಶಲ್ಯಗಳಿಗೆ ಹೊಂದುವ ಕೆಲಸದ ಅವಕಾಶಗಳನ್ನು ಹುಡುಕಿ",
      mentorAIDesc: "ನಮ್ಮ AI ಮಾರ್ಗದರ್ಶಕರಿಂದ ಮಾರ್ಗದರ್ಶನ ಪಡೆಯಿರಿ",
      sellProductsDesc: "ನಿಮ್ಮ ಹಸ್ತನಿರ್ಮಿತ ಉತ್ಪನ್ನಗಳನ್ನು ಆನ್ಲೈನ್ನಲ್ಲಿ ಮಾರಾಟ ಮಾಡಿ",
      financialHelpDesc: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಮತ್ತು ಆರ್ಥಿಕ ಸಹಾಯ",
      userStatusDesc: "ನಿಮ್ಮ ಪ್ರಗತಿ ಮತ್ತು ಗಳಿಕೆಯನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ"
    }
  }

  const t = translations[language]

  const features = [
    {
      id: 1,
      name: t.learnSkills,
      description: t.learnSkillsDesc,
      icon: "🎓",
      path: "/learn-skills"
    },
    {
      id: 2,
      name: t.findJob,
      description: t.findJobDesc,
      icon: "💼",
      path: "/find-job"
    },
    {
      id: 3,
      name: t.mentorAI,
      description: t.mentorAIDesc,
      icon: "🤖",
      path: "/mentor-ai"
    },
    {
      id: 4,
      name: t.sellProducts,
      description: t.sellProductsDesc,
      icon: "🛍️",
      path: "/sell-products"
    },
    {
      id: 5,
      name: t.financialHelp,
      description: t.financialHelpDesc,
      icon: "💰",
      path: "/financial-help"
    },
  {
    id: 6,
    name: t.userStatus,
    description: t.userStatusDesc,
    icon: "📊",
    path: "/user-status"
  },
  {
    id: 7,
    name: language === 'en' ? "Product Orders" : "ಉತ್ಪನ್ನ ಆರ್ಡರ್ಗಳು",
    description: language === 'en' 
      ? "Track orders from all connected shopping platforms" 
      : "ಎಲ್ಲಾ ಸಂಪರ್ಕಿತ ಶಾಪಿಂಗ್ ಪ್ಲಾಟ್ಫಾರ್ಮ್ಗಳಿಂದ ಆರ್ಡರ್ಗಳನ್ನು ಟ್ರ್ಯಾಕ್ ಮಾಡಿ",
    icon: "📦",
    path: "/orders"
  }
]

  return (
    <div className="dashboard">
      <div className="container">
        {/* Welcome Section */}
        <div className="welcome-section">
          <h1>{t.hello}, {user.name}!</h1>
          <p>{t.welcome}</p>
        </div>

        {/* Features Grid */}
        <div className="features-grid">
          {features.map(feature => (
            <div 
              key={feature.id} 
              className="feature-card"
              onClick={() => navigate(feature.path)}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.name}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard