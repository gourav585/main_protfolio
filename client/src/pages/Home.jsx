import { Link } from 'react-router-dom';

const Home = () => {
  const handleGitHubClick = () => {
    window.open('https://github.com/gourav585', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8 animate-fade-in">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-blue-400 to-purple-600 flex items-center justify-center text-4xl font-bold text-white shadow-2xl">
              GR
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up">
            <span className="text-gray-900 dark:text-white">Hi, I'm </span>
            <span className="text-gradient">Gourav Rajak</span>
          </h1>
          
          <h2 className="text-2xl sm:text-3xl md:text-4xl text-gray-700 dark:text-gray-300 mb-8 animate-slide-up delay-100">
            MERN Stack Developer
          </h2>
          
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto animate-slide-up delay-200">
            Passionate about building scalable web applications and modern user interfaces.
            Transforming ideas into digital reality with React, Node.js, and MongoDB.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up delay-300">
            <Link
              to="/projects"
              className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/50"
            >
              View My Work
            </Link>
            <Link
              to="/contact"
              className="px-8 py-3 border-2 border-blue-600 text-blue-400 dark:text-blue-400 hover:bg-blue-600/10 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105"
            >
              Get In Touch
            </Link>
            <button
              onClick={handleGitHubClick}
              className="flex items-center space-x-2 px-8 py-3 border-2 border-gray-600 dark:border-gray-400 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 group"
            >
              <svg
                className="w-5 h-5 group-hover:scale-110 transition-transform duration-200"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              <span>View My GitHub</span>
            </button>
          </div>

          {/* Scroll Indicator */}
          <div className="mt-20 animate-bounce">
            <svg
              className="w-6 h-6 mx-auto text-gray-600 dark:text-gray-400"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </section>

      {/* Quick Info Section */}
      <section className="py-20 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 rounded-lg bg-white dark:bg-gray-900/50 hover:bg-gray-50 dark:hover:bg-gray-900/70 transition-all duration-300 transform hover:scale-105 shadow-md dark:shadow-lg">
              <div className="text-4xl mb-4">📍</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Location</h3>
              <p className="text-gray-600 dark:text-gray-400">Pune, India</p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-white dark:bg-gray-900/50 hover:bg-gray-50 dark:hover:bg-gray-900/70 transition-all duration-300 transform hover:scale-105 shadow-md dark:shadow-lg">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Role</h3>
              <p className="text-gray-600 dark:text-gray-400">MERN Stack Developer</p>
            </div>
            
            <div className="text-center p-6 rounded-lg bg-white dark:bg-gray-900/50 hover:bg-gray-50 dark:hover:bg-gray-900/70 transition-all duration-300 transform hover:scale-105 shadow-md dark:shadow-lg">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Status</h3>
              <p className="text-gray-600 dark:text-gray-400">Available for Opportunities</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
