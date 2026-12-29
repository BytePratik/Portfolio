export default function AboutSection() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="section-inner">
        <span className="eyebrow">About</span>
        <h2 id="about-heading" className="section-heading">
          A BCA student building his way into web development.
        </h2>
        <p className="section-lede">
          I&rsquo;m Pratik Singh, a Bachelor of Computer Applications student
          based in Varanasi, Uttar Pradesh. I enjoy building practical web
          applications, solving programming problems, and working with
          databases. I&rsquo;m currently expanding into Java and data
          science, and working toward becoming a <b>MERN stack developer </b>,
          while looking for a web or software development internship to
          gain real-world experience.
        </p>

        <div className="about-meta">
          <div className="about-meta-item">
            <span className="about-meta-label">Role</span>
            <span className="about-meta-value">
              BCA Student &middot; Web Developer
            </span>
          </div>
          <div className="about-meta-item">
            <span className="about-meta-label">Education</span>
            <span className="about-meta-value">
              Bachelor of Computer Applications (BCA)
            </span>
          </div>
          <div className="about-meta-item">
            <span className="about-meta-label">Location</span>
            <span className="about-meta-value">Varanasi, Uttar Pradesh, India</span>
          </div>
          <div className="about-meta-item">
            <span className="about-meta-label">Looking for</span>
            <span className="about-meta-value">
              Web / Software Development Internship
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
