const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gray-100">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-4xl font-bold text-gray-800">Contact Us</h2>
        <p className="mt-4 text-gray-500">Ready to grow your business?</p>
        <form className="mt-10 space-y-5">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 rounded-xl px-5 py-4
outline-none focus:border-blue-600"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 rounded-xl px-5 py-4
outline-none focus:border-blue-600"
          />
          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full border border-gray-300 rounded-xl px-5 py-4
outline-none focus:border-blue-600"
          ></textarea>
          <button
            className="bg-blue-600 text-white px-8 py-4 rounded-xl
hover:bg-blue-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};
export default Contact;
