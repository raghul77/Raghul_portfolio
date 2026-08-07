import React from 'react';
import { motion } from 'framer-motion';
import { Languages as LangIcon, Globe, CheckCircle2 } from 'lucide-react';

const LANGUAGES_DATA = [
  { name: 'English', level: 'Fluent', desc: 'Professional Technical & Verbal Communication' },
  { name: 'Tamil', level: 'Fluent / Native', desc: 'Native & Professional Communication' },
];

export default function Languages() {
  return (
    <section className="py-16 bg-[#111827] border-t border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#080A12] border border-white/10 text-[#00D9FF]">
              <Globe size={24} />
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-[#F5F7FA]">
                LANGUAGES SPOKEN
              </h3>
              <p className="font-mono text-xs text-[#9CA3AF]">
                Multilingual Communication Proficiency
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            {LANGUAGES_DATA.map((lang) => (
              <motion.div
                key={lang.name}
                whileHover={{ scale: 1.03 }}
                className="px-5 py-3 rounded-xl bg-[#080A12] border border-white/10 flex items-center gap-3 shadow-md"
              >
                <CheckCircle2 size={18} className="text-[#00D9FF]" />
                <div>
                  <span className="font-heading font-bold text-sm text-[#F5F7FA] block">
                    {lang.name}
                  </span>
                  <span className="font-mono text-xs text-[#FF6B35]">
                    {lang.level}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
