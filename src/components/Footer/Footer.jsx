import './Footer.scss';

function Footer() {
  return (
    <footer className="footer-component">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>Dinespot</h2>
          <p>Discover the best culinary experiences worldwide.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>
        <div className="footer-social">
          <h4>Follow Us</h4>
          <div className="social-icons">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
            <a href="https://instagram.com/alviananw" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Dinespot. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
