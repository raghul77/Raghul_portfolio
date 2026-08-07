import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Users, Terminal, CheckCircle2, Sparkles } from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'PROGRAMMING & CORE',
    icon: Code,
    color: '#FF6B35',
    skills: [
      { name: 'Java', desc: 'Object-Oriented Programming & Application Logic' },
      { name: 'Python', desc: 'Data Analytics & AI Scripting' },
      { name: 'SQL', desc: 'Relational Database Queries & Schema Design' },
      { name: 'Git / Version Control', desc: 'Branching, Merging & Code Repository Management' },
    ],
  },
  {
    id: 'technical_ai',
    title: 'TECHNICAL & AI / ML',
    icon: Cpu,
    color: '#00D9FF',
    skills: [
      { name: 'Machine Learning', desc: 'Predictive Modeling & Pattern Recognition' },
      { name: 'Machine Learning Fundamentals', desc: 'Supervised/Unsupervised Learning Principles' },
      { name: 'Embedded Systems', desc: 'Microcontroller Programming & Sensor Interfacing' },
      { name: 'Power Management Architecture', desc: 'Harvested Energy Regulation & Storage Systems' },
      { name: 'Energy Harvesting', desc: 'Mechanical Locomotion Power Conversion' },
    ],
  },
  {
    id: 'soft_skills',
    title: 'SOFT SKILLS & LEADERSHIP',
    icon: Users,
    color: '#F7C948',
    skills: [
      { name: 'Leadership', desc: 'Team Motivation & Strategic Execution under Pressure' },
      { name: 'Teamwork', desc: 'Collaborative Problem Solving & Communication' },
      { name: 'Problem Solving', desc: 'Analytical Approach to Complex Engineering Tasks' },
      { name: 'Time Management', desc: 'Prioritization & Deadline Adherence' },
      { name: 'Effective Communication', desc: 'Clear Technical Documentation & Verbal Skills' },
      { name: 'Proactive Attitude', desc: 'Continuous Learning & Self-Driven Growth' },
    ],
  },
];

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  return (
    <section id="skills" className="py-24 relative bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#FF6B35] tracking-widest uppercase mb-2">
            <Terminal size={14} />
            <span>CAPABILITIES</span>
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#F5F7FA]">
            TECHNICAL & SOFT SKILLS
          </h2>
          <p className="font-sans text-[#9CA3AF] text-sm sm:text-base mt-2 max-w-2xl">
            Cleanly categorized expertise supported directly by practical project execution, academic training, and sports achievements.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#F7C948] mt-4 rounded-full" />
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center gap-3 mb-10">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-2 rounded-lg font-mono text-xs font-medium transition-all ${
              activeTab === 'all'
                ? 'bg-[#FF6B35] text-[#080A12] font-bold shadow-md shadow-[#FF6B35]/20'
                : 'bg-[#080A12] text-[#9CA3AF] hover:text-white border border-white/10'
            }`}
          >
            ALL SKILLS
          </button>
          {SKILL_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-4 py-2 rounded-lg font-mono text-xs font-medium transition-all ${
                activeTab === cat.id
                  ? 'bg-[#00D9FF] text-[#080A12] font-bold shadow-md shadow-[#00D9FF]/20'
                  : 'bg-[#080A12] text-[#9CA3AF] hover:text-white border border-white/10'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {/* Categories Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.filter((cat) => activeTab === 'all' || activeTab === cat.id).map(
            (category, idx) => {
              const IconComp = category.icon;
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.15 }}
                  className="rounded-2xl bg-[#080A12] border border-white/10 p-6 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl group"
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                      <div
                        className="p-3 rounded-xl bg-[#111827] text-white border border-white/10"
                        style={{ color: category.color }}
                      >
                        <IconComp size={22} />
                      </div>
                      <h3 className="font-heading font-bold text-base text-[#F5F7FA] tracking-wide">
                        {category.title}
                      </h3>
                    </div>

                    {/* Skill Chips List */}
                    <div className="space-y-3">
                      {category.skills.map((skill, sIdx) => (
                        <motion.div
                          key={sIdx}
                          whileHover={{ x: 4 }}
                          className="p-3 rounded-xl bg-[#111827]/80 border border-white/5 hover:border-white/15 transition-all"
                        >
                          <div className="flex items-center gap-2 mb-1">
                            <CheckCircle2 size={14} style={{ color: category.color }} />
                            <span className="font-heading font-semibold text-sm text-[#F5F7FA]">
                              {skill.name}
                            </span>
                          </div>
                          <p className="font-sans text-xs text-[#9CA3AF] pl-5">
                            {skill.desc}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs font-mono text-[#9CA3AF]">
                    <span>Verified Qualification</span>
                    <Sparkles size={14} style={{ color: category.color }} />
                  </div>
                </motion.div>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}
