const steps = [
  "Research & Strategy",
  "Campaign Setup",
  "Optimization",
  "Growth & Reporting",
];
const Process = () => {
  return (
    <section className="py-20 bg-blue-600 text-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold">Our Working Process</h2>
        <div className="grid md:grid-cols-4 gap-8 mt-14">
          {steps.map((step, index) => (
            <div
              key={index}
              className="bg-white text-blue-600 rounded-3xl p-8 font-bold
text-xl"
            >
              {step}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Process;
