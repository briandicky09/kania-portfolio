export default function Footer() {
  function toTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer className="mt-20 border-t border-secondary-400/10 flex items-center justify-between px-5 py-8 sm:px-10 text-body-4 md:text-body-3 text-secondary-500">
      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8">
        <div className="flex items-center space-x-2">
          <span>© 2026</span>
          <span className="font-bold uppercase tracking-wider text-primary-200">
            Kanianata Fahlevy Nainggolan
          </span>
        </div>
        <span className="text-secondary-600 text-body-4">
          Fullstack Web Developer · Informatics Undergraduate
        </span>
      </div>
      <button
        onClick={toTop}
        className="flex items-center space-x-2 group text-secondary-400 hover:text-primary-200 transition-colors duration-200"
        aria-label="Back to top"
      >
        <span className="font-bold uppercase tracking-wider text-body-4">BACK TO TOP</span>
        <span className="group-hover:-translate-y-1 duration-300 ease-in-out">
          <svg
            className="-rotate-90"
            width="20"
            height="20"
            viewBox="0 0 200 200"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M4.37114e-06 2.76541e-06L7.54022e-06 50L100 100L2.18557e-06 150L0 200L100 150L100 200L200 150V100V50L100 0V50L4.37114e-06 2.76541e-06ZM100 50L100 100L100 150L200 100L100 50Z"
              fill="currentColor"
            />
          </svg>
        </span>
      </button>
    </footer>
  );
}
