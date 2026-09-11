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

  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        ref={navBar}
        className="fixed top-0 z-50 flex w-full -translate-y-full items-center justify-between backdrop-blur-md bg-[#f3f1ed]/90 border-b border-[#d8d1c7]/80 px-6 py-4 transition-colors duration-300"
      >
        {/* Logo brand in Latin script */}
        <Link
          to="/#hero"
          aria-label="Kanianata Fahlevy Nainggolan - Home"
          className="z-50 group flex items-baseline gap-0.5"
        >
          <span ref={logo} className="font-general text-2xl sm:text-3xl text-primary-200 group-hover:text-secondary-500 transition-colors font-bold tracking-tight lowercase">
            kanianata
          </span>
          <span className="text-secondary-500 text-xl font-bold">.</span>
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

        {/* Mobile Hamburger Button */}
        <button
          ref={hamburger}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden relative z-50 h-11 w-11 rounded-full text-primary-200 focus:outline-none transition-all duration-300"
          style={{
            background: "rgba(255,255,255,0.55)",
            backdropFilter: "blur(14px)",
            WebkitBackdropFilter: "blur(14px)",
            border: "1px solid rgba(200,193,184,0.65)",
            boxShadow: "0 2px 14px rgba(14,14,12,0.10), inset 0 1px 0 rgba(255,255,255,0.75)",
          }}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          <span
            className={`absolute left-1/2 top-[14px] h-0.5 w-6 -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-out transform-gpu ${isMenuOpen ? "top-1/2 rotate-45" : ""
              }`}
          />
          <span
            className={`absolute left-1/2 top-1/2 h-0.5 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-current transition-all duration-300 ease-out transform-gpu ${isMenuOpen ? "opacity-0 scale-0" : "opacity-100 scale-100"
              }`}
          />
          <span
            className={`absolute left-1/2 top-[26px] h-0.5 w-6 -translate-x-1/2 rounded-full bg-current transition-all duration-300 ease-out transform-gpu ${isMenuOpen ? "top-1/2 -rotate-45" : ""
              }`}
          />
        </button>
      </header>

      {/* Mobile Menu Overlay - Glitch-free smooth transition */}
      <div
        className={`fixed inset-0 z-40 bg-[#f3f1ed]/98 md:hidden flex flex-col justify-center items-center transition-opacity duration-300 ease-in-out ${isMenuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
          }`}
      >
        <nav className="flex flex-col items-center justify-center gap-7 font-grotesk">
          <Link
            to="/#about"
            onClick={handleLinkClick}
            className={`text-3xl font-semibold text-secondary-300 hover:text-secondary-500 transition-all duration-300 min-h-[44px] flex items-center justify-center ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            style={{ transitionDelay: isMenuOpen ? "100ms" : "0ms" }}
          >
            about
          </Link>
          <Link
            to="/#experience"
            onClick={handleLinkClick}
            className={`text-3xl font-semibold text-secondary-300 hover:text-secondary-500 transition-all duration-300 min-h-[44px] flex items-center justify-center ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            style={{ transitionDelay: isMenuOpen ? "150ms" : "0ms" }}
          >
            experience
          </Link>
          <Link
            to="/#works"
            onClick={handleLinkClick}
            className={`text-3xl font-semibold text-secondary-300 hover:text-secondary-500 transition-all duration-300 min-h-[44px] flex items-center justify-center ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            style={{ transitionDelay: isMenuOpen ? "200ms" : "0ms" }}
          >
            projects
          </Link>
          <Link
            to="/#services"
            onClick={handleLinkClick}
            className={`text-3xl font-semibold text-secondary-300 hover:text-secondary-500 transition-all duration-300 min-h-[44px] flex items-center justify-center ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            style={{ transitionDelay: isMenuOpen ? "250ms" : "0ms" }}
          >
            stack
          </Link>
          <Link
            to="/#awards"
            onClick={handleLinkClick}
            className={`text-3xl font-semibold text-secondary-300 hover:text-secondary-500 transition-all duration-300 min-h-[44px] flex items-center justify-center ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            style={{ transitionDelay: isMenuOpen ? "300ms" : "0ms" }}
          >
            education
          </Link>
          <Link
            to="/#contact"
            onClick={handleLinkClick}
            className={`mt-4 px-9 py-3.5 bg-gradient-to-r from-secondary-500 to-secondary-600 text-white font-bold rounded-full text-xl transition-all duration-300 min-h-[44px] flex items-center justify-center shadow-xl shadow-secondary-600/30 hover:from-secondary-400 hover:to-secondary-500 ${isMenuOpen ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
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
