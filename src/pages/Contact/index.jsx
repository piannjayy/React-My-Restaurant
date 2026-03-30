import './Contact.scss';

function Contact() {
  return (
    <div className="contact-page page-container">
      <div className="glass-card">
        <h1>Contact Us</h1>
        <p>Have any questions or suggestions? We'd love to hear from you.</p>
        <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
          <div className="form-group">
            <label>Name</label>
            <input type="text" placeholder="Your Name" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Your Email" />
          </div>
          <div className="form-group">
            <label>Message</label>
            <textarea rows="5" placeholder="Your Message"></textarea>
          </div>
          <button type="submit" className="main-btn">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
