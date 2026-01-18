const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'PHP Form Submission System',
      description: 'A secure form submission system built with PHP backend and MySQL database integration.',
      features: [
        'Secure PHP backend implementation',
        'MySQL database integration',
        'Responsive user interface',
        'Git version control',
        'Data validation and sanitization',
      ],
      technologies: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'Git'],
      category: 'Full Stack',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      id: 2,
      title: 'Movie Watchlist App',
      description: 'A modern movie watchlist application that allows users to discover and save their favorite movies.',
      features: [
        'React.js with modern hooks',
        'Tailwind CSS for styling',
        'TMDB API integration',
        'Responsive design',
        'Local storage for data persistence',
        'Search and filter functionality',
      ],
      technologies: ['React.js', 'Tailwind CSS', 'TMDB API', 'JavaScript', 'Local Storage'],
      category: 'Frontend',
      color: 'from-blue-500 to-purple-500',
    },
  ];

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">My Projects</span>
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A collection of projects showcasing my skills and experience in web development
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-gray-800/50 rounded-lg p-6 sm:p-8 shadow-lg hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-105 border border-gray-700 hover:border-gray-600"
            >
              {/* Project Header */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r ${project.color} text-white`}>
                    {project.category}
                  </span>
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center">
                    <span className="text-2xl">🚀</span>
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-white mb-3">{project.title}</h3>
                <p className="text-gray-400 leading-relaxed">{project.description}</p>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-white mb-3">Key Features:</h4>
                <ul className="space-y-2">
                  {project.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-gray-300">
                      <span className="text-blue-400 mr-2 mt-1">▸</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Technologies */}
              <div>
                <h4 className="text-lg font-semibold text-white mb-3">Technologies Used:</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-700/50 text-gray-300 rounded-md text-sm font-medium hover:bg-gray-700 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center bg-gray-800/50 rounded-lg p-8 shadow-lg">
          <h3 className="text-2xl font-semibold text-white mb-4">
            Interested in working together?
          </h3>
          <p className="text-gray-400 mb-6">
            I'm always open to discussing new projects and opportunities.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/50"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </div>
  );
};

export default Projects;
