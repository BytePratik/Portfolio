const PROJECTS = [
  {
    title: "E-Commerce Website",
    desc: "A CRUD-driven storefront: adding, editing, listing, and removing products against a live database.",
  },
  {
    title: "Library Management System",
    desc: "Tracks books, members, and issue/return records so a librarian can manage a catalog without paper logs.",
  },
  {
    title: "Tours & Travels Project",
    desc: "A booking-style site for browsing packages and destinations and submitting travel enquiries.",
  },
];

export default function WorkSection() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="section-inner">
        <span className="eyebrow">Work</span>
        <h2 id="work-heading" className="section-heading">
          Selected projects.
        </h2>
        <p className="section-lede">
          Practical builds from my BCA coursework and self-study, all put
          together with the core web stack below.
        </p>

        <div className="project-grid">
          {PROJECTS.map((project) => (
            <article className="project-card" key={project.title}>
              <h3 className="project-title">{project.title}</h3>
              <p className="project-desc">{project.desc}</p>
              <p className="project-stack">
                HTML &middot; CSS &middot; Bootstrap &middot; JavaScript
                &middot; PHP &middot; MySQL
              </p>
            </article>
          ))}
        </div>

        <p className="work-footnote">
          More code, including these projects, lives on my GitHub.
          <a
            href="https://github.com/BytePratik"
            target="_blank"
            rel="noreferrer"
          >
            github.com/BytePratik
          </a>
        </p>
      </div>
    </section>
  );
}
