import HeadingSVG from "./HeadingSVG";

export default function Heading({ title }) {
  return (
    <div className="section-heading select-none overflow-hidden pb-4 mb-8 md:mb-14">
      <div className="heading flex translate-y-36 items-center justify-center space-x-[3%] text-secondary-400">
        <HeadingSVG />
        <h2 className="w-fit text-2xl sm:text-5xl md:text-heading-2 font-bold uppercase tracking-wider text-primary-200">
          {title}
        </h2>
        <HeadingSVG />
      </div>
      {/* Mobile Section Divider: refined line with center accent dot */}
      <div className="mt-4 flex items-center justify-center gap-3 w-full max-w-[200px] mx-auto md:hidden opacity-60">
        <span className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-secondary-400/40" />
        <span className="h-1.5 w-1.5 rounded-full bg-secondary-500 ring-2 ring-secondary-500/20" />
        <span className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-secondary-400/40" />
      </div>
    </div>
  );
}

