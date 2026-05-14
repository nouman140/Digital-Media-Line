const Navbar = () => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-blue-600">Digital Media Line</h1>

        <ul className="hidden md:flex gap-8 font-medium text-gray-700">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#services">Services</a>
          </li>
          <li>
            <a href="#testimonials">Testimonials</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <button
          className="bg-blue-600 text-white px-5 py-2 rounded-xl
hover:bg-blue-700 transition"
        >
          Get Quote
        </button>
      </div>
    </nav>
  );
};
export default Navbar;
