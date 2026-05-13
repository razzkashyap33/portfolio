import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, ShoppingCart, LayoutDashboard, CloudSun, Briefcase } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Frontend',
      description: 'A fully responsive e-commerce application with dynamic product listing, search, cart management, and filtering.',
      tech: ['React.js', 'Tailwind CSS', 'REST API'],
      icon: <ShoppingCart size={40} className="text-primary" />,
      github: '#',
      live: '#'
    },
    {
      title: 'Task Management Dashboard',
      description: 'A comprehensive CRUD application with interactive UI elements and local storage for persistent task tracking.',
      tech: ['React.js', 'JavaScript', 'Context API'],
      icon: <LayoutDashboard size={40} className="text-secondary" />,
      github: '#',
      live: '#'
    },
    {
      title: 'Weather Application',
      description: 'Real-time weather forecast application using OpenWeather API with dynamic UI updates and location search.',
      tech: ['JavaScript', 'OpenWeather API', 'CSS3'],
      icon: <CloudSun size={40} className="text-orange-400" />,
      github: '#',
      live: '#'
    },
    {
      title: 'Personal Portfolio',
      description: 'Modern, high-performance portfolio website showcasing frontend skills and projects with sleek animations.',
      tech: ['React.js', 'Framer Motion', 'Tailwind'],
      icon: <Briefcase size={40} className="text-green-400" />,
      github: '#',
      live: '#'
    }
  ];

  return (
    <section id="projects" className="py-24 bg-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A selection of my recent work, ranging from complex dashboards to interactive web applications.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group glass p-8 rounded-3xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                {project.icon}
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map(t => (
                  <span key={t} className="px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20">
                    {t}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl font-bold mb-4 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-gray-400 mb-8 leading-relaxed">
                {project.description}
              </p>

              <div className="flex items-center gap-4">
                <a 
                  href={project.github} 
                  className="p-3 glass rounded-xl hover:bg-white/10 transition-colors text-gray-300 hover:text-white"
                  title="View Code"
                >
                  <Github size={20} />
                </a>
                <a 
                  href={project.live} 
                  className="p-3 glass rounded-xl hover:bg-white/10 transition-colors text-gray-300 hover:text-white"
                  title="Live Demo"
                >
                  <ExternalLink size={20} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
