import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Building2, CheckCircle2 } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      role: 'Frontend Developer Intern',
      company: 'Academic/Virtual Experience',
      period: 'Jan 2024 - Mar 2024',
      description: 'Collaborated with peers to develop responsive web interfaces and practiced modern frontend workflows.',
      highlights: [
        'Converted UI mockups into responsive frontend components.',
        'Worked with Git and GitHub for version control and collaboration.',
        'Practiced debugging and optimization using Chrome DevTools.',
        'Implemented API integrations for dynamic content.'
      ]
    }
  ];

  return (
    <section id="experience" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            Professional <span className="text-gradient">Journey</span>
          </motion.h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            My practical experience and contributions to frontend development projects.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative pl-8 border-l-2 border-primary/30 pb-12 last:pb-0"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-[9px] top-0 w-4 h-4 bg-primary rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" />
              
              <div className="glass p-8 rounded-2xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <div className="flex items-center gap-2 text-primary mt-1">
                      <Building2 size={16} />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 bg-dark/50 px-4 py-2 rounded-full text-sm">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed">
                  {exp.description}
                </p>

                <div className="grid sm:grid-cols-2 gap-4">
                  {exp.highlights.map((highlight, hIndex) => (
                    <div key={hIndex} className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-secondary mt-1 shrink-0" />
                      <span className="text-gray-400 text-sm leading-relaxed">{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
