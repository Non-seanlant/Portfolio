'use client';

import React from 'react';
import { ArrowRight, Github, Linkedin } from 'lucide-react';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        <div className="mb-6 inline-block">
          <p className="text-purple-300 font-semibold text-lg tracking-wide">Welcome to my portfolio</p>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-purple-200 to-white leading-tight">
          Your Name Here
        </h1>

        <h2 className="text-2xl md:text-3xl text-purple-200 font-light mb-8">
          Full Stack Developer & Creative Problem Solver
        </h2>

        <p className="text-lg md:text-xl text-slate-300 mb-12 max-w-2xl mx-auto leading-relaxed">
          I craft beautiful, functional web experiences. Specializing in modern web technologies and bringing ideas to life through clean code and thoughtful design.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#projects"
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-700 hover:to-purple-800 rounded-lg font-semibold text-white flex items-center gap-2 transition-all duration-300 transform hover:scale-105"
          >
            View My Work
            <ArrowRight size={20} />
          </a>

          <a
            href="#contact"
            className="px-8 py-4 border-2 border-purple-400 hover:border-purple-300 text-purple-300 hover:text-white rounded-lg font-semibold transition-all duration-300 hover:bg-purple-500/10"
          >
            Get In Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex gap-6 justify-center items-center mt-12">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-700/50 hover:bg-purple-600 rounded-lg transition-all duration-300 transform hover:scale-110"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-700/50 hover:bg-purple-600 rounded-lg transition-all duration-300 transform hover:scale-110"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-purple-300 rounded-full flex items-center justify-center">
          <div className="w-1 h-2 bg-purple-300 rounded-full animate-pulse"></div>
        </div>
      </div>
    </section>
  );
}
