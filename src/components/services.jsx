const services = [
  {
    title: "SEO Optimization",
    description:
      "Improve your search engine rankings and get more organic traffic.",
  },
  {
    title: "Google Ads",
    description: "Run high-converting PPC campaigns with expert targeting.",
  },
  {
    title: "Social Media Marketing",
    description: "Build your brand awareness through social media campaigns.",
  },
];
const Services = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-800">Our Services</h2>
          <p className="mt-4 text-gray-500 text-lg">
            Complete digital marketing solutions for your business.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-gray-100 rounded-3xl p-8 shadow-md hover:-
translate-y-2 transition"
            >
              <h3 className="text-2xl font-bold text-blue-600">
                {service.title}
              </h3>
              <p className="mt-4 text-gray-600 leading-8">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Services;
