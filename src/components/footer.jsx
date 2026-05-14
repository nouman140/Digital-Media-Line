const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-14">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
        <div>
          <h2 className="text-3xl font-bold text-blue-400">
            Digital Media Line
          </h2>
          <p className="mt-4 text-gray-400 leading-8">
            Professional digital marketing agency helping businesses grow
            online.
          </p>
        </div>
        <div>
          <h3 className="text-xl font-bold">Services</h3>
          <ul className="mt-4 space-y-3 text-gray-400">
            <li>SEO</li>
            <li>Google Ads</li>
            <li>Social Media Marketing</li>
            <li>Web Development</li>
          </ul>
        </div>
        <div>
          <h3 className="text-xl font-bold">Contact</h3>
          <ul className="mt-4 space-y-3 text-gray-400">
            <li>+92 300 4246680</li>
            <li>info@digitalmedialine.com</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-gray-700 mt-10 pt-6 text-center textgray-500">
        © 2019 Digital Media Line. All rights reserved.
      </div>
    </footer>
  );
};
export default Footer;
