import HeadingSVG from "./HeadingSVG";

export default function Heading({ title }) {
  return (
    <div className="section-heading select-none overflow-hidden pb-4 mb-8 md:mb-14">
      <div className="heading flex translate-y-36 items-center justify-center space-x-[3%] text-secondary-400">
        <HeadingSVG />
        <h2 className="w-fit text-3xl sm:text-5xl md:text-heading-2 font-bold uppercase tracking-wider text-primary-200">
          {title}
        </h2>
        <HeadingSVG />
      </div>
    </div>
  );
}

