import React from 'react';
import { motion } from 'framer-motion';
import { 
  Code, 
  Layout, 
  Smartphone, 
  Globe, 
  Terminal, 
  Palette,
  Search,
  Zap
} from 'lucide-react';

const Skills = () => {
  const skills = [
    { name: 'HTML5', icon: <Code className="text-orange-500" />, level: '95%' },
    { name: 'CSS3 / Tailwind', icon: <Palette className="text-blue-400" />, level: '90%' },
    { name: 'JavaScript (ES6+)', icon: <Zap className="text-yellow-400" />, level: '85%' },
    { name: 'React.js', icon: <Layout className="text-cyan-400" />, level: '80%' },
    { name: 'Responsive Design', icon: <Smartphone className="text-green-400" />, level: '95%' },
    { name: 'Git / GitHub', icon: <Terminal className="text-gray-400" />, level: '85%' },
    { name: 'REST API', icon: <Globe className="text-indigo-400" />, level: '80%' },
    { name: 'SEO Basics', icon: <Search className="text-purple-400" />, level: '75%' },
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Technical <span className="text-gradient">Proficiency</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical stack and the tools I use to build exceptional digital experiences.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-2xl group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-dark/50 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <h3 className="font-bold text-white">{skill.name}</h3>
              </div>
              <div className="w-full bg-dark/50 h-2 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: skill.level }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: 0.5 }}
                  className="h-full bg-gradient-to-r from-primary to-secondary"
                />
              </div>
              <p className="text-right text-xs text-gray-500 mt-2">{skill.level}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
