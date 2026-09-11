import { useEffect, useRef, useState } from "react";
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
            <h3 className="text-xl md:text-2xl font-bold leading-tight text-primary-200">
              {item.organization || item.company}
            </h3>
            {item.institution && (
              <div className="mt-1.5 flex items-center">
                <span className="inline-flex items-center text-xs font-semibold text-secondary-500 bg-secondary-100/90 border border-secondary-400/20 px-2.5 py-0.5 rounded-full">
                  {item.institution}
                </span>
              </div>
            )}
          </div>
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
  const [activeMilestone, setActiveMilestone] = useState(0);
  const [isFullRoadmap, setIsFullRoadmap] = useState(false);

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
            duration: 0.9,
            ease: "power3.out",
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

  const currentItem = experience[activeMilestone];

  return (
    <section
      id="experience"
      className="my-[10%]"
      aria-label="work and leadership experience"
    >
      <Heading title="experience" />

      {/* MOBILE VIEW: Interactive Space-Efficient Roadmap (Prevents excessive scrolling) */}
      <div className="mt-8 md:hidden">
        {/* Roadmap Milestone Stepper Track */}
        <div className="relative flex items-center justify-between mb-8 px-3">
          {/* Track Line Base */}
          <div className="absolute left-8 right-8 top-[18px] h-0.5 bg-secondary-400/20 z-0" />
          {/* Active Track Progress Fill */}
          <div
            className="absolute left-8 top-[18px] h-0.5 bg-secondary-500 transition-all duration-500 ease-out z-0"
            style={{
              width: `${(activeMilestone / (experience.length - 1)) * 78}%`,
            }}
          />

          {experience.map((item, index) => {
            const isActive = activeMilestone === index;
            const isPassed = activeMilestone >= index;
            return (
              <button
                key={index}
                onClick={() => {
                  setActiveMilestone(index);
                  setIsFullRoadmap(false);
                }}
                className="relative z-10 flex flex-col items-center group focus:outline-none"
                aria-label={`Milestone 0${index + 1}: ${item.organization || item.company}`}
              >
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center font-mono text-xs font-bold transition-all duration-300 ${
                    isActive
                      ? "bg-secondary-500 text-white ring-4 ring-[#eeebe6] shadow-md scale-110"
                      : isPassed
                      ? "bg-secondary-500/85 text-white ring-2 ring-[#eeebe6]"
                      : "bg-accent-300 text-secondary-400 border border-secondary-400/30"
                  }`}
                >
                  0{index + 1}
                </div>
                <span
                  className={`mt-2 text-[0.7rem] font-grotesk tracking-tight max-w-[90px] truncate text-center transition-colors ${
                    isActive ? "text-primary-200 font-bold" : "text-secondary-400 font-medium"
                  }`}
                >
                  {item.organization || item.company}
                </span>
              </button>
            );
          })}
        </div>

        {/* View Mode Toggle: Single Roadmap Milestone vs Vertical Timeline */}
        <div className="flex justify-between items-center mb-4 px-1 text-xs">
          <span className="font-mono text-secondary-400 tracking-wider uppercase text-[0.7rem]">
            Milestone 0{activeMilestone + 1} of 0{experience.length}
          </span>
          <button
            onClick={() => setIsFullRoadmap(!isFullRoadmap)}
            className="text-secondary-500 hover:text-secondary-600 font-medium underline underline-offset-2 transition-colors"
          >
            {isFullRoadmap ? "Compact View" : "View All Timeline"}
          </button>
        </div>

        {/* Option A: Focused Active Milestone Card (Default - Saves vertical space) */}
        {!isFullRoadmap ? (
          <div className="relative overflow-hidden rounded-2xl border border-secondary-400/25 bg-accent-300 p-5 shadow-sm transition-all duration-300">
            <div className="mb-3">
              <span className="inline-block rounded-full border border-secondary-400/30 bg-secondary-100 px-3 py-1 text-xs text-secondary-500 font-medium">
                {currentItem.period}
              </span>
            </div>

            <h3 className="text-xl font-bold leading-snug text-primary-200">
              {currentItem.organization || currentItem.company}
            </h3>
            {currentItem.institution && (
              <div className="mt-1 flex items-center">
                <span className="inline-flex items-center text-xs font-semibold text-secondary-500 bg-secondary-100/90 border border-secondary-400/20 px-2.5 py-0.5 rounded-full">
                  {currentItem.institution}
                </span>
              </div>
            )}
            <p className="text-base font-semibold text-secondary-600 mt-2">
              {currentItem.role}
            </p>

            <div className="my-4 h-px bg-secondary-400/15" />

            <p className="text-sm font-grotesk leading-relaxed text-secondary-300 text-left">
              {currentItem.description}
            </p>

            {/* Factual Metrics Anchors */}
            {currentItem.metrics && currentItem.metrics.length > 0 && (
              <div className="mt-4 pt-3 border-t border-secondary-400/15 grid grid-cols-2 gap-3">
                {currentItem.metrics.map((metric, idx) => (
                  <MetricBadge key={idx} value={metric.value} label={metric.label} />
                ))}
              </div>
            )}

            {/* Skills Pills */}
            <div className="mt-4 flex flex-wrap gap-1.5 pt-2">
              {currentItem.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-secondary-400/20 bg-slate-50 px-2.5 py-0.5 text-xs text-secondary-400"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Stepper Navigation Buttons */}
            <div className="mt-6 pt-4 border-t border-secondary-400/15 flex items-center justify-between">
              <button
                onClick={() => setActiveMilestone((prev) => Math.max(0, prev - 1))}
                disabled={activeMilestone === 0}
                className="px-3.5 py-1.5 rounded-full border border-secondary-400/30 text-xs font-semibold text-secondary-400 disabled:opacity-40 disabled:pointer-events-none hover:bg-secondary-100 transition-colors"
              >
                ← Previous
              </button>
              <div className="flex gap-1">
                {experience.map((_, idx) => (
                  <span
                    key={idx}
                    onClick={() => setActiveMilestone(idx)}
                    className={`h-1.5 rounded-full transition-all cursor-pointer ${
                      activeMilestone === idx ? "w-5 bg-secondary-500" : "w-1.5 bg-secondary-400/30"
                    }`}
                  />
                ))}
              </div>
              <button
                onClick={() =>
                  setActiveMilestone((prev) => Math.min(experience.length - 1, prev + 1))
                }
                disabled={activeMilestone === experience.length - 1}
                className="px-3.5 py-1.5 rounded-full bg-secondary-500 text-white text-xs font-semibold disabled:opacity-40 disabled:pointer-events-none hover:bg-secondary-600 transition-colors shadow-sm"
              >
                Next →
              </button>
            </div>
          </div>
        ) : (
          /* Option B: Connected Vertical Roadmap Spine with all 3 milestones */
          <div className="relative pl-6 space-y-6">
            <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-secondary-500 via-secondary-500/50 to-secondary-400/20" />
            {experience.map((item, idx) => (
              <div key={idx} className="relative">
                {/* Node on vertical line */}
                <div className="absolute -left-[23px] top-4 w-5 h-5 rounded-full bg-secondary-500 ring-4 ring-[#eeebe6] flex items-center justify-center text-[0.65rem] font-mono text-white font-bold">
                  {idx + 1}
                </div>
                <div className="rounded-2xl border border-secondary-400/20 bg-accent-300 p-4 shadow-sm">
                  <div className="mb-1.5">
                    <span className="text-xs font-medium text-secondary-500 bg-secondary-100 px-2 py-0.5 rounded-full border border-secondary-400/20">
                      {item.period}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-primary-200 leading-snug">
                    {item.organization || item.company}
                  </h4>
                  {item.institution && (
                    <div className="mt-1 flex items-center">
                      <span className="inline-flex items-center text-[0.7rem] font-semibold text-secondary-500 bg-secondary-100/90 border border-secondary-400/20 px-2 py-0.5 rounded-full">
                        {item.institution}
                      </span>
                    </div>
                  )}
                  <p className="text-xs font-semibold text-secondary-600 mt-1">
                    {item.role}
                  </p>
                  <p className="text-xs text-secondary-300 mt-2 leading-relaxed">
                    {item.description}
                  </p>
                  {item.metrics && item.metrics.length > 0 && (
                    <div className="mt-3 pt-2 border-t border-secondary-400/10 grid grid-cols-2 gap-2">
                      {item.metrics.map((m, mIdx) => (
                        <div key={mIdx} className="flex flex-col">
                          <span className="font-bold text-sm text-primary-200">{m.value}</span>
                          <span className="text-[0.65rem] text-secondary-400 uppercase tracking-wider">{m.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* DESKTOP VIEW: Preserved 2-Column Grid Layout */}
      <div className="mt-12 hidden md:grid md:grid-cols-2 gap-6">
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
