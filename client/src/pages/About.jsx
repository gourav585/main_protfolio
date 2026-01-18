const About = () => {
  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">About Me</span>
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto"></div>
        </div>

        {/* Main Content */}
        <div className="space-y-8">
          {/* Introduction */}
          <div className="bg-gray-800/50 rounded-lg p-6 sm:p-8 shadow-lg">
            <h2 className="text-2xl font-semibold text-white mb-4">Introduction</h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              Hello! I'm <span className="text-blue-400 font-semibold">Gourav Rajak</span>, a passionate 
              MERN Stack Developer based in Pune, India. I specialize in building scalable web applications 
              using React, Node.js, Express, and MongoDB.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg mt-4">
              With experience in both frontend and backend development, I enjoy creating seamless user 
              experiences and robust server-side solutions. I'm constantly learning and staying updated 
              with the latest technologies in the web development ecosystem.
            </p>
          </div>

          {/* Summary */}
          <div className="bg-gray-800/50 rounded-lg p-6 sm:p-8 shadow-lg">
            <h2 className="text-2xl font-semibold text-white mb-4">Professional Summary</h2>
            <p className="text-gray-300 leading-relaxed text-lg">
              MERN Stack Developer with experience in React, Node.js, Express, MongoDB, SQL, and modern 
              JavaScript. Skilled in building responsive UIs and backend APIs. Passionate about writing 
              clean, maintainable code and following best practices in software development.
            </p>
          </div>

          {/* Experience Section */}
          <div className="bg-gray-800/50 rounded-lg p-6 sm:p-8 shadow-lg">
            <h2 className="text-2xl font-semibold text-white mb-6">Experience</h2>
            
            <div className="space-y-8">
              {/* Experience 1 */}
              <div className="border-l-4 border-blue-500 pl-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-semibold text-white">Frontend Intern</h3>
                  <span className="text-blue-400 font-medium">Jan 2024 – Mar 2024</span>
                </div>
                <p className="text-gray-400 font-medium mb-3">Baoiam Innovations Pvt Ltd</p>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-blue-400 mr-2">▸</span>
                    <span>Built responsive UI components</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-400 mr-2">▸</span>
                    <span>Optimized performance of web applications</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-blue-400 mr-2">▸</span>
                    <span>Worked with mentors and industry experts</span>
                  </li>
                </ul>
              </div>

              {/* Experience 2 */}
              <div className="border-l-4 border-purple-500 pl-6">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2">
                  <h3 className="text-xl font-semibold text-white">SDE Intern</h3>
                  <span className="text-purple-400 font-medium">Feb 2025 – Apr 2025</span>
                </div>
                <p className="text-gray-400 font-medium mb-3">Bluestock Fintech</p>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">▸</span>
                    <span>Developed scalable React components</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">▸</span>
                    <span>Improved responsiveness across devices</span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-purple-400 mr-2">▸</span>
                    <span>Followed reusable architecture patterns</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Personal Info */}
          <div className="bg-gray-800/50 rounded-lg p-6 sm:p-8 shadow-lg">
            <h2 className="text-2xl font-semibold text-white mb-6">Personal Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-gray-400 mb-1">Full Name</p>
                <p className="text-white font-semibold text-lg">Gourav Rajak</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Location</p>
                <p className="text-white font-semibold text-lg">Pune, India</p>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Email</p>
                <a
                  href="mailto:gouravrajak585@gmail.com"
                  className="text-blue-400 hover:text-blue-300 font-semibold text-lg transition-colors"
                >
                  gouravrajak585@gmail.com
                </a>
              </div>
              <div>
                <p className="text-gray-400 mb-1">Phone</p>
                <a
                  href="tel:+916267548626"
                  className="text-blue-400 hover:text-blue-300 font-semibold text-lg transition-colors"
                >
                  +91 6267548626
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
