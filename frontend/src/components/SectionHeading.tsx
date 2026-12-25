interface SectionHeadingProps {
  id: string; // heading id, referenced by the section's aria-labelledby
  title: string;
}

export default function SectionHeading({ id, title }: SectionHeadingProps) {
  return (
    <h2
      id={id}
      className="m-0 mb-6 text-[clamp(1.5rem,1.2rem+0.8vw,1.75rem)] leading-tight font-semibold lg:sticky lg:top-8 lg:mb-0 lg:self-start"
    >
      {title}
    </h2>
  );
}
