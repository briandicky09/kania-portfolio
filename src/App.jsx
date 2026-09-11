import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, useLayoutEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Lenis from "lenis";

import NavBar from "./components/ui/NavBar";
import Hero from "./components/homepage/Hero";
import Role from "./components/homepage/Role";
import About from "./components/homepage/About";
import Experience from "./components/homepage/Experience";
import Works from "./components/homepage/Works";
import Services from "./components/homepage/Services";
import Awards from "./components/homepage/Awards";
import Contact from "./components/homepage/Contact";
import Footer from "./components/ui/Footer";
import ProjectPage from "./components/ProjectPage";
import Preloader from "./components/ui/Preloader";
import { siteConfig } from "./data";

gsap.registerPlugin(ScrollTrigger);

// Homepage component following the strict required section order:
// HERO -> PROFESSIONAL SUMMARY / ABOUT -> WORK EXPERIENCE & LEADERSHIP -> SELECTED PROJECT -> TECHNICAL STACK -> EDUCATION -> GET IN TOUCH -> FOOTER
const HomePage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const sectionHeadings = document.querySelectorAll(".section-heading");
      sectionHeadings.forEach((heading) => {
        const headings = heading.querySelectorAll(".heading");

        headings.forEach((individualHeading) => {
          ScrollTrigger.create({
            trigger: heading,
            start: "top 85%",
            animation: gsap.to(individualHeading, {
              opacity: 1,
              y: 0,
              ease: "power3.out",
              duration: 1.1,
            }),
            toggleActions: "play none none none",
          });
        });
      });
      ScrollTrigger.refresh();
    });

    return () => ctx.revert();
  }, []);

  return (
    <>
      {/* Preloader — only shown on first paint */}
      {!isLoaded && (
        <Preloader onComplete={() => setIsLoaded(true)} />
      )}
      <Helmet>
        <title>{siteConfig.title}</title>
        <meta name="description" content={siteConfig.description} />
        <link rel="canonical" href={siteConfig.url} />
      </Helmet>
      <div className="min-h-screen bg-[#eeebe6] text-primary-200 selection:bg-secondary-500 selection:text-white">
        <NavBar isLoaded={isLoaded} />
        <Hero isLoaded={isLoaded} />
        <main className="px-5 md:px-10 xl:px-20 2xl:px-28">
          <Role />
          <About />
          <Experience />
          <Works />
          <Services />
          <Awards />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
};

// Main App with Lenis smooth scrolling and React Router
const App = () => {
  const location = useLocation();
  const lenisRef = useRef(null);

  // Initialize Lenis globally
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    lenis.on("scroll", ScrollTrigger.update);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Handle scroll to top or hash on route change
  useLayoutEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    if (location.hash) {
      const el = document.querySelector(location.hash);
      if (el) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el, { immediate: false, offset: -50 });
        } else {
          el.scrollIntoView({ behavior: "smooth" });
        }
      }
    } else {
      window.scrollTo(0, 0);
      document.body.scrollTo(0, 0);

      if (lenisRef.current) {
        lenisRef.current.scrollTo(0, { immediate: true });
      }
    }
  }, [location.pathname, location.hash]);

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/projects/:slug" element={<ProjectPage />} />
    </Routes>
  );
};

export default App;
