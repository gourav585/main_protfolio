import { Link } from 'react-router-dom';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 dark:bg-gray-800 border-t border-gray-700 dark:border-gray-700 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Gourav Rajak</h3>
            <p className="text-gray-400 text-sm">
              MERN Stack Developer passionate about building scalable web applications
              and modern user interfaces.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/about"
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/skills"
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
                >
                  Skills
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/github"
                  className="text-gray-400 hover:text-blue-400 text-sm transition-colors"
                >
                  GitHub
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a
                  href="mailto:gouravrajak585@gmail.com"
                  className="hover:text-blue-400 transition-colors"
                >
                  gouravrajak585@gmail.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+916267548626"
                  className="hover:text-blue-400 transition-colors"
                >
                  +91 6267548626
                </a>
              </li>
              <li>Pune, India</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-700 dark:border-gray-700 text-center text-gray-400 text-sm">
          <p>&copy; {currentYear} Gourav Rajak. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
