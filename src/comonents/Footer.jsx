function Footer() {
  return (
    <footer className="bg-black text-white py-12 px-10">
      <div className="max-w-7xl mx-auto flex flex-wrap gap-x-10 gap-y-8 cursor-pointer">

        <div className="flex-1 min-w-[250px]">
          <div className="flex items-center space-x-2">
            <span className="material-icons text-green-600 text-4xl transform -rotate-75">eco</span>
            <h2 className="text-lg font-semibold">GUARDEN</h2>
          </div>
          <p className="text-sm mt-4 text-gray-400">
            Garden & Landscaping Elementor Template Kit. Powered by Design8. All rights reserved.
          </p>
        </div>


        <div className="flex-1 min-w-[250px] lg:px-8">
          <h3 className="text-green-600 font-semibold uppercase mb-2">Headquarter</h3>
          <p className="text-sm text-gray-300">
            Paradise Road 70, Office 99, Pacific Bay, New York City 10010
          </p>
          <ul className="mt-4 text-sm text-gray-300 space-y-2">
            <li className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-green-600">mail</span>
              <span>mail@guar.den</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-green-600">call</span>
              <span>+123 456 789</span>
            </li>
            <li className="flex items-center space-x-2">
              <span className="material-symbols-outlined text-green-600">smartphone</span>
              <span>+987 654 321</span>
            </li>
          </ul>
        </div>

        <div className="flex-1 min-w-[250px] lg:ml-6 ">
          <h3 className="text-green-600 font-semibold uppercase mb-2">Pages</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li><a href="#" className="hover:underline">About</a></li>
            <li><a href="#" className="hover:underline">Services</a></li>
            <li><a href="#" className="hover:underline">Expertise</a></li>
            <li><a href="#" className="hover:underline">Blog</a></li>
            <li><a href="#" className="hover:underline">User Reviews</a></li>
          </ul>
        </div>

        <div className="flex-1 min-w-[250px]">
          <h3 className="text-green-600 font-semibold uppercase mb-2">Help</h3>
          <a href="#" className="text-sm text-gray-300 hover:underline">Visit Help Center</a>

          <div className="mt-6">
            <h4 className="text-green-600 font-semibold mb-2">Follow Us</h4>
            <div className="flex space-x-4 text-white text-lg">
              <a href="#"><i className="fab fa-facebook-f"></i></a>
              <a href="#"><i className="fab fa-twitter"></i></a>
              <a href="#"><i className="fab fa-youtube"></i></a>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
