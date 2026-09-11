import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { projects, siteConfig } from "../data";
import { Icon } from "@iconify/react";
import { useEffect, useRef, useState } from "react";
import Footer from "./ui/Footer";

// Custom hook for scroll animations
const useScrollAnimation = () => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return { ref, isVisible };
};

const AnimatedSection = ({ children, delay = 0, className = "" }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

const Section = ({ title, children, className = "", delay = 0 }) => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section
      ref={ref}
      className={`mb-16 transition-all duration-700 ease-out ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-2xl font-semibold text-primary-200 font-general">{title}</h2>
      </div>
      <div className="text-secondary-400 leading-relaxed font-grotesk">{children}</div>
    </section>
  );
};

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug) || projects[0];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return (
      <div className="min-h-screen bg-accent-400 flex flex-col items-center justify-center text-primary-200">
        <h1 className="text-3xl font-bold mb-4">Project Not Found</h1>
        <Link to="/" className="button">
          Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-primary-200 selection:bg-secondary-500 selection:text-white">
      <Helmet>
        <title>{`${project.name} — ${siteConfig.name}`}</title>
        <meta name="description" content={project.description} />
      </Helmet>

      {/* Navigation Bar */}
      <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-accent-400/80 border-b border-secondary-400/10">
        <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
          <Link
            to="/#works"
            className="group flex items-center gap-2 text-secondary-400 hover:text-primary-200 transition-colors"
          >
            <Icon
              icon="ph:arrow-left"
              className="text-lg transition-transform group-hover:-translate-x-1"
            />
            <span className="font-grotesk text-body-3">Back to Projects</span>
          </Link>
          <span className="text-secondary-600 text-body-4 font-mono">
            {project.year} · Case Study
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-5 pt-32 pb-24">
        {/* Project Header */}
        <AnimatedSection className="mb-14">
          <div className="flex flex-wrap gap-2 mb-4">
            <span className="rounded-full border border-secondary-600/70 px-3.5 py-1 text-body-4 text-secondary-500">
              {project.type}
            </span>
            <span className="rounded-full bg-secondary-400/10 border border-secondary-400/20 px-3.5 py-1 text-body-4 font-medium text-primary-300">
              {project.role}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-6xl font-bold font-general tracking-tight text-primary-200 mb-4">
            {project.name}
          </h1>
          <p className="text-xl sm:text-2xl text-secondary-400 font-light max-w-3xl mb-8">
            {project.tagline}
          </p>

          {/* Quick Info Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 rounded-2xl bg-white border border-secondary-400/20 shadow-sm mb-10">
            <div>
              <p className="text-secondary-400 text-body-4 uppercase tracking-wider mb-1">Role</p>
              <p className="text-body-2 font-medium text-primary-200">{project.role}</p>
            </div>
            <div>
              <p className="text-secondary-400 text-body-4 uppercase tracking-wider mb-1">Team</p>
              <p className="text-body-2 font-medium text-primary-200">{project.team}</p>
            </div>
            <div>
              <p className="text-secondary-400 text-body-4 uppercase tracking-wider mb-1">Platform</p>
              <p className="text-body-2 font-medium text-primary-200">{project.platform}</p>
            </div>
            <div>
              <p className="text-secondary-400 text-body-4 uppercase tracking-wider mb-1">Status</p>
              <p className="text-body-2 font-medium text-primary-200">{project.status}</p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="flex flex-wrap gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="button inline-flex items-center gap-2 border border-secondary-400/30 hover:border-secondary-400"
              >
                <Icon icon="ph:github-logo" width={20} />
                <span>View Source on GitHub</span>
              </a>
            )}
          </div>
        </AnimatedSection>

        {/* Primary Project Visual (Dashboard) */}
        <AnimatedSection delay={150} className="mb-16">
          <div className="rounded-2xl overflow-hidden border border-secondary-400/10 shadow-2xl">
            <img
              src={project.image}
              alt={`${project.name} Dashboard`}
              className="w-full h-auto object-cover"
              loading="eager"
            />
          </div>
        </AnimatedSection>

        {/* TL;DR Summary Cards */}
        {project.tldr && (
          <Section title="Overview & Impact" delay={200}>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-white border border-secondary-400/20 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-500 mb-2">
                  What was built
                </h3>
                <p className="text-body-2 text-primary-200">{project.tldr.what}</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-secondary-400/20 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-500 mb-2">
                  Engineering Challenge
                </h3>
                <p className="text-body-2 text-primary-200">{project.tldr.challenge}</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-secondary-400/20 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-500 mb-2">
                  Outcome Delivered
                </h3>
                <p className="text-body-2 text-primary-200">{project.tldr.outcome}</p>
              </div>
              <div className="p-6 rounded-2xl bg-white border border-secondary-400/20 shadow-sm">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-secondary-500 mb-2">
                  Why it matters
                </h3>
                <p className="text-body-2 text-primary-200">{project.tldr.whyItMatters}</p>
              </div>
            </div>
          </Section>
        )}

        {/* Problem Statement */}
        {project.problem && (
          <Section title="The Problem" delay={250}>
            <p className="text-body-1 mb-6 text-secondary-300 text-left">{project.problem.intro}</p>
            <ul className="space-y-3 mb-6">
              {project.problem.points.map((pt, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <Icon icon="ph:check-circle" className="text-secondary-500 mt-1 shrink-0" width={18} />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="p-5 rounded-xl border border-secondary-400/20 bg-accent-300/30">
              <p className="text-body-2 text-primary-200">
                <strong className="text-secondary-400">Core Insight:</strong> {project.problem.coreInsight}
              </p>
            </div>
          </Section>
        )}

        {/* System Overview Steps */}
        {project.systemOverview && (
          <Section title="System Architecture & Flow" delay={300}>
            <p className="text-body-1 mb-6 text-secondary-300 text-left">{project.systemOverview.intro}</p>
            <div className="space-y-4">
              {project.systemOverview.steps.map((step, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl border border-secondary-400/10 bg-accent-300/20 flex gap-4 items-start"
                >
                  <span className="font-mono text-secondary-600 font-bold text-lg shrink-0">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-primary-200 mb-1">{step.title}</h3>
                    <p className="text-body-2 text-secondary-400">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Secondary Visual (Login Screen) */}
        {project.secondaryImage && (
          <AnimatedSection delay={350} className="mb-16">
            <div className="rounded-2xl overflow-hidden border border-secondary-400/10 shadow-xl">
              <img
                src={project.secondaryImage}
                alt={`${project.name} Login Screen`}
                className="w-full h-auto object-cover"
                loading="lazy"
              />
            </div>
          </AnimatedSection>
        )}

        {/* Technical Decisions */}
        {project.technicalDecisions && (
          <Section title="Key Technical Decisions" delay={400}>
            <div className="space-y-8">
              {project.technicalDecisions.map((dec, idx) => (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-secondary-400/10 bg-accent-300/20"
                >
                  <h3 className="text-xl font-semibold text-primary-200 mb-3">{dec.title}</h3>
                  <ul className="space-y-2 mb-4">
                    {dec.points.map((pt, pidx) => (
                      <li key={pidx} className="flex items-start gap-2.5 text-body-2 text-secondary-400">
                        <span className="text-secondary-600 mt-1">•</span>
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="pt-3 border-t border-secondary-400/10 text-body-3 text-secondary-400">
                    <span className="font-semibold text-primary-300">Outcome: </span>
                    {dec.outcome}
                  </div>
                </div>
              ))}
            </div>
          </Section>
        )}

        {/* Bottom CTA */}
        <AnimatedSection delay={450} className="mt-20 text-center p-12 rounded-3xl border border-secondary-400/10 bg-accent-300/20">
          <h2 className="text-2xl sm:text-3xl font-bold text-primary-200 mb-4 font-general">
            Explore the Implementation
          </h2>
          <p className="text-secondary-400 max-w-xl mx-auto mb-8 font-grotesk text-body-1">
            Review the complete codebase, SQL schemas, and module contributions on GitHub.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="button inline-flex items-center gap-2 border border-secondary-400/30 hover:border-secondary-400"
            >
              <Icon icon="ph:github-logo" width={20} />
              <span>Open GitHub Repository</span>
            </a>
          </div>
        </AnimatedSection>
      </main>

      <Footer />
    </div>
  );
}
