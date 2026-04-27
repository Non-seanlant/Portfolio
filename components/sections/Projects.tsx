import React from 'react';
import Card, { Project } from '@/components/ui/Card';

const projectsData: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Platform',
    description: 'Full-stack e-commerce with cart and payments.',
    image: '/projects/ecommerce.jpg',
    technologies: ['React', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
  },
  {
    id: '2',
    title: 'Task Manager App',
    description: 'Task management with real-time collaboration.',
    image: '/projects/taskapp.jpg',
    technologies: ['React', 'Firebase', 'Tailwind'],
    githubUrl: 'https://github.com',
  },
  {
    id: '3',
    title: 'Weather App',
    description: 'Weather forecast app using API.',
    image: '/projects/weather.jpg',
    technologies: ['React', 'API', 'TypeScript'],
    githubUrl: 'https://github.com',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-16 px-4 md:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-4xl font-bold mb-4 text-gray-900">
          Projects
        </h2>

        <p className="text-gray-600 mb-12 text-lg">
          Here are some of my recent projects
        </p>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {projectsData.map((project) => (
            <Card key={project.id} project={project} />
          ))}

        </div>

      </div>
    </section>
  );
}