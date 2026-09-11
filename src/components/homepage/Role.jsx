import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Role() {
  const roleText = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (roleText.current) {
        gsap.fromTo(
          roleText.current,
          { opacity: 0, y: 45 },
          {
            opacity: 1,
            y: 0,
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: roleText.current,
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
    <section
      id="role"
      className="select-none flex my-16 md:my-[8%] py-8 flex-col items-center justify-center overflow-hidden"
      aria-label="tagline"
    >
      <div className="flex w-full items-center">
        <h2
          ref={roleText}
          style={{ opacity: 0 }}
          className="text-2xl sm:text-4xl md:text-5xl lg:text-6xl font-medium text-secondary-300 leading-[1.3] md:leading-[1.15] tracking-tight"
        >
          Developing structured, resilient web applications where clean relational architecture meets practical execution — expanding actively into Data Science and Generative AI.
        </h2>
      </div>
    </section>
  );
}
