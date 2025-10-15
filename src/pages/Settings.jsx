import React from 'react'

const Settings = ({ user, language }) => {
  return (
    <div className="page-content">
      <div className="container">
        <h1>{language === 'en' ? 'Settings' : 'ಸೆಟ್ಟಿಂಗ್ಗಳು'}</h1>
        <p>Application settings and preferences</p>
      </div>
    </div>
  )
}

export default Settings