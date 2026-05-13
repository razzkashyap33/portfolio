import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, MapPin } from 'lucide-react';
import profileImg from '../assets/profile.jpg';

const About = () => {
  return (
    <section id="about" className="py-24 bg-dark/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              About <span className="text-gradient">Me</span>
            </h2>
            <p className="text-gray-400 mb-6 leading-relaxed">
              I am a passionate and detail-oriented Frontend Developer based in New Delhi, India. 
              My journey in web development started with a curiosity about how things work on the internet, 
              which led me to pursue a BCA and specialize in modern frontend technologies.
            </p>
            <p className="text-gray-400 mb-8 leading-relaxed">
              I love translating complex design wireframes into clean, maintainable, and reusable code. 
              My goal is to build applications that not only look stunning but also provide a seamless user experience across all devices.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-4 text-gray-300">
                <div className="p-2 glass rounded-lg text-primary">
                  <MapPin size={20} />
                </div>
                <span>New Delhi, India</span>
              </div>
              <div className="flex items-start gap-4 text-gray-300">
                <div className="p-2 glass rounded-lg text-secondary mt-1">
                  <GraduationCap size={20} />
                </div>
                <div className="space-y-4">
                  <div>
                    <p className="font-semibold text-white">BTech. CSE</p>
                    <p className="text-sm text-gray-400">Maharshi Dayanand University, Haryana | 2022 – 2026</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Bachelor of Computer Applications (BCA)</p>
                    <p className="text-sm text-gray-400">XYZ University, Delhi | 2022 – 2025</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-square glass rounded-3xl overflow-hidden relative group p-1">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10"></div>
              <img 
                src={profileImg} 
                alt="Raj Kumar" 
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700 shadow-2xl grayscale hover:grayscale-0"
              />
              <div className="absolute bottom-6 left-6 right-6 glass p-6 rounded-2xl border border-white/10 z-20 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-2xl font-bold text-white">Raj Kumar</p>
                      <p className="text-primary text-sm font-medium uppercase tracking-widest">Frontend Developer</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-gradient">3+</p>
                      <p className="text-gray-400 text-[10px] uppercase tracking-widest">Projects</p>
                    </div>
                  </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
