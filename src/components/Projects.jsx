import React from 'react';
import { motion } from 'framer-motion';
import { FolderGit2, Sparkles } from 'lucide-react';
import CoreProject from './CoreProject';
import ProjectCard from './ProjectCard';

const COMPLETED_PROJECTS = [
  {
    index: '02',
    title: "RAGHUL'S HEALTH INSIGHTS",
    category: 'HEALTH ANALYTICS & DASHBOARD',
    description:
      'A responsive health analytics web application that enables users to monitor and visualize personal health metrics through an interactive dashboard. Features secure data handling and backend integration for managing user health records.',
    tags: ['Python', 'Streamlit', 'Data Analytics', 'Health Metrics'],
    github: 'https://github.com/raghul77/Raghul-Health-Insights',
    demo: 'https://raghul-health-insights-k3exbawrtvkj3gzq6xt5x9.streamlit.app/',
  },
  {
    index: '03',
    title: 'EARLY DETECTION OF WHEAT DISEASES',
    category: 'AI & COMPUTER VISION',
    description:
      'An AI-based system designed to detect wheat diseases from leaf images and support early diagnosis. Provides early diagnosis and treatment recommendations based on machine learning analysis.',
    tags: ['Python', 'Machine Learning', 'Computer Vision', 'Leaf Diagnosis'],
    github: 'https://github.com/raghul77/Early-Detection-of-Wheat-Diseases',
    demo: 'https://early-detection-of-wheat-diseases.vercel.app/',
  },
  {
    index: '04',
    title: 'AI-POWERED MOBILE PLATFORM FOR DEMOCRATIZING SPORTS TALENT ASSESSMENT',
    category: 'AI & SPORTS PLATFORM',
    description:
      'An AI-powered mobile web platform designed for democratizing sports talent assessment, performance analytics, and player evaluation.',
    tags: ['AI Platform', 'Sports Analytics', 'Mobile First', 'Web System'],
    github: 'https://github.com/raghul77/Al-Powered-Mobile-Platform-for-Democratizing-Sports-Talent-Assessment-main',
    demo: 'https://raghul77.github.io/Al-Powered-Mobile-Platform-for-Democratizing-Sports-Talent-Assessment-main/',
  },
  {
    index: '05',
    title: 'SHOPPINGGPT',
    category: 'AI SHOPPING ASSISTANT',
    description:
      'An AI-powered conversational shopping assistant platform for seamless user query resolution, smart product search, and intelligent recommendation workflows.',
    tags: ['Python', 'LLM / AI', 'Shopping Assistant', 'Web App'],
    github: 'https://github.com/raghul77/ShoppingGPT',
    demo: 'https://shoppinggpt-cu1u.onrender.com/',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 relative bg-[#080A12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#00D9FF] tracking-widest uppercase mb-2">
            <FolderGit2 size={14} />
            <span>PORTFOLIO SHOWCASE</span>
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#F5F7FA]">
            FEATURED & COMPLETED PROJECTS
          </h2>
          <p className="font-sans text-[#9CA3AF] text-sm sm:text-base mt-2 max-w-2xl">
            Highlighting engineering solutions spanning mechanical energy harvesting, AI health analytics, computer vision disease detection, sports talent evaluation, and AI shopping assistants.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00D9FF] to-[#FF6B35] mt-4 rounded-full" />
        </div>

        {/* 1. CORE FEATURED PROJECT (Dominant Layout) */}
        <CoreProject />

        {/* 2. OTHER COMPLETED PROJECTS GRID */}
        <div className="mb-8 flex items-center justify-between">
          <h3 className="font-heading font-bold text-xl text-[#F5F7FA] flex items-center gap-2">
            <span>OTHER COMPLETED PROJECTS</span>
            <Sparkles size={16} className="text-[#F7C948]" />
          </h3>
          <span className="font-mono text-xs text-[#9CA3AF]">
            Showcasing Live Applications & Repositories
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {COMPLETED_PROJECTS.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
