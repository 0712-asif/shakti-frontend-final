import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Header = ({ user, language, onLanguageToggle, onLogout }) => {
  const [showSettings, setShowSettings] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo-section">
            <div className="logo">S</div>
            <div className="brand-name">Shakti</div>
          </div>

          <div className="search-section">
            <div className="search-bar">
              <input type="text" placeholder="Search..." />
              <i className="fas fa-search"></i>
            </div>
          </div>

          <div className="header-actions">
            <button className="language-btn" onClick={onLanguageToggle}>
              {language === 'en' ? 'ಕನ್ನಡ' : 'English'}
            </button>
            
            <div className="settings-container">
              <button 
                className="settings-btn"
                onClick={() => setShowSettings(!showSettings)}
              >
                <i className="fas fa-cog"></i> Settings
              </button>
              
              {showSettings && (
                <div className="settings-dropdown">
                  <button onClick={() => navigate('/profile')}>
                    <i className="fas fa-user"></i> Profile
                  </button>
                  <button onClick={onLogout}>
                    <i className="fas fa-sign-out-alt"></i> Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header