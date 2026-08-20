export default function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="footer-inner">
        <div>
          <span className="footer-status">Open to internships</span>
          <h2 className="footer-heading">Let&rsquo;s build something practical together.</h2>
          <a
            className="explore-btn"
            href="mailto:singhpratik20814@gmail.com"
            target="_blank"
            rel="noreferrer"
          >
            Email me
          </a>
          <p className="footer-meta">
            Pratik Singh &middot; Varanasi, Uttar Pradesh, India
          </p>
        </div>

        <nav className="footer-links" aria-label="Contact">
          <a
            className="footer-link"
            href="mailto:singhpratik20814@gmail.com"
            target="_blank"
            rel="noreferrer"
          >
            singhpratik20814@gmail.com
          </a>
          <a className="footer-link" href="tel:+916387158175">
            +91 63871 58175
          </a>
          <a
            className="footer-link"
            href="https://linkedin.com/in/pratik-singh-024015424"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>
          <a
            className="footer-link"
            href="https://github.com/BytePratik"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
