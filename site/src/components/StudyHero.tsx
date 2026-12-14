type Props = {
  id: string;
  eyebrow: string;
  title: string;
  leads: string[];
};

export function StudyHero({ id, eyebrow, title, leads }: Props) {
  return (
    <section
      id={id}
      className="site-hero-full page-section"
      tabIndex={-1}
      aria-labelledby={`${id}-title`}
    >
      <div className="shell-inner">
        <p className="hero-eyebrow">{eyebrow}</p>
        <h1 id={`${id}-title`}>{title}</h1>
        {leads.map((text) => (
          <p key={text} className="lead prose hero-lead">
            {text}
          </p>
        ))}
      </div>
    </section>
  );
}