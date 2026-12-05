export default function Section({ id, number, title, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 border-t border-line py-16 sm:py-20">
      <div className="reveal">
        <p aria-hidden="true" className="label mb-2">{number}</p>
        <h2 id={`${id}-title`} className="mb-10 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      </div>
      {children}
    </section>
  );
}
