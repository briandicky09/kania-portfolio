import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Icon } from "@iconify/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "../../data";
import Heading from "../ui/Heading";

gsap.registerPlugin(ScrollTrigger);

export default function Works() {
  const project = projects[0];
  const articleRef = useRef(null);
  const imgRef = useRef(null);
  const badgesRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const tagsRef = useRef(null);
  const ctaRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: articleRef.current,
          start: "top 82%",
          toggleActions: "play none none none",
        },
      });

      tl.fromTo(
        imgRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.9, ease: "power4.out" }
      )
        .fromTo(
          badgesRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.75, ease: "power4.out" },
          "-=0.5"
        )
        .fromTo(
          titleRef.current,
          { opacity: 0, y: 22 },
          { opacity: 1, y: 0, duration: 0.85, ease: "power4.out" },
          "-=0.45"
        )
        .fromTo(
          descRef.current,
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, duration: 0.8, ease: "power4.out" },
          "-=0.45"
        )
        .fromTo(
          tagsRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power4.out" },
          "-=0.4"
        )
        .fromTo(
          ctaRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.7, ease: "power4.out" },
          "-=0.35"
        );

      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="works"
      className="overflow-hidden my-16 md:my-24"
      aria-label="projects"
    >
      <Heading title="projects" />

      <div className="mt-12 mx-auto max-w-3xl xl:max-w-[56rem]">
        {project && (
          <article
            ref={articleRef}
            className="group relative rounded-2xl border border-accent-100 bg-accent-300 p-4 shadow-sm transition-all duration-500 hover:border-secondary-500/50 hover:shadow-md md:p-6 xl:p-7"
          >
            {/* Project Visual Preview */}
            <div ref={imgRef} style={{ opacity: 0 }}>
              <Link
                to={`/projects/${project.slug}`}
                aria-label={`View project case study: ${project.name}`}
                className="img block w-full overflow-hidden rounded-xl border border-accent-100 cursor-pointer shadow-sm bg-accent-200"
              >
                <img
                  className="w-full aspect-[816/373] object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  src={project.image}
                  alt={`${project.name} Login Screen`}
                  width="816"
                  height="373"
                  loading="eager"
                />
              </Link>
            </div>

            {/* Metadata and Description */}
            <div className="mt-5 space-y-4 md:mt-6 md:space-y-5">
              <div ref={badgesRef} style={{ opacity: 0 }} className="flex flex-wrap items-center gap-2 md:gap-3">
                <span className="rounded-full border border-secondary-400/30 bg-secondary-100 px-3 py-1 text-[0.7rem] md:text-body-4 text-secondary-500 font-medium">
                  {project.year}
                </span>
                <span className="rounded-full border border-secondary-400/30 bg-secondary-100 px-3 py-1 text-[0.7rem] md:text-body-4 text-secondary-400 font-medium">
                  {project.team}
                </span>
                <span className="rounded-full bg-secondary-100 border border-secondary-500/30 px-3 py-1 text-[0.7rem] md:text-body-4 font-semibold text-secondary-500">
                  {project.role}
                </span>
              </div>

              <div ref={titleRef} style={{ opacity: 0 }} className="space-y-1.5">
                <h3 className="text-xl font-bold uppercase text-primary-200 md:text-2xl xl:text-3xl">
                  {project.name}
                </h3>
                <p className="text-sm font-medium text-secondary-500 md:text-base">
                  {project.tagline}
                </p>
              </div>

              <p
                ref={descRef}
                style={{ opacity: 0 }}
                className="text-sm leading-relaxed text-secondary-300 font-grotesk text-left md:text-base"
              >
                {project.description}
              </p>

              {/* Technologies Applied */}
              <div ref={tagsRef} style={{ opacity: 0 }} className="flex flex-wrap gap-2 pt-1">
                {project.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-full border border-secondary-400/25 bg-accent-200 px-3 py-1 text-[0.7rem] text-secondary-400 hover:text-secondary-600 hover:border-secondary-500/40 transition-colors md:text-body-4"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              {/* CTAs */}
              <div ref={ctaRef} style={{ opacity: 0 }} className="pt-3 flex flex-wrap items-center gap-3 md:gap-4">
                <Link
                  to={`/projects/${project.slug}`}
                  className="button group/btn text-body-3 font-semibold shadow-lg"
                >
                  <span>Read Case Study</span>
                  <Icon
                    icon="ph:arrow-right"
                    className="ml-2 inline-block transition-transform duration-300 group-hover/btn:translate-x-1"
                  />
                </Link>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-secondary-400/30 bg-white px-5 py-2.5 text-sm font-medium text-secondary-400 hover:text-secondary-600 hover:border-secondary-500/50 shadow-sm transition-all duration-300 md:px-6 md:text-body-3"
                  >
                    <Icon icon="ph:github-logo" width={20} />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
}
