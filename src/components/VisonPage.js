import React from 'react';

const VisionPage = ({ onNavigate }) => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openRecipe = (recipeId) => {
    alert(`Opening ${recipeId} recipe with full video tutorial, step-by-step instructions, and cultural stories!`);
  };

  return (
    <div className="vision-page">
      <style jsx>{`
        .vision-page {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
          color: white;
          overflow-x: hidden;
        }

        .navbar {
          position: fixed;
          top: 0;
          width: 100%;
          background: rgba(0, 0, 0, 0.9);
          backdrop-filter: blur(10px);
          padding: 15px 0;
          z-index: 1000;
          transition: all 0.3s ease;
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 20px;
        }

        .logo {
          font-size: 1.8rem;
          font-weight: bold;
          color: #FF6B35;
        }

        .nav-links {
          display: flex;
          gap: 30px;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-links a {
          color: white;
          text-decoration: none;
          transition: color 0.3s ease;
          cursor: pointer;
        }

        .nav-links a:hover {
          color: #FF6B35;
        }

        .back-to-demo {
          background: #FF6B35;
          color: white;
          border: none;
          padding: 8px 16px;
          border-radius: 20px;
          cursor: pointer;
          font-weight: bold;
          transition: all 0.3s ease;
        }

        .back-to-demo:hover {
          background: #F7941D;
          transform: translateY(-2px);
        }

        .hero-section {
          height: 100vh;
          background: linear-gradient(135deg, rgba(255, 107, 53, 0.9), rgba(247, 148, 29, 0.8)), 
                      url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="%23FF6B35"/><circle cx="20" cy="20" r="2" fill="%23F7941D" opacity="0.3"/><circle cx="80" cy="30" r="3" fill="%23F7941D" opacity="0.3"/><circle cx="40" cy="70" r="2" fill="%23F7941D" opacity="0.3"/><circle cx="70" cy="80" r="2.5" fill="%23F7941D" opacity="0.3"/></svg>');
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }

        .floating-spices {
          position: absolute;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }

        .spice {
          position: absolute;
          font-size: 2rem;
          opacity: 0.6;
          animation: float 15s infinite linear;
        }

        .spice:nth-child(1) { left: 10%; animation-delay: 0s; }
        .spice:nth-child(2) { left: 60%; animation-delay: -3s; }
        .spice:nth-child(3) { left: 80%; animation-delay: -6s; }
        .spice:nth-child(4) { left: 30%; animation-delay: -9s; }
        .spice:nth-child(5) { left: 70%; animation-delay: -12s; }

        @keyframes float {
          0% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
          10% { opacity: 0.6; }
          90% { opacity: 0.6; }
          100% { transform: translateY(-50px) rotate(360deg); opacity: 0; }
        }

        .hero-content {
          text-align: center;
          max-width: 800px;
          z-index: 10;
          animation: slideUp 1s ease-out;
        }

        @keyframes slideUp {
          from { opacity: 0; transform: translateY(50px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .hero-content h1 {
          font-size: 4rem;
          margin-bottom: 20px;
          text-shadow: 3px 3px 6px rgba(0, 0, 0, 0.5);
        }

        .hero-subtitle {
          font-size: 1.5rem;
          margin-bottom: 30px;
          opacity: 0.9;
        }

        .hero-description {
          font-size: 1.2rem;
          margin-bottom: 40px;
          line-height: 1.6;
        }

        .cta-button {
          background: linear-gradient(45deg, #F7941D, #FF6B35);
          color: white;
          border: none;
          padding: 15px 40px;
          font-size: 1.2rem;
          border-radius: 30px;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 10px 30px rgba(255, 107, 53, 0.4);
        }

        .cta-button:hover {
          transform: translateY(-5px);
          box-shadow: 0 15px 40px rgba(255, 107, 53, 0.6);
        }

        .content-section {
          padding: 80px 20px;
          max-width: 1200px;
          margin: 0 auto;
        }

        .section-title {
          font-size: 2.5rem;
          text-align: center;
          margin-bottom: 50px;
          color: #FF6B35;
        }

        .recipe-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 30px;
          margin-bottom: 60px;
        }

        .recipe-card {
          background: linear-gradient(145deg, #2a2a2a, #1a1a1a);
          border-radius: 20px;
          overflow: hidden;
          transition: transform 0.3s ease;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
          cursor: pointer;
        }

        .recipe-card:hover {
          transform: translateY(-10px);
        }

        .recipe-image {
          width: 100%;
          height: 200px;
          background: linear-gradient(45deg, #FF6B35, #F7941D);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          position: relative;
        }

        .play-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.7);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
          cursor: pointer;
        }

        .recipe-card:hover .play-overlay {
          opacity: 1;
        }

        .play-button {
          width: 60px;
          height: 60px;
          background: #FF6B35;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }

        .recipe-info {
          padding: 25px;
        }

        .recipe-title {
          font-size: 1.4rem;
          margin-bottom: 10px;
          color: #FF6B35;
        }

        .recipe-description {
          color: #ccc;
          line-height: 1.5;
          margin-bottom: 15px;
        }

        .recipe-meta {
          display: flex;
          justify-content: space-between;
          align-items: center;
          color: #999;
          font-size: 0.9rem;
        }

        .about-section {
          background: linear-gradient(135deg, #FF6B35, #F7941D);
          margin: 60px 0;
          border-radius: 30px;
          padding: 60px;
          text-align: center;
        }

        .about-content {
          max-width: 600px;
          margin: 0 auto;
        }

        .about-content h2 {
          margin-bottom: 30px;
        }

        .about-content p {
          font-size: 1.2rem;
          line-height: 1.6;
          margin-bottom: 20px;
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 30px;
        }

        .feature-card {
          background: rgba(255, 255, 255, 0.1);
          padding: 30px;
          border-radius: 15px;
          text-align: center;
          backdrop-filter: blur(10px);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 20px;
        }

        .feature-title {
          font-size: 1.3rem;
          margin-bottom: 15px;
          color: #FF6B35;
        }

        .testimonial-section {
          background: rgba(255, 107, 53, 0.1);
          border-radius: 20px;
          padding: 50px;
          margin: 60px 0;
        }

        .testimonial {
          text-align: center;
          font-style: italic;
          font-size: 1.2rem;
          line-height: 1.6;
          color: #ddd;
        }

        .testimonial-author {
          margin-top: 20px;
          font-size: 1rem;
          color: #FF6B35;
          font-weight: bold;
        }

        .footer {
          background: #0a0a0a;
          padding: 40px 20px;
          text-align: center;
          margin-top: 80px;
        }

        .social-links {
          display: flex;
          justify-content: center;
          gap: 20px;
          margin: 20px 0;
        }

        .social-link {
          width: 50px;
          height: 50px;
          background: #FF6B35;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          text-decoration: none;
          color: white;
          transition: transform 0.3s ease;
          cursor: pointer;
        }

        .social-link:hover {
          transform: scale(1.1);
        }

        @media (max-width: 768px) {
          .hero-content h1 {
            font-size: 2.5rem;
          }
          
          .hero-subtitle {
            font-size: 1.2rem;
          }
          
          .recipe-grid {
            grid-template-columns: 1fr;
          }
          
          .nav-links {
            display: none;
          }
        }
      `}</style>

      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo">Traditional Caribbean Kitchen</div>
          <ul className="nav-links">
            <li><a onClick={() => scrollToSection('home')}>Home</a></li>
            <li><a onClick={() => scrollToSection('recipes')}>Recipes</a></li>
            <li><a onClick={() => scrollToSection('about')}>About</a></li>
            <li><a onClick={() => scrollToSection('community')}>Community</a></li>
            <li><a onClick={() => scrollToSection('contact')}>Contact</a></li>
          </ul>
          <button className="back-to-demo" onClick={() => onNavigate('demo')}>
            ← Back to Demo
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="floating-spices">
          <div className="spice">🌶️</div>
          <div className="spice">🥭</div>
          <div className="spice">🍃</div>
          <div className="spice">🧄</div>
          <div className="spice">🫚</div>
        </div>
        
        <div className="hero-content">
          <h1>Traditional Caribbean Kitchen</h1>
          <p className="hero-subtitle">with Chef Jason Sinclair</p>
          <p className="hero-description">
            Preserving authentic Jamaican flavors and inspiring the next generation through traditional recipes, 
            cultural stories, and the art of Caribbean cooking.
          </p>
          <button className="cta-button" onClick={() => scrollToSection('recipes')}>
            Explore Recipes 🍽️
          </button>
        </div>
      </section>

      {/* Featured Recipes Section */}
      <section id="recipes" className="content-section">
        <h2 className="section-title">Featured Traditional Recipes</h2>
        
        <div className="recipe-grid">
          <div className="recipe-card" onClick={() => openRecipe('jerk-chicken')}>
            <div className="recipe-image">
              🍗
              <div className="play-overlay">
                <div className="play-button">▶</div>
              </div>
            </div>
            <div className="recipe-info">
              <h3 className="recipe-title">Authentic Jerk Chicken</h3>
              <p className="recipe-description">
                Traditional Jamaican jerk chicken with scotch bonnet peppers and aromatic spices. 
                Learn the family secrets passed down through generations.
              </p>
              <div className="recipe-meta">
                <span>⏱️ 45 min</span>
                <span>👥 4 servings</span>
                <span>🔥 Spicy</span>
              </div>
            </div>
          </div>

          <div className="recipe-card" onClick={() => openRecipe('ackee-saltfish')}>
            <div className="recipe-image">
              🐟
              <div className="play-overlay">
                <div className="play-button">▶</div>
              </div>
            </div>
            <div className="recipe-info">
              <h3 className="recipe-title">Ackee & Saltfish</h3>
              <p className="recipe-description">
                Jamaica's national dish made the traditional way. Discover the cultural significance 
                and proper technique for this beloved breakfast.
              </p>
              <div className="recipe-meta">
                <span>⏱️ 30 min</span>
                <span>👥 3 servings</span>
                <span>🌟 National Dish</span>
              </div>
            </div>
          </div>

          <div className="recipe-card" onClick={() => openRecipe('curry-goat')}>
            <div className="recipe-image">
              🍛
              <div className="play-overlay">
                <div className="play-button">▶</div>
              </div>
            </div>
            <div className="recipe-info">
              <h3 className="recipe-title">Curry Goat</h3>
              <p className="recipe-description">
                Rich and flavorful curry goat that brings families together. Learn about the 
                Indian influences in Caribbean cuisine.
              </p>
              <div className="recipe-meta">
                <span>⏱️ 2 hours</span>
                <span>👥 6 servings</span>
                <span>🏆 Family Favorite</span>
              </div>
            </div>
          </div>

          <div className="recipe-card" onClick={() => openRecipe('festival')}>
            <div className="recipe-image">
              🥖
              <div className="play-overlay">
                <div className="play-button">▶</div>
              </div>
            </div>
            <div className="recipe-info">
              <h3 className="recipe-title">Festival (Fried Dumplings)</h3>
              <p className="recipe-description">
                Sweet fried dumplings perfect as a side or snack. A staple in every Jamaican 
                kitchen with endless variations to explore.
              </p>
              <div className="recipe-meta">
                <span>⏱️ 25 min</span>
                <span>👥 8 pieces</span>
                <span>🍞 Side Dish</span>
              </div>
            </div>
          </div>

          <div className="recipe-card" onClick={() => openRecipe('plantain-tart')}>
            <div className="recipe-image">
              🥧
              <div className="play-overlay">
                <div className="play-button">▶</div>
              </div>
            </div>
            <div className="recipe-info">
              <h3 className="recipe-title">Sweet Plantain Tart</h3>
              <p className="recipe-description">
                A beloved dessert that showcases the versatility of plantains. Perfect for 
                teaching young cooks about traditional Caribbean ingredients.
              </p>
              <div className="recipe-meta">
                <span>⏱️ 1 hour</span>
                <span>👥 8 slices</span>
                <span>🍰 Dessert</span>
              </div>
            </div>
          </div>

          <div className="recipe-card" onClick={() => openRecipe('rice-peas')}>
            <div className="recipe-image">
              🍚
              <div className="play-overlay">
                <div className="play-button">▶</div>
              </div>
            </div>
            <div className="recipe-info">
              <h3 className="recipe-title">Rice & Peas</h3>
              <p className="recipe-description">
                The perfect accompaniment to any Caribbean meal. Learn the secrets to achieving 
                the perfect coconut rice with kidney beans.
              </p>
              <div className="recipe-meta">
                <span>⏱️ 35 min</span>
                <span>👥 6 servings</span>
                <span>🥥 Coconut Base</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="content-section">
        <div className="about-section">
          <div className="about-content">
            <h2>About Chef Jason</h2>
            <p>
              Growing up in a traditional Jamaican household, I learned that food is more than sustenance—it's culture, 
              history, and love passed down through generations. My mission is to preserve these authentic recipes 
              and inspire young people to connect with their Caribbean heritage through cooking.
            </p>
            <p>
              Each recipe comes with not just ingredients and instructions, but the stories, traditions, and 
              cultural significance that make Caribbean cuisine so special.
            </p>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="community" className="content-section">
        <h2 className="section-title">Why Traditional Caribbean Kitchen?</h2>
        
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎥</div>
            <h3 className="feature-title">Video-to-Recipe Technology</h3>
            <p>Upload your cooking videos and watch them transform into detailed, shareable recipes instantly.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📖</div>
            <h3 className="feature-title">Cultural Storytelling</h3>
            <p>Every recipe includes the history, traditions, and cultural significance behind the dish.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">👥</div>
            <h3 className="feature-title">Youth Inspiration</h3>
            <p>Designed to engage and inspire young people to connect with their Caribbean heritage through cooking.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3 className="feature-title">Easy Sharing</h3>
            <p>Share recipes instantly on WhatsApp, social media, or create beautiful PDFs for family cookbooks.</p>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="content-section">
        <div className="testimonial-section">
          <div className="testimonial">
            "This platform has helped me reconnect with my grandmother's recipes and share them with my children. 
            The cultural stories make cooking feel like preserving family history."
          </div>
          <div className="testimonial-author">- Maria Thompson, Community Member</div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="footer">
        <div className="social-links">
          <div className="social-link">📘</div>
          <div className="social-link">📷</div>
          <div className="social-link">🐦</div>
          <div className="social-link">📺</div>
        </div>
        <p>&copy; 2025 Traditional Caribbean Kitchen. Preserving culture, one recipe at a time.</p>
        <p style={{marginTop: '10px', color: '#666'}}>Built with ❤️ for the Caribbean community</p>
      </footer>
    </div>
  );
};

export default VisionPage;