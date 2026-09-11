import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Preloader({ onComplete }) {
  const overlay = useRef(null);
  const logoRef = useRef(null);
  const counterRef = useRef(null);
  const progressBarRef = useRef(null);
  const progressTrackRef = useRef(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const ctx = gsap.context(() => {
      gsap.fromTo(
        [logoRef.current, counterRef.current, progressTrackRef.current],
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.55, ease: "power3.out", stagger: 0.08 }
      );

      const counter = { val: 0 };
      const duration = 1.05;

      gsap.to(counter, {
        val: 100,
        duration,
        ease: "power2.inOut",
        onUpdate() {
          const v = Math.round(counter.val);
          if (counterRef.current) {
            counterRef.current.textContent = String(v).padStart(2, "0");
          }
          if (progressBarRef.current) {
            progressBarRef.current.style.width = v + "%";
          }
        },
        onComplete() {
          gsap.delayedCall(0.18, () => {
            const exitTl = gsap.timeline({
              onComplete() {
                document.body.style.overflow = "";
                if (onComplete) onComplete();
              },
            });

            exitTl
              .to(
                [logoRef.current, counterRef.current, progressTrackRef.current],
                {
                  opacity: 0,
                  y: -14,
                  duration: 0.45,
                  ease: "power3.in",
                  stagger: 0.04,
                }
              )
              .to(
                overlay.current,
                {
                  yPercent: -100,
                  duration: 0.85,
                  ease: "power4.inOut",
                },
                "-=0.15"
              );
          });
        },
      });
    });

    return () => {
      ctx.revert();
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  return (
    <div
      ref={overlay}
      aria-hidden="true"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#eeebe6]"
    >
      <div ref={logoRef} style={{ opacity: 0 }} className="flex items-baseline gap-1 select-none">
        <span
          className="font-latin text-4xl sm:text-5xl text-primary-200 font-bold tracking-wide capitalize"
          style={{ fontFamily: "'Dancing Script', 'Alex Brush', 'Caveat', cursive" }}
        >
          Kanianata
        </span>
        <span className="text-secondary-500 text-3xl sm:text-4xl font-bold">.</span>
      </div>

      <div
        ref={progressTrackRef}
        style={{ opacity: 0 }}
        className="mt-10 w-40 sm:w-56"
      >
        <div className="relative h-[1.5px] w-full bg-secondary-400/20 rounded-full overflow-hidden">
          <div
            ref={progressBarRef}
            className="absolute left-0 top-0 h-full bg-secondary-500 rounded-full"
            style={{ width: "0%" }}
          />
        </div>

        <div className="mt-3 flex justify-between items-center">
          <span
            ref={counterRef}
            className="font-mono text-xs text-secondary-400 tabular-nums tracking-widest"
          >
            00
          </span>
          <span className="font-grotesk text-xs text-secondary-400/60 tracking-widest uppercase">
            loading
          </span>
        </div>
      </div>
    </div>
  );
}
