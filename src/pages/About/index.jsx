import './About.scss';

function About() {
  return (
    <div className="about-page page-container">
      <div className="about-header glass-card">
        <h1>About Dinespot</h1>
        <p>Discover the best culinary experiences worldwide.</p>
      </div>

      <div className="about-content">
        <div className="glass-card feature-card">
          <div className="icon-wrapper">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2v20"></path><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>
          </div>
          <h3>Premium Selection</h3>
          <p>We handpick only the most highly-rated and exquisite restaurants to ensure an unforgettable dining experience.</p>
        </div>
        
        <div className="glass-card feature-card">
          <div className="icon-wrapper">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
          </div>
          <h3>Real-time Updates</h3>
          <p>Get up-to-date information on restaurant operating hours, menus, and special offers.</p>
        </div>

        <div className="glass-card feature-card">
          <div className="icon-wrapper">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
          </div>
          <h3>Community Driven</h3>
          <p>Join thousands of food lovers who share their honest reviews and stunning food photography.</p>
        </div>
      </div>
    </div>
  );
}

export default About;
