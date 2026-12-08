import Link from "next/link";

export function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-heading">
      <div className="about-inner">
        <p className="eyebrow about-eyebrow">ABOUT VACATION TOGETHER</p>
        <div className="about-copy">
          <h2 id="about-heading">Better trips begin together.</h2>
          <p>
            Group travel should start with the people going on the trip. Bring everyone&apos;s
            dates, budget, and interests into one shared plan, then find a direction that
            feels right for the whole group.
          </p>
          <Link className="text-link" href="/login">
            START PLANNING
          </Link>
        </div>
      </div>
    </section>
  );
}
