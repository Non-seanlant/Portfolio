import React from 'react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-16 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-gray-900">About Me</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Profile Photo */}
          <div className="md:col-span-1 flex justify-center">
            <div className="w-48 h-48 rounded-full overflow-hidden shadow-lg bg-gray-300">
              <img
                src="/profile.jpg"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Personal Introduction & Experience */}
          <div className="md:col-span-2">
            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Introduction</h3>
              <p className="text-gray-700 leading-relaxed mb-4">
                I'm a passionate full-stack developer with a strong commitment to creating 
                intuitive and efficient web applications. With experience in modern technologies 
                and frameworks, I strive to deliver high-quality solutions that solve real-world problems.
              </p>
            </div>

            {/* Education */}
            <div className="mb-8">
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Education</h3>
              <div className="border-l-4 border-blue-500 pl-4">
                <h4 className="font-semibold text-gray-800">Bachelor's Degree in Computer Science</h4>
                <p className="text-gray-600">University Name • Graduation Year</p>
              </div>
            </div>

            {/* Skills & Technologies */}
            <div>
              <h3 className="text-2xl font-semibold mb-4 text-gray-800">Skills & Technologies</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-white p-3 rounded-lg shadow">
                  <p className="text-gray-700 font-medium">React.js</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow">
                  <p className="text-gray-700 font-medium">TypeScript</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow">
                  <p className="text-gray-700 font-medium">Next.js</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow">
                  <p className="text-gray-700 font-medium">Tailwind CSS</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow">
                  <p className="text-gray-700 font-medium">Node.js</p>
                </div>
                <div className="bg-white p-3 rounded-lg shadow">
                  <p className="text-gray-700 font-medium">MongoDB</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
