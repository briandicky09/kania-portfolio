import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Heading from "../ui/Heading";
import { education } from "../../data";

gsap.registerPlugin(ScrollTrigger);

export default function Awards() {
  const cardRef = useRef(null);
  const badgesRef = useRef(null);
  const degreeRef = useRef(null);
  const summaryRef = useRef(null);
  const courseworkRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        cardRef.current,
        { opacity: 0, y: 35 },
        { opacity: 1, y: 0, duration: 1.0, ease: "power4.out" }
      )
        .fromTo(
          badgesRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power4.out" },
          0.25
        )
        .fromTo(
          degreeRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power4.out" },
          0.4
        )
        .fromTo(
          summaryRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power4.out" },
          0.55
        )
        .fromTo(
          courseworkRef.current,
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.65, ease: "power4.out" },
          0.7
        );

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="awards"
      className="my-[10%]"
      aria-label="education and academic background"
    >
      <Heading title="education" />

      <div className="mt-12 max-w-4xl mx-auto">
        <article
          ref={cardRef}
          style={{ opacity: 0 }}
          className="glow-card rounded-2xl border border-secondary-400/20 bg-accent-300 p-8 md:p-12 shadow-sm transition-all duration-300 hover:border-secondary-500/50 hover:shadow-md"
        >
          {/* Timeline & Location Tags */}
          <div ref={badgesRef} style={{ opacity: 0 }} className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-secondary-400/30 bg-secondary-100 px-4 py-1 text-body-4 text-secondary-500 font-medium">
              {education.period}
            </span>
            <span className="rounded-full border border-secondary-400/30 bg-secondary-100 px-4 py-1 text-body-4 text-secondary-400 font-medium">
              {education.location}
            </span>
            <span className="rounded-full bg-secondary-100 border border-secondary-500/30 px-4 py-1 text-body-4 font-bold text-secondary-500">
              GPA: {education.gpa}
            </span>
          </div>

          {/* Degree & Institution */}
          <div ref={degreeRef} style={{ opacity: 0 }} className="mt-6 space-y-1">
            <h3 className="text-2xl md:text-3xl font-semibold text-primary-200">
              {education.degree}
            </h3>
            <p className="text-lg md:text-xl text-secondary-500 font-medium">
              {education.institution}
            </p>
          </div>

          <p
            ref={summaryRef}
            style={{ opacity: 0 }}
            className="mt-4 font-grotesk text-base md:text-lg leading-relaxed text-secondary-300 text-left"
          >
            {education.summary}
          </p>

          {/* Relevant Coursework */}
          <div ref={courseworkRef} style={{ opacity: 0 }} className="mt-8 pt-6 border-t border-secondary-400/15">
            <h4 className="text-body-3 uppercase tracking-wider text-secondary-400 font-semibold mb-3">
              Relevant Coursework
            </h4>
            <div className="flex flex-wrap gap-2">
              {education.coursework.map((course, idx) => (
                <span
                  key={idx}
                  className="rounded-full border border-secondary-400/25 bg-slate-50 px-3.5 py-1 text-body-4 text-secondary-400 hover:text-secondary-600 hover:border-secondary-500/40 transition-colors"
                >
                  {course}
                </span>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
