import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-2xl font-bold text-gradient mb-6">Raj Kumar</p>
        <p className="text-gray-500 text-sm mb-6 flex items-center justify-center gap-1">
          Made with <Heart size={14} className="text-red-500 fill-red-500" /> by Raj Kumar © {new Date().getFullYear()}
        </p>
        <div className="flex justify-center gap-8">
          <a href="#about" className="text-gray-500 hover:text-primary transition-colors text-sm uppercase tracking-widest font-medium">About</a>
          <a href="#projects" className="text-gray-500 hover:text-primary transition-colors text-sm uppercase tracking-widest font-medium">Projects</a>
          <a href="#contact" className="text-gray-500 hover:text-primary transition-colors text-sm uppercase tracking-widest font-medium">Contact</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
