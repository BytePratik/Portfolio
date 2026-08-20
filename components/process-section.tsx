const STEPS = [
  {
    title: "Plan the structure",
    desc: "Map out pages, data, and user flow before writing markup.",
  },
  {
    title: "Build the interface",
    desc: "Lay it out with HTML, CSS, and Bootstrap for a clean, responsive front end.",
  },
  {
    title: "Connect the data",
    desc: "Wire up logic and storage with JavaScript, PHP, SQL, and MySQL.",
  },
  {
    title: "Version and ship",
    desc: "Track changes with Git and push to GitHub as the project grows.",
  },
];

const SKILLS = [
  "HTML",
  "CSS",
  "Bootstrap",
  "JavaScript",
  "PHP",
  "SQL",
  "MySQL",
  "Git",
  "GitHub",
];

const LEARNING = ["Java", "Data Science"];

export default function ProcessSection() {
  return (
    <section id="process" className="section" aria-labelledby="process-heading">
      <div className="section-inner">
        <span className="eyebrow">Process</span>
        <h2 id="process-heading" className="section-heading">
          How I build.
        </h2>
        <p className="section-lede">
          A straightforward path from idea to a working, database-backed
          page.
        </p>

        <ol className="process-list">
          {STEPS.map((step, i) => (
            <li className="process-step" key={step.title}>
              <span className="process-index">{`0${i + 1}`}</span>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
            </li>
          ))}
        </ol>

        <div className="skills-row" aria-label="Technical skills">
          {SKILLS.map((skill) => (
            <span className="skill-tag" key={skill}>
              {skill}
            </span>
          ))}
        </div>

        <div className="learning-block">
          <div className="learning-group">
            <span className="about-meta-label">Currently learning</span>
            <div className="skills-row">
              {LEARNING.map((skill) => (
                <span className="skill-tag skill-tag--learning" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
          <div className="learning-group">
            <span className="about-meta-label">Next goal</span>
            <div className="skills-row">
              <span className="skill-tag skill-tag--goal">
                MERN Stack Developer (MongoDB, Express, React, Node.js)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
