import { useEffect, useRef } from "react";
import profileImg from "/src/assets/images/profile.webp";
import { ScrollTrigger } from "gsap/all";
import { gsap } from "gsap";
import Heading from "../ui/Heading";

export default function About() {
  const profile = useRef(null);
  const aboutSection = useRef(null);
  const heading = useRef(null);
  const body = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Profile Image entrance
      if (profile.current) {
        gsap.fromTo(
          profile.current,
          { opacity: 0, y: 30, scale: 0.96 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1.0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: profile.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Heading entrance - triggers directly on heading so mobile users see it animate
      if (heading.current) {
        gsap.fromTo(
          heading.current,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: heading.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      // Body paragraphs entrance - triggers when body enters view
      if (body.current) {
        gsap.fromTo(
          body.current,
          { opacity: 0, y: 35 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            delay: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: body.current,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={aboutSection} id="about" className="my-[8%]" aria-label="about me">
      <Heading title="about me" />
      <div className="mt-12 flex flex-col items-start gap-10 md:flex-row lg:gap-14">
        {/* Sticky Editorial Portrait */}
        <div className="top-28 overflow-hidden rounded-2xl border border-slate-200 md:sticky md:w-1/2 shadow-xl bg-white">
          <img
            ref={profile}
            loading="lazy"
            className="aspect-[4/5] h-auto w-full rounded-2xl object-cover object-center transition-all duration-700 ease-in-out"
            src={profileImg}
            width="600"
            height="750"
            alt="Portrait of Kanianata Fahlevy Nainggolan"
          />
        </div>

        {/* Editorial Text */}
        <div className="top-20 md:sticky md:top-28 lg:top-32 md:w-1/2">
          <div className="w-full space-y-6">
            <h3
              ref={heading}
              className="translate-y-10 text-2xl sm:text-4xl 2xl:text-5xl font-bold leading-tight opacity-0 text-primary-200"
            >
              Fullstack Web Developer building practical web applications with a growing focus on Data & AI.
            </h3>

            <div
              ref={body}
              className="translate-y-10 space-y-5 text-base sm:text-lg 2xl:text-xl text-secondary-300 opacity-0 leading-relaxed font-grotesk text-left"
            >
              <p>
                Fifth-semester Informatics undergraduate at{" "}
                <span className="text-primary-200 font-semibold">
                  UPN "Veteran" Jawa Timur
                </span>{" "}
                with hands-on, project-based fullstack web development experience.
              </p>
              <p>
                My technical foundation is grounded in{" "}
                <span className="text-primary-200 font-semibold">
                  PHP, Laravel, MySQL, MVC architecture, and CRUD operations
                </span>
                . I focus on creating structured relational databases, defensive PDO prepared statements, and clean frontend-backend integration.
              </p>
              <p>
                Currently expanding technical depth into{" "}
                <span className="text-primary-200 font-semibold">
                  Data Science, Natural Language Processing (NLP), Large Language Models (LLMs), and Generative AI
                </span>
                .
              </p>
              <p className="text-secondary-400">
                Beyond code, I combine technical execution with active organizational stewardship — managing finances, coordinating vendors, and leading logistics across university student bodies.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
