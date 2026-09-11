import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Heading from "../ui/Heading";
import { experience } from "../../data";

gsap.registerPlugin(ScrollTrigger);

function MetricBadge({ value, label }) {
  return (
    <div className="flex flex-col">
      <span className="font-general font-bold text-2xl md:text-3xl text-primary-200 tracking-tight">
        {value}
      </span>
      <span className="font-grotesk text-body-4 text-secondary-400 uppercase tracking-wider mt-0.5">
        {label}
      </span>
    </div>
  );
}

function ExperienceCard({ item, cardRef, isFeatured = false }) {
  return (
    <div
      ref={cardRef}
      style={{ opacity: 0 }}
      className={`glow-card flex h-full flex-col justify-between rounded-2xl border border-secondary-400/20 bg-accent-300 p-6 md:p-8 shadow-sm transition-all duration-300 hover:border-secondary-500/50 hover:shadow-md ${isFeatured ? "md:col-span-2 bg-gradient-to-br from-white to-secondary-100/60" : ""
        }`}
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <span className="inline-block rounded-full border border-secondary-400/30 bg-secondary-100 px-3.5 py-1 text-body-4 text-secondary-500 font-medium mb-2">
              {item.period}
            </span>
            <h3 className="text-xl md:text-2xl font-semibold leading-tight text-primary-200">
              {item.company}
            </h3>
          </div>
          {item.highlight && (
            <span className="rounded-full bg-secondary-100 border border-secondary-500/30 px-3.5 py-1 text-body-4 font-semibold text-secondary-500">
              {item.highlight}
            </span>
          )}
        </div>

        <div className="my-5 h-px bg-secondary-400/15" />

        <p className="text-lg font-medium text-secondary-600">{item.role}</p>
        <p className="mt-3 font-grotesk text-base md:text-lg leading-relaxed text-secondary-300 text-left">
          {item.description}
        </p>

        {/* Factual Metrics Anchors */}
        {item.metrics && item.metrics.length > 0 && (
          <div className="mt-6 pt-5 border-t border-secondary-400/15 grid grid-cols-2 gap-4">
            {item.metrics.map((metric, idx) => (
              <MetricBadge key={idx} value={metric.value} label={metric.label} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-2 pt-4">
        {item.skills.map((skill) => (
          <span
            key={skill}
            className="rounded-full border border-secondary-400/25 bg-slate-50 px-3 py-1 text-body-4 text-secondary-400 hover:text-secondary-600 hover:border-secondary-500/40 transition-colors"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Experience() {
  const cardRefs = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((el) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 0.85,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      ScrollTrigger.refresh();
    });
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="experience"
      className="my-[10%]"
      aria-label="work and leadership experience"
    >
      <Heading title="experience" />

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* HIMATIFA Economy Creative - Featured Wide Card */}
        <ExperienceCard
          item={experience[0]}
          cardRef={(el) => (cardRefs.current[0] = el)}
          isFeatured={true}
        />

        {/* OK HIJAK 2025 Vice Chair */}
        <ExperienceCard
          item={experience[1]}
          cardRef={(el) => (cardRefs.current[1] = el)}
        />

        {/* MOSAIK 2026 Event Manager & MC */}
        <ExperienceCard
          item={experience[2]}
          cardRef={(el) => (cardRefs.current[2] = el)}
        />
      </div>
    </section>
  );
}
