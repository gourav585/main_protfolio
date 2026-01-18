const Skills = () => {
  const skills = {
    frontend: [
      { name: 'React.js', level: 90 },
      { name: 'TypeScript', level: 75 },
      { name: 'Angular', level: 70 },
      { name: 'Next.js', level: 80 },
      { name: 'HTML5', level: 95 },
      { name: 'CSS3', level: 90 },
      { name: 'JavaScript (ES6+)', level: 90 },
      { name: 'Tailwind CSS', level: 85 },
      { name: 'Bootstrap', level: 80 },
    ],
    backend: [
      { name: 'Node.js', level: 85 },
      { name: 'Express.js', level: 85 },
      { name: 'MongoDB', level: 80 },
      { name: 'MySQL', level: 75 },
      { name: 'SQL', level: 80 },
      { name: 'REST APIs', level: 85 },
      { name: 'PHP', level: 65 },
      { name: 'Laravel (Basics)', level: 60 },
    ],
    tools: [
      { name: 'Git', level: 85 },
      { name: 'GitHub', level: 90 },
      { name: 'CI/CD (GitHub Actions)', level: 70 },
      { name: 'Firebase', level: 75 },
      { name: 'Vercel', level: 80 },
      { name: 'Netlify', level: 80 },
    ],
  };

  const SkillCard = ({ title, skillList, color }) => {
    return (
      <div className="bg-gray-800/50 rounded-lg p-6 sm:p-8 shadow-lg hover:bg-gray-800/70 transition-all duration-300 transform hover:scale-105">
        <h3 className="text-2xl font-semibold text-white mb-6 flex items-center">
          <span className={`w-1 h-8 ${color} mr-3 rounded`}></span>
          {title}
        </h3>
        <div className="space-y-6">
          {skillList.map((skill, index) => (
            <div key={index}>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-300 font-medium">{skill.name}</span>
                <span className="text-gray-400 text-sm">{skill.level}%</span>
              </div>
              <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${color} shadow-lg`}
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="pt-16 min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="text-gradient">Skills & Technologies</span>
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            A comprehensive overview of my technical skills and proficiency levels
          </p>
        </div>

        {/* Skills Grid */}
        <div className="space-y-8">
          <SkillCard
            title="Frontend Technologies"
            skillList={skills.frontend}
            color="bg-gradient-to-r from-blue-500 to-blue-600"
          />
          <SkillCard
            title="Backend Technologies"
            skillList={skills.backend}
            color="bg-gradient-to-r from-purple-500 to-purple-600"
          />
          <SkillCard
            title="Tools & Platforms"
            skillList={skills.tools}
            color="bg-gradient-to-r from-green-500 to-green-600"
          />
        </div>

        {/* Additional Info */}
        <div className="mt-12 bg-gray-800/50 rounded-lg p-6 sm:p-8 shadow-lg">
          <h3 className="text-2xl font-semibold text-white mb-4">Continuous Learning</h3>
          <p className="text-gray-300 leading-relaxed">
            I believe in continuous learning and staying updated with the latest technologies and best 
            practices. The percentages above represent my current proficiency level, and I'm always 
            working on improving and expanding my skill set.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Skills;
