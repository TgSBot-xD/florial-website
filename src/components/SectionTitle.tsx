type SectionTitleProps = {
  number: string;
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionTitle({ number, eyebrow, title, description }: SectionTitleProps) {
  return (
    <div className="section-title">
      <p className="section-kicker">
        <span>{number}</span>
        {eyebrow}
      </p>
      <h2>{title}</h2>
      {description ? <p className="section-description">{description}</p> : null}
    </div>
  );
}
