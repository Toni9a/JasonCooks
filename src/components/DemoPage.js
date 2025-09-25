import React, { useState } from 'react';

const DemoPage = ({ onNavigate }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [showRecipe, setShowRecipe] = useState(false);

  const handleRecording = () => {
    if (!isRecording) {
      setIsRecording(true);
      // Simulate 5-second recording
      setTimeout(() => {
        setIsRecording(false);
        setShowRecipe(true);
      }, 5000);
    } else {
      setIsRecording(false);
    }
  };

  const playVideo = (type) => {
    if (type === 'reddit') {
      alert("This would play your Reddit Meta Ray-Ban cooking video! Upload your video file and replace this alert with: window.open('path-to-your-reddit-video.mp4', '_blank');");
    } else if (type === 'dad') {
      alert("This would play your dad's cooking video! Upload your video file and replace this alert with: window.open('path-to-your-dad-video.mp4', '_blank');");
    }
  };

  const shareDemo = (platform) => {
    const messages = {
      'whatsapp': 'Demo: WhatsApp sharing would send the recipe with video directly to contacts or groups to inspire youth cooking!',
      'email': 'Demo: Email functionality would send beautifully formatted recipe with embedded video and cultural stories.',
      'video': 'Demo: Video export would create shareable MP4 files optimized for social media platforms.',
      'link': 'Demo: Link copying would generate shareable URLs for easy distribution across platforms.'
    };
    alert(messages[platform]);
  };

  return (
    <div className="demo-page">
      <style jsx>{`
        .demo-page {
          min-height: 100vh;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          background: rgba(255, 255, 255, 0.95);
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          overflow: hidden;
          backdrop-filter: blur(10px);
          margin-top: 20px;
          margin-bottom: 20px;
        }

        .header {
          background: linear-gradient(45deg, #FF6B35, #F7941D);
          color: white;
          padding: 30px;
          text-align: center;
          position: relative;
        }

        .back-btn {
          position: absolute;
          left: 30px;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(255, 255, 255, 0.2);
          border: 2px solid white;
          color: white;
          padding: 10px 20px;
          border-radius: 20px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .back-btn:hover {
          background: white;
          color: #FF6B35;
        }

        .header h1 {
          font-size: 2.5rem;
          margin-bottom: 10px;
          text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }

        .header p {
          font-size: 1.2rem;
          opacity: 0.9;
        }

        .main-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0;
          min-height: 600px;
        }

        .recording-section {
          padding: 40px;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
        }

        .recipe-display {
          padding: 40px;
          background: white;
          overflow-y: auto;
        }

        .status-indicator {
          padding: 10px 20px;
          border-radius: 25px;
          margin-bottom: 20px;
          font-weight: bold;
          text-align: center;
        }

        .status-ready {
          background: #d4edda;
          color: #155724;
          border: 1px solid #c3e6cb;
        }

        .status-recording {
          background: #f8d7da;
          color: #721c24;
          border: 1px solid #f5c6cb;
        }

        .record-button {
          width: 150px;
          height: 150px;
          border-radius: 50%;
          background: linear-gradient(45deg, #FF6B35, #F7941D);
          border: none;
          color: white;
          font-size: 1.2rem;
          font-weight: bold;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(255, 107, 53, 0.4);
          margin-bottom: 30px;
        }

        .record-button:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(255, 107, 53, 0.6);
        }

        .record-button.recording {
          background: linear-gradient(45deg, #dc3545, #c82333);
          animation: pulse 2s infinite;
        }

        @keyframes pulse {
          0% { transform: scale(1); }
          50% { transform: scale(1.05); }
          100% { transform: scale(1); }
        }

        .video-section {
          margin: 30px 0;
          width: 100%;
        }

        .video-section p {
          text-align: center;
          margin-bottom: 15px;
          font-weight: bold;
          color: #333;
        }

        .video-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px;
          margin-bottom: 20px;
        }

        .video-placeholder {
          width: 100%;
          height: 150px;
          background: linear-gradient(45deg, #333, #666);
          border-radius: 15px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-size: 1rem;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .video-placeholder:hover {
          transform: scale(1.05);
        }

        .video-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
        }

        .play-icon {
          width: 40px;
          height: 40px;
          background: #FF6B35;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 10px;
          cursor: pointer;
          transition: transform 0.3s ease;
        }

        .play-icon:hover {
          transform: scale(1.1);
        }

        .how-it-works {
          text-align: center;
          color: #666;
          margin-top: 20px;
        }

        .recipe-content {
          animation: fadeIn 0.5s ease-in;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .recipe-title {
          color: #FF6B35;
          font-size: 2rem;
          margin-bottom: 15px;
          border-bottom: 3px solid #FF6B35;
          padding-bottom: 10px;
        }

        .ingredients, .instructions {
          margin-bottom: 30px;
        }

        .ingredients h3, .instructions h3 {
          color: #333;
          font-size: 1.4rem;
          margin-bottom: 15px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .ingredient-item, .instruction-step {
          background: #f8f9fa;
          padding: 12px;
          margin-bottom: 8px;
          border-radius: 8px;
          border-left: 4px solid #FF6B35;
        }

        .instruction-step {
          border-left-color: #F7941D;
        }

        .default-content {
          text-align: center;
        }

        .default-content h2 {
          color: #FF6B35;
          margin-bottom: 30px;
        }

        .default-content p {
          color: #666;
          font-size: 1.1rem;
          line-height: 1.6;
        }

        .features-box {
          margin-top: 40px;
          padding: 20px;
          background: #f8f9fa;
          border-radius: 10px;
        }

        .features-box h4 {
          color: #333;
          margin-bottom: 15px;
        }

        .features-list {
          color: #666;
          line-height: 1.8;
          list-style: none;
          padding-left: 0;
        }

        .share-section {
          background: linear-gradient(45deg, #667eea, #764ba2);
          color: white;
          padding: 30px;
          text-align: center;
        }

        .share-buttons {
          display: flex;
          gap: 15px;
          justify-content: center;
          flex-wrap: wrap;
          margin-top: 20px;
        }

        .share-btn {
          padding: 12px 24px;
          border: 2px solid white;
          background: transparent;
          color: white;
          border-radius: 25px;
          cursor: pointer;
          font-weight: bold;
          transition: all 0.3s ease;
        }

        .share-btn:hover {
          background: white;
          color: #667eea;
        }

        .future-preview {
          background: white;
          padding: 40px;
          margin: 20px;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
        }

        .mockup-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 30px;
          margin-top: 30px;
        }

        .mockup-card {
          background: #f8f9fa;
          padding: 20px;
          border-radius: 15px;
          text-align: center;
          transition: transform 0.3s ease;
        }

        .mockup-card:hover {
          transform: translateY(-5px);
        }

        .mockup-card h4 {
          color: #333;
          margin-bottom: 15px;
        }

        .mockup-card p {
          color: #666;
        }

        @media (max-width: 768px) {
          .main-content {
            grid-template-columns: 1fr;
          }
          
          .header h1 {
            font-size: 2rem;
          }
          
          .record-button {
            width: 120px;
            height: 120px;
          }

          .video-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="container">
        <div className="header">
          <button className="back-btn" onClick={() => onNavigate('landing')}>
            ← Back
          </button>
          <h1>CookAndShare</h1>
          <p>Your Traditional Jamaican Recipe Platform</p>
        </div>

        <div className="main-content">
          <div className="recording-section">
            <div className={`status-indicator ${isRecording ? 'status-recording' : 'status-ready'}`}>
              {isRecording ? '🔴 Recording in progress' : showRecipe ? '✅ Recipe Generated!' : 'Ready to Record'}
            </div>
            
            <button 
              className={`record-button ${isRecording ? 'recording' : ''}`}
              onClick={handleRecording}
            >
              {isRecording ? 'Recording...' : 'Start Recording'}
            </button>

            <div className="video-section">
              <p>Real POV Cooking Examples</p>
              <div className="video-grid">
                <div className="video-placeholder" onClick={() => playVideo('reddit')}>
                  <div className="video-overlay">
                    <div className="play-icon">▶</div>
                    <div style={{fontSize: '0.9rem'}}>Meta Ray-Ban Demo</div>
                    <small>(Reddit Example)</small>
                  </div>
                </div>
                <div className="video-placeholder" onClick={() => playVideo('dad')}>
                  <div className="video-overlay">
                    <div className="play-icon">▶</div>
                    <div style={{fontSize: '0.9rem'}}>Dad's Cooking</div>
                    <small>(Personal Collection)</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="how-it-works">
              <p><strong>How it works:</strong></p>
              <p>Press record while cooking traditional Jamaican dishes. Your voice and video are captured simultaneously to create engaging recipe content.</p>
            </div>
          </div>

          <div className="recipe-display">
            {!showRecipe ? (
              <div className="default-content">
                <h2>🇯🇲 Ready to create your first recipe?</h2>
                <p>
                  Start recording while you cook, and watch as your traditional Jamaican dishes transform into step-by-step recipes that inspire and educate youth about Caribbean culture and cooking.
                </p>
                <div className="features-box">
                  <h4>✨ Features:</h4>
                  <ul className="features-list">
                    <li>📱 Live transcription while cooking</li>
                    <li>👓 POV video integration (Ray-Ban Meta compatible)</li>
                    <li>📝 Automatic recipe formatting</li>
                    <li>📲 Easy sharing on WhatsApp & social media</li>
                    <li>🌟 Cultural storytelling opportunities</li>
                    <li>🎯 Youth engagement through authentic content</li>
                  </ul>
                </div>
              </div>
            ) : (
              <div className="recipe-content">
                <h2 className="recipe-title">Traditional Jamaican Jerk Chicken</h2>
                
                <div className="ingredients">
                  <h3>🥘 Ingredients</h3>
                  <div className="ingredient-item">2 lbs chicken pieces (drumsticks and thighs work best)</div>
                  <div className="ingredient-item">2 scotch bonnet peppers, minced (use gloves!)</div>
                  <div className="ingredient-item">1/4 cup soy sauce</div>
                  <div className="ingredient-item">2 tbsp brown sugar</div>
                  <div className="ingredient-item">3 cloves garlic, minced</div>
                  <div className="ingredient-item">2 tbsp fresh thyme leaves</div>
                  <div className="ingredient-item">1 tbsp ground allspice (pimento)</div>
                  <div className="ingredient-item">2 tbsp lime juice</div>
                  <div className="ingredient-item">2 green onions, chopped</div>
                  <div className="ingredient-item">1 inch fresh ginger, grated</div>
                </div>

                <div className="instructions">
                  <h3>👨‍🍳 Instructions</h3>
                  <div className="instruction-step">
                    <strong>Step 1:</strong> Mix all the marinade ingredients in a bowl. This jerk seasoning is what gives the chicken its authentic Jamaican flavor - the scotch bonnet brings the heat, but the allspice is the real secret.
                  </div>
                  <div className="instruction-step">
                    <strong>Step 2:</strong> Marinate the chicken for at least 4 hours, but overnight is even better. The longer you marinate, the deeper those Caribbean flavors penetrate the meat.
                  </div>
                  <div className="instruction-step">
                    <strong>Step 3:</strong> Preheat your grill to medium-high heat. If you have pimento wood chips, add them for that authentic smoky flavor our ancestors used.
                  </div>
                  <div className="instruction-step">
                    <strong>Step 4:</strong> Grill the chicken for 25-30 minutes, turning frequently. The sugars will caramelize and create that beautiful char we're looking for.
                  </div>
                  <div className="instruction-step">
                    <strong>Step 5:</strong> Let rest for 5 minutes before serving. Share this with your community - food brings people together, just like it did in Jamaica for generations.
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="share-section">
          <h3>Share Your Cultural Recipes</h3>
          <p>Inspire the youth with authentic Caribbean cooking traditions</p>
          <div className="share-buttons">
            <button className="share-btn" onClick={() => shareDemo('whatsapp')}>📱 WhatsApp</button>
            <button className="share-btn" onClick={() => shareDemo('email')}>📧 Email Recipe</button>
            <button className="share-btn" onClick={() => shareDemo('video')}>🎥 Save Video</button>
            <button className="share-btn" onClick={() => shareDemo('link')}>📋 Copy Link</button>
          </div>
        </div>
      </div>

      <div className="future-preview">
        <h2 style={{textAlign: 'center', color: '#FF6B35', marginBottom: '20px'}}>🔮 Your Full Platform Potential</h2>
        <p style={{textAlign: 'center', color: '#666', fontSize: '1.1rem', marginBottom: '30px'}}>
          This is just the beginning! Here's what your complete CookAndShare platform could become:
        </p>
        
        <div className="mockup-grid">
          <div className="mockup-card">
            <h4>📚 Recipe Library</h4>
            <p>Curated collection of traditional Jamaican dishes with video tutorials and cultural stories</p>
          </div>
          <div className="mockup-card">
            <h4>👥 Community Hub</h4>
            <p>Connect with youth, share cooking experiences, and build a cultural cooking community</p>
          </div>
          <div className="mockup-card">
            <h4>🎓 Educational Content</h4>
            <p>Interactive lessons about Jamaican history, ingredients, and cooking techniques</p>
          </div>
          <div className="mockup-card">
            <h4>📱 Mobile App</h4>
            <p>Native iOS/Android app with offline recipes, shopping lists, and cooking timers</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DemoPage;