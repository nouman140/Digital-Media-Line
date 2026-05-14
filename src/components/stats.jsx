const stats = [
  {
    number: "86%",
    text: "Client Satisfaction",
  },
  {
    number: "65%",
    text: "Conversion Growth",
  },
  {
    number: "50%",
    text: "Revenue Increase",
  },
];
const Stats = () => {
  return (
    <section className="bg-gray-100 py-16">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        {stats.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl p-10 shadow-lg text-center"
          >
            <h2 className="text-5xl font-bold text-blue-600">{item.number}</h2>
            <p className="mt-4 text-gray-600 text-lg">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Stats;
