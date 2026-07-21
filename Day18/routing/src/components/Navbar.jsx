import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-linear-to-r from-black via-gray-800 to-black shadow-lg">
      <div className="mx-auto flex justify-between items-center px-5 py-4">
        <h1 className="text-2xl font-bold text-yellow-400">News App</h1>

        <ul className="flex gap-4 text-lg font-medium">
          <li>
            <Link
              to="/"
              className="px-4 py-2 rounded-lg text-yellow-400 hover:bg-gray-300 transition-all duration-500"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              to="/news"
              className="px-4 py-2 rounded-lg text-yellow-400 hover:bg-gray-300 transition-all duration-500"
            >
              News
            </Link>
          </li>

          <li>
            <Link
              to="/about"
              className="px-4 py-2 rounded-lg text-yellow-400 hover:bg-gray-300 transition-all duration-500"
            >
              About
            </Link>
          </li>

           <li>
            <Link
              to="/contact"
              className="px-4 py-2 rounded-lg text-yellow-400 hover:bg-gray-300 transition-all duration-500"
            >
              Contact
            </Link>
          </li>

        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
