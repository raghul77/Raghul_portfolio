import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Users, Activity, Sparkles, Target } from 'lucide-react';

const ACHIEVEMENTS = [
  {
    title: 'STATE-LEVEL HANDBALL PLAYER',
    role: 'Handball Team Captain / Participant',
    highlights: [
      'Demonstrated high-pressure team leadership and strategic court communication.',
      'Fostered strong team coordination, strategic execution, and resilience.',
      'Maintained rigorous athletic discipline alongside engineering academic coursework.',
    ],
    icon: Trophy,
    color: '#F7C948',
    badge: 'STATE LEVEL',
  },
  {
    title: 'ATHLETICS — 400m STATE MEDALIST',
    role: 'Track & Field State Competitor',
    highlights: [
      'Achieved State Medalist recognition in the 400m athletic track event.',
      'Reflected unwavering personal focus, physical endurance, and consistency.',
      'Transferred competitive discipline and perseverance directly into engineering endeavors.',
    ],
    icon: Medal,
    color: '#FF6B35',
    badge: 'STATE MEDALIST',
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 relative bg-[#080A12]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#FF6B35] tracking-widest uppercase mb-2">
            <Trophy size={14} />
            <span>LEADERSHIP & SPORTS MINDSET</span>
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#F5F7FA]">
            ACHIEVEMENTS
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#FF6B35] to-[#F7C948] mt-4 rounded-full" />
        </div>

        {/* Achievement Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {ACHIEVEMENTS.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className="rounded-2xl bg-[#111827] border border-white/10 p-8 shadow-2xl hover:border-white/20 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <div
                      className="p-3.5 rounded-xl bg-[#080A12] border border-white/10"
                      style={{ color: item.color }}
                    >
                      <IconComp size={28} />
                    </div>
                    <span
                      className="px-3 py-1 rounded-full text-xs font-mono font-bold tracking-wider"
                      style={{
                        backgroundColor: `${item.color}15`,
                        color: item.color,
                        border: `1px solid ${item.color}40`,
                      }}
                    >
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="font-heading font-bold text-2xl text-[#F5F7FA] mb-1">
                    {item.title}
                  </h3>
                  <span className="font-mono text-xs text-[#00D9FF] block mb-6">
                    {item.role}
                  </span>

                  <div className="space-y-3 mb-6">
                    {item.highlights.map((point, pIdx) => (
                      <div key={pIdx} className="flex items-start gap-2.5">
                        <Target size={16} className="text-[#FF6B35] shrink-0 mt-0.5" />
                        <span className="font-sans text-sm text-[#9CA3AF] leading-relaxed">
                          {point}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-xs text-[#9CA3AF]">
                  <span>Teamwork &bull; Discipline &bull; Resilience</span>
                  <Sparkles size={14} style={{ color: item.color }} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
