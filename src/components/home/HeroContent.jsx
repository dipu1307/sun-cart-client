const HeroContent = ({ title, description }) => {
  return (
    <div className="absolute inset-0 flex items-center px-6 sm:px-12 lg:px-24">
      <div className="max-w-xl text-white">
        <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em]">
          New Summer Collection
        </p>

        <h1 className="mb-5 text-4xl font-bold sm:text-5xl lg:text-7xl">
          {title}
        </h1>

        <p className="mb-7 text-base sm:text-lg">{description}</p>

        <button className="rounded-full bg-green-800 px-8 py-3 font-semibold text-white transition hover:bg-green-700">
          Shop Now →
        </button>
      </div>
    </div>
  );
};

export default HeroContent;
