const testimonials = [
  {
    name: "James",
    review:
      "Digital Media Line helped us increase conversions and reduce advertising costs significantly.",
  },
  {
    name: "Ariana",
    review: "Amazing PPC services and professional team. Highly recommended.",
  },
  {
    name: "Shahzaib",
    review: "Their marketing strategies helped us scale our business quickly.",
  },
];
const Testimonials = () => {
  return (
    <section id="testimonials" className="py-20 bg-gray-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-gray-800">
            Client Testimonials
          </h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8 mt-14">
          {testimonials.map((item, index) => (
            <div key={index} className="bg-white rounded-3xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-blue-600">{item.name}</h3>
              <p className="mt-4 text-gray-600 leading-8">{item.review}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
