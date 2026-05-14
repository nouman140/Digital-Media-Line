const Hero = () => {
  return (
    <section className="bg-blue-600 text-white py-20">
      <div
        className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10
items-center"
      >
        <div>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight">
            Grow Your Business With PPC Marketing
          </h1>
          <p className="mt-6 text-lg text-blue-100 leading-8">
            We help businesses increase leads, sales, and revenue through
            powerful digital marketing strategies.
          </p>
          <div className="mt-8 flex gap-4 flex-wrap">
            <button
              className="bg-white text-blue-600 px-6 py-3 rounded-xl
font-semibold hover:bg-gray-200 transition"
            >
              Get Started
            </button>
            <button
              className="border border-white px-6 py-3 rounded-xl
hover:bg-white hover:text-blue-600 transition"
            >
              Learn More
            </button>
          </div>
        </div>

        <div>
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978"
            alt="marketing"
            className="rounded-3xl shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};
export default Hero;
