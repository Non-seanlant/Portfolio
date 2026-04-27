import React from 'react';
import Card from '@/components/Card';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  link: string;
}

const projectsData: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce solution with product catalog, shopping cart, and payment integration.',
    image: '/projects/ecommerce.jpg',
    technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    link: 'https://github.com',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A collaborative task management tool with real-time updates and team collaboration features.',
    image: '/projects/taskapp.jpg',
    technologies: ['React', 'Firebase', 'Tailwind CSS', 'Redux'],
    link: 'https://github.com',
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description: 'A responsive weather application displaying current conditions and forecasts for multiple locations.',
    image: '/projects/weather.jpg',
    technologies: ['React', 'OpenWeather API', 'TypeScript', 'Axios'],
    link: 'https://github.com',
  },
  {
    id: 4,
    title: 'Portfolio Website',
    description: 'A modern, responsive portfolio website showcasing projects, skills, and experience.',
    image: '/projects/portfolio.jpg',
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'TypeScript'],
    link: 'https://github.com',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-4 md:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-4 text-gray-900">Projects</h2>
        <p className="text-gray-600 mb-12 text-lg">
          Here are some of my recent projects
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {projectsData.map((project) => (
            <Card key={project.id}>
              <div className="h-48 bg-gray-300 rounded-lg mb-4 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-2xl font-semibold mb-2 text-gray-900">
                {project.title}
              </h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-200"
              >
                View Project
              </a>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}