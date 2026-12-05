"use client";

// moves the CSS spotlight to the pointer
const follow = (event) => {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
};

export default function ProjectCard({ project, number }) {
  return (
    <article onPointerMove={follow} className="reveal card spotlight starfield orbit flex flex-col">
      <p className="label flex justify-between gap-3">
        <span aria-hidden="true">Mission {String(number).padStart(2, "0")}</span>
        <span className="rounded-full bg-bg/80 px-2">{project.year}</span>
      </p>
      <h3 className="mt-3 text-xl font-semibold tracking-tight text-accent">{project.title}</h3>
      <dl className="mt-5 space-y-4 text-sm">
        {["problem", "approach", "result"].filter((key) => project[key]).map((key) => (
          <div key={key}>
            <dt className="label">{key}</dt>
            <dd className="mt-1 leading-relaxed text-muted">{project[key]}</dd>
          </div>
        ))}
      </dl>
      {project.stack?.length > 0 && (
        <ul aria-label="Stack" className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((tech, index) => (
            <li key={index} className="tag">{tech}</li>
          ))}
        </ul>
      )}
      {project.link?.href && (
        <p className="mt-auto pt-5 text-sm">
          <a href={project.link.href} target="_blank" rel="noreferrer" className="link">
            {project.link.label || "Open"} <span aria-hidden="true" className="arrow">→</span>
          </a>
        </p>
      )}
    </article>
  );
}
