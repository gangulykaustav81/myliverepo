import './App.css';

function App() {
  return (
    <div className="App">
      {/* Navigation */}
      <nav className="navbar">
        <div className="nav-container">
          <h1 className="nav-logo">WanderTales</h1>
          <ul className="nav-menu">
            <li><a href="#home">Home</a></li>
            <li><a href="#destinations">Destinations</a></li>
            <li><a href="#blog">Blog</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <h1 className="hero-title">Discover the Magic of Ooty</h1>
          <p className="hero-subtitle">
            Queen of Hill Stations | Nilgiri Mountains | Tamil Nadu
          </p>
          <p className="hero-description">
            Experience the breathtaking beauty of Ooty - from misty mountains and lush tea gardens 
            to charming colonial architecture and the famous toy train journey.
          </p>
          <button className="cta-button">Start Your Journey</button>
        </div>
        <div className="hero-image">
          <div className="image-placeholder">
            🏔️ Ooty Landscape
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why Visit Ooty?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🚂</div>
              <h3>Nilgiri Mountain Railway</h3>
              <p>Experience the UNESCO World Heritage toy train through stunning mountain landscapes</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌿</div>
              <h3>Tea Gardens</h3>
              <p>Walk through endless green tea plantations and learn about tea processing</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏞️</div>
              <h3>Ooty Lake</h3>
              <p>Enjoy boating in the serene artificial lake surrounded by eucalyptus trees</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🌺</div>
              <h3>Botanical Gardens</h3>
              <p>Explore 55 acres of rare plants, flowers, and the famous fossil tree trunk</p>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="blog-preview">
        <div className="container">
          <h2 className="section-title">Latest Travel Stories</h2>
          <div className="blog-grid">
            <article className="blog-card">
              <div className="blog-image">📸</div>
              <div className="blog-content">
                <h3>10 Must-Visit Places in Ooty</h3>
                <p>From Doddabetta Peak to Rose Garden, discover the top attractions...</p>
                <span className="read-more">Read More →</span>
              </div>
            </article>
            <article className="blog-card">
              <div className="blog-image">🍃</div>
              <div className="blog-content">
                <h3>Best Time to Visit Ooty</h3>
                <p>Planning your trip? Here's everything you need to know about seasons...</p>
                <span className="read-more">Read More →</span>
              </div>
            </article>
            <article className="blog-card">
              <div className="blog-image">🏨</div>
              <div className="blog-content">
                <h3>Where to Stay in Ooty</h3>
                <p>From luxury resorts to budget homestays, find your perfect accommodation...</p>
                <span className="read-more">Read More →</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>WanderTales</h3>
              <p>Discover amazing travel destinations and create unforgettable memories.</p>
            </div>
            <div className="footer-section">
              <h4>Quick Links</h4>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#destinations">Destinations</a></li>
                <li><a href="#blog">Blog</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <div className="social-links">
                <span>📘 Facebook</span>
                <span>📷 Instagram</span>
                <span>🐦 Twitter</span>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 WanderTales. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
