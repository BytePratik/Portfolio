const ITEMS = [
  "Writing cleaner PHP and MySQL queries for real CRUD flows, not just tutorial examples.",
  "Getting more comfortable with Git branching on personal projects instead of committing straight to main.",
  "Practicing responsive layout patterns with Bootstrap and plain CSS across different screen sizes.",
  "Picking up Java and the basics of data science alongside my BCA coursework.",
  "Working toward becoming a MERN stack (MongoDB, Express, React, Node.js) developer.",
];

export default function ExperimentsSection() {
  return (
    <section
      id="experiments"
      className="section"
      aria-labelledby="experiments-heading"
    >
      <div className="section-inner">
        <span className="eyebrow">Experiments</span>
        <h2 id="experiments-heading" className="section-heading">
          What I&rsquo;m working on right now.
        </h2>
        <p className="section-lede">
          Ongoing practice alongside my BCA coursework, not finished
          products.
        </p>

        <div className="experiments-list">
          {ITEMS.map((item) => (
            <div className="experiment-item" key={item}>
              <span className="experiment-mark" aria-hidden="true">
                &mdash;
              </span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
