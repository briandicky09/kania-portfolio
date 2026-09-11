import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/all";
import { useRef, useEffect } from "react";

export default function ServiceUi({ title, description, items }) {
  const serviceUi = useRef(null);
  const heading = useRef(null);
  const body = useRef(null);
  const itemsRef = useRef([]);
  const line = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: serviceUi.current,
        start: "150px bottom",
        animation: gsap
          .timeline()
          .to(heading.current, { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 }, 0)
          .to(body.current, { opacity: 1, y: 0, ease: "power4.out", duration: 1.25 }, 0.2)
          .to(line.current, { width: "100%", ease: "power4.inOut", duration: 1.5 }, 0.2)
          .to(
            itemsRef.current.filter(Boolean),
            {
              opacity: 1,
              y: 0,
              ease: "power4.out",
              duration: 0.65,
              stagger: 0.07,
            },
            0.4
          ),
        toggleActions: "play none none none",
      });
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return (
    <div ref={serviceUi} className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-16">
      <div className="md:col-span-5 space-y-6">
        <div className="space-y-3 2xl:space-y-6">
          <h3
            ref={heading}
            className="text-heading-3 2xl:text-7xl font-semibold leading-tight translate-y-10 opacity-0 text-primary-200"
          >
            {title}
          </h3>
          <p
            ref={body}
            className="max-w-md xl:max-w-xl text-body-1 2xl:text-3xl translate-y-10 opacity-0 text-secondary-300 leading-relaxed font-grotesk text-left"
          >
            {description}
          </p>
        </div>
        <div ref={line} className="h-px w-0 bg-secondary-400/20 md:hidden"></div>
      </div>

      <div className="md:col-span-7 select-none leading-[2.6rem] text-slate-400 md:leading-[3.2rem] lg:leading-[4rem]">
        {items.map((item, index) => {
          return (
            <p
              key={index}
              ref={(el) => (itemsRef.current[index] = el)}
              style={{ opacity: 0, transform: "translateY(18px)" }}
              className="font-general text-special 2xl:text-7xl font-extrabold transition-all duration-300 hover:text-secondary-500 cursor-default hover:translate-x-2"
            >
              {item}
            </p>
          );
        })}
      </div>
    </div>
  );
}
