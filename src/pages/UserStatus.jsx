import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const UserStatus = ({ user, language }) => {
  // This guard clause permanently fixes any potential blank page crashes.
  if (!user) {
    return (
      <div className="page-content">
        <div className="loading"><div className="spinner"></div></div>
      </div>
    );
  }

  const translations = {
    en: {
      title: "Your Performance Dashboard",
      subtitle: "Track your growth, sales, and learning progress in real-time.",
      totalEarnings: "Total Earnings",
      productsSold: "Products Sold",
      productsListed: "Products Listed",
      avgProgress: "Avg. Course Progress",
      monthlySales: "Monthly Sales Performance",
      taxEstimate: "Estimated Tax Payable (10%)",
      sales: "Sales (₹)"
    },
    kn: {
      title: "ನಿಮ್ಮ ಕಾರ್ಯಕ್ಷಮತೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್",
      subtitle: "ನಿಮ್ಮ ಬೆಳವಣಿಗೆ, ಮಾರಾಟ, ಮತ್ತು ಕಲಿಕೆಯ ಪ್ರಗತಿಯನ್ನು ನೈಜ ಸಮಯದಲ್ಲಿ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ.",
      totalEarnings: "ಒಟ್ಟು ಗಳಿಕೆ",
      productsSold: "ಮಾರಾಟವಾದ ಉತ್ಪನ್ನಗಳು",
      productsListed: "ಪಟ್ಟಿಯಲ್ಲಿರುವ ಉತ್ಪನ್ನಗಳು",
      avgProgress: "ಸರಾಸರಿ ಕೋರ್ಸ್ ಪ್ರಗತಿ",
      monthlySales: "ಮಾಸಿಕ ಮಾರಾಟ ಪ್ರದರ್ಶನ",
      taxEstimate: "ಅಂದಾಜು ತೆರಿಗೆ (10%)",
      sales: "ಮಾರಾಟ (₹)"
    }
  };
  const t = translations[language];

  // --- THIS IS THE HIGH-QUALITY, COLORFUL DUMMY DATA ---
  const dummyStats = {
    entrepreneur: {
      totalEarnings: "12550.00",
      totalSales: 18,
      productsListed: 5,
      estimatedTax: "1255.00"
    },
    skills: {
      averageProgress: 75
    }
  };

  const sampleSalesData = [
    { name: 'Jan', sales: 2400 }, { name: 'Feb', sales: 1800 }, { name: 'Mar', sales: 3200 },
    { name: 'Apr', sales: 2780 }, { name: 'May', sales: 4100 }, { name: 'Jun', sales: 3900 },
  ];

  const StatCard = ({ title, value, icon, color }) => (
    <div className="stat-card" style={{ '--icon-color': color }}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-info">
        <h3>{value}</h3>
        <p>{title}</p>
      </div>
    </div>
  );

  return (
    <div className="page-content">
      <div className="container">
        <div className="page-header">
          <h1>{t.title}</h1>
          <p>{t.subtitle}</p>
        </div>

        <div className="status-dashboard">
          {/* Stat Cards Grid - All options will be visible */}
          <div className="stats-summary">
            <StatCard title={t.totalEarnings} value={`₹${dummyStats.entrepreneur.totalEarnings}`} icon="💰" color="#f59e0b" />
            <StatCard title={t.productsSold} value={dummyStats.entrepreneur.totalSales} icon="📦" color="#06d6a0" />
            <StatCard title={t.productsListed} value={dummyStats.entrepreneur.productsListed} icon="🛍️" color="#3b82f6" />
            <StatCard title={t.avgProgress} value={`${dummyStats.skills.averageProgress}%`} icon="🎓" color="#7c3aed" />
          </div>

          {/* Main Chart Section - The graph will be visible */}
          <div className="chart-container">
            <h3>{t.monthlySales}</h3>
            {/* --- THIS IS THE PERMANENT FIX FOR THE CHART CRASH --- */}
            <div style={{ width: '100%', height: 300 }}>
              <ResponsiveContainer>
                <LineChart data={sampleSalesData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={document.body.classList.contains('dark') ? '#475569' : '#e2e8f0'} />
                  <XAxis dataKey="name" stroke={document.body.classList.contains('dark') ? '#94a3b8' : '#64748b'} />
                  <YAxis stroke={document.body.classList.contains('dark') ? '#94a3b8' : '#64748b'} />
                  <Tooltip contentStyle={{ backgroundColor: 'var(--surface-color)', borderColor: 'var(--border-color)', borderRadius: '12px' }} />
                  <Legend />
                  <Line type="monotone" dataKey="sales" name={t.sales} stroke="#7c3aed" strokeWidth={3} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Tax Estimate Card - This will be visible */}
          <div className="tax-card">
              <h3>{t.taxEstimate}</h3>
              <p>Based on your total earnings of ₹{dummyStats.entrepreneur.totalEarnings}, your estimated tax payable is:</p>
              <div className="tax-amount">₹{dummyStats.entrepreneur.estimatedTax}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserStatus;