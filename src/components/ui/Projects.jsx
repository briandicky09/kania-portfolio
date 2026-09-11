export default function Projects({ name, img, alt, type, year, tools, priority = false }) {
  return (
    <div className="w-full">
      <div className="img group inline-block w-full overflow-hidden duration-200 ease-linear hover:rounded-3xl border border-secondary-400/10 rounded-2xl">
        <img
          className="w-full aspect-[16/10] object-cover object-top duration-700 ease-in-out group-hover:scale-105"
          src={img}
          alt={alt}
          width="1200"
          height="750"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
      </div>
      <div className="mt-6">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="rounded-full bg-transparent border border-secondary-600 flex justify-center items-center px-4 py-1 text-secondary-600 text-body-4">
            {year}
          </span>
          <span className="rounded-full bg-transparent border border-secondary-600 flex justify-center items-center px-4 py-1 text-secondary-600 text-body-4">
            {tools}
          </span>
        </div>
        <div className="space-y-1">
          <h3 className="text-works-title 2xl:text-5xl font-medium uppercase text-primary-200">
            {name}
          </h3>
          <p className="text-body-2 2xl:text-4xl font-light text-primary-400">
            {type}
          </p>
        </div>
      </div>
    </div>
  );
}
