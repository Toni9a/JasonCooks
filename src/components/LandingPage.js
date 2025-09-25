import React from 'react';

const LandingPage = ({ onNavigate }) => {
  const downloadCV = () => {
    alert("CV download functionality ready! You can replace this with a direct PDF download link or Google Drive link to your CV.");
  };

  return (
    <div className="landing-page">
      <style jsx>{`
        .landing-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #FF6B35 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .floating-dishes {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
          z-index: 1;
        }

        .dish {
          position: absolute;
          font-size: 3rem;
          opacity: 0.7;
          animation: float 20s infinite linear;
        }

        .dish:nth-child(1) { left: 10%; animation-delay: 0s; }
        .dish:nth-child(2) { left: 70%; animation-delay: -5s; }
        .dish:nth-child(3) { left: 30%; animation-delay: -10s; }
        .dish:nth-child(4) { left: 80%; animation-delay: -15s; }
        .dish:nth-child(5) { left: 50%; animation-delay: -8s; }

        @keyframes float {
          0% {
            transform: translateY(100vh) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.7;
          }
          90% {
            opacity: 0.7;
          }
          100% {
            transform: translateY(-100px) rotate(360deg);
            opacity: 0;
          }
        }

        .landing-content {
          background: rgba(255, 255, 255, 0.95);
          padding: 60px;
          border-radius: 30px;
          box-shadow: 0 30px 80px rgba(0, 0, 0, 0.3);
          text-align: center;
          max-width: 800px;
          margin: 40px;
          z-index: 10;
          position: relative;
          backdrop-filter: blur(10px);
          animation: slideUp 1s ease-out;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(50px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .profile-pic {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          background: linear-gradient(45deg, #FF6B35, #F7941D);
          margin: 0 auto 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 3rem;
          color: white;
          font-weight: bold;
          box-shadow: 0 10px 30px rgba(255, 107, 53, 0.4);
        }

        .intro-text h1 {
          color: #333;
          font-size: 2.5rem;
          margin-bottom: 15px;
          background: linear-gradient(45deg, #FF6B35, #764ba2);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .intro-text p {
          color: #666;
          font-size: 1.2rem;
          line-height: 1.6;
          margin-bottom: 15px;
        }

        .education-tags {
          display: flex;
          justify-content: center;
          gap: 15px;
          margin: 30px 0;
          flex-wrap: wrap;
        }

        .tag {
          background: linear-gradient(45deg, #667eea, #764ba2);
          color: white;
          padding: 8px 16px;
          border-radius: 20px;
          font-size: 0.9rem;
          font-weight: bold;
        }

        .seeking-section {
          background: linear-gradient(45deg, #f8f9fa, #e9ecef);
          padding: 30px;
          border-radius: 20px;
          margin: 30px 0;
        }

        .seeking-section h3 {
          color: #FF6B35;
          margin-bottom: 15px;
        }

        .seeking-role {
          color: #333;
          font-size: 1.1rem;
          font-weight: 500;
        }

        .seeking-description {
          color: #666;
          margin-top: 10px;
        }

        .quote {
          color: #666;
          font-style: italic;
          margin: 20px 0;
        }

        .cta-buttons {
          display: flex;
          gap: 20px;
          justify-content: center;
          margin-top: 40px;
          flex-wrap: wrap;
        }

        .cta-btn {
          padding: 15px 30px;
          border: none;
          border-radius: 25px;
          font-size: 1.1rem;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
        }

        .cta-primary {
          background: linear-gradient(45deg, #FF6B35, #F7941D);
          color: white;
          box-shadow: 0 10px 30px rgba(255, 107, 53, 0.4);
        }

        .cta-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 40px rgba(255, 107, 53, 0.6);
        }

        .cta-secondary {
          background: transparent;
          color: #667eea;
          border: 2px solid #667eea;
        }

        .cta-secondary:hover {
          background: #667eea;
          color: white;
        }

        @media (max-width: 768px) {
          .cta-buttons {
            flex-direction: column;
            align-items: center;
          }

          .landing-content {
            margin: 20px;
            padding: 40px 30px;
          }

          .intro-text h1 {
            font-size: 2rem;
          }
        }
      `}</style>

      <div className="floating-dishes">
        <div className="dish">🍗</div>
        <div className="dish">🥘</div>
        <div className="dish">🌶️</div>
        <div className="dish">🥭</div>
        <div className="dish">🍛</div>
      </div>
      
      <div className="landing-content">
        <div className="profile-section">
          <div className="profile-pic">T</div>
          <div className="intro-text">
            <h1>Hi Jason! 👋</h1>
            <p><strong>I'm Toni</strong> - Mechanical Engineer turned Tech/AI Builder</p>
            <p>Really enjoyed our conversation at the networking event yesterday! Your insights on skipping graduate roles and going straight to associate positions were incredibly valuable.</p>
            <p>I was particularly inspired by your passion for using AI to transcribe traditional Jamaican cooking and share it with youth. What a brilliant way to preserve culture!</p>
          </div>
          
          <div className="education-tags">
            <div className="tag">🎓 Aston University</div>
            <div className="tag">🎓 Cranfield University</div>
            <div className="tag">🔧 Mechanical Engineering</div>
            <div className="tag">🤖 AI Builder</div>
          </div>
        </div>

        <div className="seeking-section">
          <h3>🎯 Currently Seeking</h3>
          <p className="seeking-role">Technology Consultant Roles</p>
          <p className="seeking-description">Combining engineering background with AI expertise to solve real-world problems</p>
        </div>

        <p className="quote">
          "I loved your idea about using Meta Ray-Bans for POV cooking videos. I couldn't stop thinking about it, so I built you a quick demo to show the potential!"
        </p>

        <div className="cta-buttons">
          <button 
            className="cta-btn cta-primary" 
            onClick={() => onNavigate('demo')}
          >
            🚀 See Your Idea in Action
          </button>
          <button 
            className="cta-btn cta-secondary" 
            onClick={downloadCV}
          >
            📄 Download My CV
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;