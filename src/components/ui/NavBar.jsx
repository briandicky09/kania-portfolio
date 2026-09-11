import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function NavBar({ isLoaded = true }) {
  const navBar = useRef(null);
  const logo = useRef(null);
  const hamburger = useRef(null);
  const ctaDesktop = useRef(null);
  const navLinks = useRef(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMenuOpen]);

  useEffect(() => {
    if (!isLoaded) return;
    const ctx = gsap.context(() => {
      gsap.to(navBar.current, {
        y: 0,
        duration: 1.4,
        delay: 0.1,
        ease: "power4.out",
      });
    });
    return () => ctx.revert();
  }, [isLoaded]);

  // Keep header in consistent light frosted theme - no light-to-dark scroll transition

  const handleLinkClick = (hash) => {
    setIsMenuOpen(false);
    if (hash) {
      setTimeout(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }
  };

  return (
    <>
      <header
        ref={navBar}
        className="fixed top-0 z-50 flex w-full -translate-y-full items-center justify-between backdrop-blur-md bg-[#f3f1ed]/90 border-b border-[#d8d1c7]/80 px-6 py-4 transition-colors duration-300"
      >
        {/* Logo brand in authentic cursive Latin script */}
        <Link
          to="/#hero"
          onClick={() => handleLinkClick("#hero")}
          aria-label="Kanianata Fahlevy Nainggolan - Home"
          className="z-50 group flex items-baseline gap-1"
        >
          <span
            ref={logo}
            className="font-latin text-3xl sm:text-4xl text-primary-200 group-hover:text-secondary-500 transition-colors font-bold tracking-wide capitalize"
            style={{ fontFamily: "'Dancing Script', 'Alex Brush', 'Caveat', cursive" }}
          >
            Kanianata
          </span>
          <span className="text-secondary-500 text-2xl font-bold">.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav ref={navLinks} className="hidden md:flex space-x-8 font-grotesk text-body-3 items-center">
          <Link
            to="/#about"
            className="group relative min-h-[44px] flex items-center text-secondary-400 hover:text-primary-200 transition-colors duration-200"
          >
            <span>about</span>
            <span className="absolute bottom-2 left-0 h-[0.125em] w-0 rounded-full bg-secondary-400 duration-300 ease-in-out group-hover:w-full"></span>
          </Link>
          <Link
            to="/#experience"
            className="group relative min-h-[44px] flex items-center text-secondary-400 hover:text-primary-200 transition-colors duration-200"
          >
            <span>experience</span>
            <span className="absolute bottom-2 left-0 h-[0.125em] w-0 rounded-full bg-secondary-400 duration-300 ease-in-out group-hover:w-full"></span>
          </Link>
          <Link
            to="/#works"
            className="group relative min-h-[44px] flex items-center text-secondary-400 hover:text-primary-200 transition-colors duration-200"
          >
            <span>projects</span>
            <span className="absolute bottom-2 left-0 h-[0.125em] w-0 rounded-full bg-secondary-400 duration-300 ease-in-out group-hover:w-full"></span>
          </Link>
          <Link
            to="/#services"
            className="group relative min-h-[44px] flex items-center text-secondary-400 hover:text-primary-200 transition-colors duration-200"
          >
            <span>stack</span>
            <span className="absolute bottom-2 left-0 h-[0.125em] w-0 rounded-full bg-secondary-400 duration-300 ease-in-out group-hover:w-full"></span>
          </Link>
          <Link
            to="/#awards"
            className="group relative min-h-[44px] flex items-center text-secondary-400 hover:text-primary-200 transition-colors duration-200"
          >
            <span>education</span>
            <span className="absolute bottom-2 left-0 h-[0.125em] w-0 rounded-full bg-secondary-400 duration-300 ease-in-out group-hover:w-full"></span>
          </Link>
          <Link
            ref={ctaDesktop}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-secondary-500 to-secondary-600 text-white font-semibold hover:from-secondary-400 hover:to-secondary-500 transition-all duration-300 shadow-md shadow-secondary-500/25 min-h-[44px] flex items-center"
            to="/#contact"
          >
            <span>Let's Talk.</span>
          </Link>
        </nav>

        {/* Mobile Hamburger Button with Smooth 3-Strip to X Morph Animation */}
        <button
          ref={hamburger}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden relative z-50 flex h-11 w-11 items-center justify-center rounded-full text-primary-200 focus:outline-none transition-all duration-300 active:scale-90"
          style={{
            background: isMenuOpen ? "rgba(255, 255, 255, 0.85)" : "rgba(255, 255, 255, 0.65)",
            backdropFilter: "blur(16px)",
            WebkitBackdropFilter: "blur(16px)",
            border: "1px solid rgba(200, 193, 184, 0.65)",
            boxShadow: "0 2px 14px rgba(14, 14, 12, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8)",
          }}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          <div className="relative w-5 h-4 flex flex-col justify-between items-center pointer-events-none">
            {/* Top strip */}
            <span
              className={`h-[2px] w-5 rounded-full bg-current transform-gpu transition-all duration-300 ease-in-out origin-center ${
                isMenuOpen ? "translate-y-[7px] rotate-45" : "translate-y-0 rotate-0"
              }`}
            />
            {/* Middle strip */}
            <span
              className={`h-[2px] w-5 rounded-full bg-current transform-gpu transition-all duration-200 ease-in-out ${
                isMenuOpen ? "opacity-0 scale-x-0" : "opacity-100 scale-x-100"
              }`}
            />
            {/* Bottom strip */}
            <span
              className={`h-[2px] w-5 rounded-full bg-current transform-gpu transition-all duration-300 ease-in-out origin-center ${
                isMenuOpen ? "-translate-y-[7px] -rotate-45" : "translate-y-0 rotate-0"
              }`}
            />
          </div>
        </button>
      </header>

      {/* Mobile Menu Overlay - Smooth Circular Expansion & Constant Frosted Glass Blur (No sudden spawn) */}
      <div
        className={`fixed inset-0 z-40 md:hidden flex flex-col justify-center items-center overflow-y-auto py-20 ${
          isMenuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
        style={{
          backgroundColor: "rgba(243, 241, 237, 0.94)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          clipPath: isMenuOpen
            ? "circle(150% at calc(100% - 38px) 38px)"
            : "circle(0px at calc(100% - 38px) 38px)",
          WebkitClipPath: isMenuOpen
            ? "circle(150% at calc(100% - 38px) 38px)"
            : "circle(0px at calc(100% - 38px) 38px)",
          transition:
            "clip-path 0.55s cubic-bezier(0.22, 1, 0.36, 1), -webkit-clip-path 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease",
        }}
        onClick={(e) => {
          // Close when clicking directly on the backdrop area
          if (e.target === e.currentTarget) setIsMenuOpen(false);
        }}
      >
        <nav className="flex flex-col items-center justify-center gap-6 font-grotesk w-full px-6">
          <Link
            to="/#about"
            onClick={() => handleLinkClick("#about")}
            className={`text-3xl font-semibold text-secondary-300 hover:text-secondary-500 active:scale-95 transition-all duration-300 min-h-[44px] flex items-center justify-center ${
              isMenuOpen ? "translate-y-0 opacity-100 scale-100" : "translate-y-6 opacity-0 scale-95"
            }`}
            style={{ transitionDelay: isMenuOpen ? "100ms" : "0ms" }}
          >
            about
          </Link>
          <Link
            to="/#experience"
            onClick={() => handleLinkClick("#experience")}
            className={`text-3xl font-semibold text-secondary-300 hover:text-secondary-500 active:scale-95 transition-all duration-300 min-h-[44px] flex items-center justify-center ${
              isMenuOpen ? "translate-y-0 opacity-100 scale-100" : "translate-y-6 opacity-0 scale-95"
            }`}
            style={{ transitionDelay: isMenuOpen ? "150ms" : "0ms" }}
          >
            experience
          </Link>
          <Link
            to="/#works"
            onClick={() => handleLinkClick("#works")}
            className={`text-3xl font-semibold text-secondary-300 hover:text-secondary-500 active:scale-95 transition-all duration-300 min-h-[44px] flex items-center justify-center ${
              isMenuOpen ? "translate-y-0 opacity-100 scale-100" : "translate-y-6 opacity-0 scale-95"
            }`}
            style={{ transitionDelay: isMenuOpen ? "200ms" : "0ms" }}
          >
            projects
          </Link>
          <Link
            to="/#services"
            onClick={() => handleLinkClick("#services")}
            className={`text-3xl font-semibold text-secondary-300 hover:text-secondary-500 active:scale-95 transition-all duration-300 min-h-[44px] flex items-center justify-center ${
              isMenuOpen ? "translate-y-0 opacity-100 scale-100" : "translate-y-6 opacity-0 scale-95"
            }`}
            style={{ transitionDelay: isMenuOpen ? "250ms" : "0ms" }}
          >
            stack
          </Link>
          <Link
            to="/#awards"
            onClick={() => handleLinkClick("#awards")}
            className={`text-3xl font-semibold text-secondary-300 hover:text-secondary-500 active:scale-95 transition-all duration-300 min-h-[44px] flex items-center justify-center ${
              isMenuOpen ? "translate-y-0 opacity-100 scale-100" : "translate-y-6 opacity-0 scale-95"
            }`}
            style={{ transitionDelay: isMenuOpen ? "300ms" : "0ms" }}
          >
            education
          </Link>
          <Link
            to="/#contact"
            onClick={() => handleLinkClick("#contact")}
            className={`mt-3 px-9 py-3.5 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white font-bold rounded-full text-xl transition-all duration-300 min-h-[44px] flex items-center justify-center shadow-xl shadow-secondary-600/30 hover:from-secondary-400 hover:to-secondary-500 active:scale-95 ${
              isMenuOpen ? "translate-y-0 opacity-100 scale-100" : "translate-y-6 opacity-0 scale-95"
            }`}
            style={{ transitionDelay: isMenuOpen ? "350ms" : "0ms" }}
          >
            Let's Talk.
          </Link>
        </nav>
      </div>
    </>
  );
}
