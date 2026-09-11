import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, useEffect } from "react";
import heroImg from "/src/assets/images/hero_bright.jpg";

gsap.registerPlugin(ScrollTrigger);

export default function Hero({ isLoaded = true }) {
  const img = useRef(null);
  const imgContainer = useRef(null);
  const titles = useRef([]);
  const scrollLine = useRef(null);
  const scroll = useRef(null);
  const tagline = useRef(null);

  // Pre-initialize hero elements to animation start states on mount.
  // This runs immediately — BEFORE the preloader finishes — so when the
  // curtain wipes up, the hero is already in the correct pre-animation state
  // with no visible jump when isLoaded fires.
  useEffect(() => {
    gsap.set(imgContainer.current, { scale: 0.9 });
    gsap.set(img.current, { scale: 1.5 });
    gsap.set(scroll.current, { opacity: 0 });
  }, []);

  // Scroll indicator runs independently, always looping
  useEffect(() => {
    const ctx = gsap.context(() => {
      const ScrollTl = gsap.timeline({ repeat: -1 });
      ScrollTl.fromTo(
        scrollLine.current,
        { translateX: -40 },
        { translateX: 40, duration: 1.5, ease: "power4.inOut" }
      );
    });
    return () => ctx.revert();
  }, []);

  // Main Hero entrance — waits for preloader to finish
  useEffect(() => {
    if (!isLoaded) return;

    const ctx = gsap.context(() => {
      const mainTl = gsap.timeline();

      // No gsap.set needed here — already done on mount above
      mainTl
        .to(imgContainer.current, {
          scale: 1,
          duration: 3.25,
          ease: "power3.inOut",
        })
        .to(
          img.current,
          { scale: 1, duration: 3.2, ease: "power4.inOut" },
          "-=3.1"
        )
        .to(
          titles.current,
          { y: 0, duration: 2, ease: "power4.inOut", stagger: 0.15 },
          "-=2.5"
        )
        .fromTo(
          tagline.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 1, ease: "power4.out" },
          "-=1.2"
        )
        .fromTo(
          scroll.current,
          { opacity: 0 },
          { opacity: 1, duration: 1, ease: "power2.out" },
          "-=2"
        );
    });

    return () => ctx.revert();
  }, [isLoaded]);

  return (
    <section
      id="hero"
      className="hero relative flex w-full min-h-screen select-none items-center justify-center pt-20 pb-16 sm:pt-28 sm:pb-16 overflow-hidden bg-[#ebe6df]"
      aria-label="hero"
    >
      {/* Backdrop Visual - 100% Square Box with 4 Sharp Corners on Mobile & Desktop */}
      <div
        ref={imgContainer}
        className="absolute mx-auto z-0 w-[92%] sm:w-[70%] md:w-[58%] lg:w-[52%] overflow-hidden rounded-none border border-secondary-400/25 pointer-events-none shadow-sm"
        style={{ willChange: "transform, opacity" }}
      >
        <img
          ref={img}
          className="aspect-[4/5] sm:aspect-video md:aspect-[11/9] rounded-none object-cover w-full h-auto opacity-55"
          src={heroImg}
          alt="Geometric abstract background"
          loading="eager"
        />
      </div>

      <div className="relative z-10 flex flex-col w-full items-center text-center font-bold uppercase px-4 sm:px-6">
        {/* Line 1: Solid Primary Text */}
        <div className="overflow-hidden py-1 sm:py-1.5">
          <h1
            ref={(el) => (titles.current[0] = el)}
            className="translate-y-full text-[clamp(1.4rem,6.8vw,2.35rem)] xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-general font-bold tracking-tight text-primary-200 leading-[1.15] sm:leading-none"
          >
            HEY, I'M KANIANATA
          </h1>
        </div>

        {/* Line 2: Outlined Crisp Text */}
        <div className="overflow-hidden py-1 sm:py-1.5">
          <h1
            ref={(el) => (titles.current[1] = el)}
            className="translate-y-full text-[clamp(1.4rem,6.8vw,2.35rem)] xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-general font-bold tracking-tight font-outline-white leading-[1.15] sm:leading-none"
          >
            HEY, I'M KANIANATA
          </h1>
        </div>

        {/* Line 3: Solid Primary Text */}
        <div className="overflow-hidden py-1.5 sm:py-1.5">
          <h1
            ref={(el) => (titles.current[2] = el)}
            className="translate-y-full text-[clamp(1.4rem,6.8vw,2.35rem)] xs:text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-general font-bold tracking-tight text-primary-200 leading-[1.15] sm:leading-none"
          >
            HEY, I'M KANIANATA
          </h1>
        </div>

        {/* Tagline & Hierarchy */}
        <div
          ref={tagline}
          className="opacity-0 mt-5 sm:mt-7 md:mt-9 px-2 text-center max-w-lg sm:max-w-xl md:max-w-2xl 2xl:max-w-3xl flex flex-col items-center"
        >
          <p className="text-[0.72rem] xs:text-xs sm:text-sm md:text-base font-semibold text-primary-200 font-grotesk tracking-wider">
            Fullstack Web Developer <span className="text-secondary-500 mx-1">|</span> Informatics Undergraduate
          </p>
          <p className="mt-2 text-[0.68rem] xs:text-[0.75rem] sm:text-xs md:text-sm text-secondary-300 font-grotesk leading-relaxed tracking-wide font-normal max-w-sm xs:max-w-md sm:max-w-lg md:max-w-xl">
            Developing structured, resilient web applications with PHP, Laravel, and MySQL — expanding actively into Data Science and Generative AI.
          </p>
        </div>
      </div>

      {/* Bottom Bar: Location on Left, Animated Scroll Indicator on Right */}
      <div
        ref={scroll}
        className="absolute bottom-6 left-6 right-6 md:bottom-8 md:left-10 md:right-10 flex items-end justify-between select-none pointer-events-none"
      >
        <div className="font-mono text-[0.68rem] sm:text-xs uppercase tracking-wider text-secondary-400 text-left">
          <span className="block font-semibold text-secondary-500">Surabaya, ID</span>
          <span className="block text-[0.62rem] sm:text-[0.7rem] text-secondary-400/80">07°19' S, 112°47' E</span>
        </div>

        <div className="flex flex-col items-center justify-center space-y-8">
          <span className="rotate-90 text-body-4 uppercase tracking-widest text-secondary-400 font-mono">
            scroll
          </span>
          <div className="relative h-1 w-10 rotate-90 overflow-hidden">
            <span
              ref={scrollLine}
              className="absolute h-[0.12em] w-10 translate-x-10 bg-secondary-500"
            ></span>
          </div>
        </div>
      </div>
    </section>
  );
}
