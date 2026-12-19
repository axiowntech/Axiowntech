// Standard section title on the golden ratio scale: 1.618rem on phones, 2.618rem
// from md, 3.33rem from xl. At xl that is exactly the hero headline (5.388rem)
// divided by 1.618; below that the hero shrinks with the screen, so it is approximate.
export default function SectionHeading({ children, className = "" }) {
  return (
    <h2
      className={`text-phi-1 md:text-phi-2 xl:text-hero-intro-xl font-semibold tracking-[-0.02em] ${className}`}
    >
      {children}
    </h2>
  );
}
