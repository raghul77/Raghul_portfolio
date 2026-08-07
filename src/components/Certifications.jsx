import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

const CERTIFICATIONS = [
  {
    title: 'MACHINE LEARNING',
    issuer: 'CAMBRIDGE',
    category: 'MACHINE LEARNING & PREDICTIVE ANALYTICS',
    description:
      'Foundation in machine learning concepts, statistical modeling, data preprocessing, and predictive analytics techniques.',
    color: '#00D9FF',
  },
  {
    title: 'ARTIFICIAL INTELLIGENCE',
    issuer: 'INFOSYS',
    category: 'AI & REAL-WORLD APPLICATIONS',
    description:
      'Foundational knowledge of Artificial Intelligence concepts, machine intelligence frameworks, and real-world problem-solving applications.',
    color: '#FF6B35',
  },
  {
    title: 'JAVA CERTIFICATION',
    issuer: 'JAVA APPLICATION DEVELOPMENT',
    category: 'PROGRAMMING & OBJECT-ORIENTED DESIGN',
    description:
      'Certification and training in Java programming fundamentals, Object-Oriented Programming (OOP), code reviews, and software testing.',
    color: '#F7C948',
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 relative bg-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#F7C948] tracking-widest uppercase mb-2">
            <Award size={14} />
            <span>VERIFIED CREDENTIALS</span>
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-5xl text-[#F5F7FA]">
            CERTIFICATIONS
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-[#F7C948] to-[#00D9FF] mt-4 rounded-full" />
        </div>

        {/* Certifications Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {CERTIFICATIONS.map((cert, idx) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="rounded-2xl bg-[#080A12] border border-white/10 p-6 flex flex-col justify-between hover:border-white/20 transition-all shadow-xl group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-[10px] font-mono font-bold tracking-wider"
                    style={{ color: cert.color }}
                  >
                    {cert.issuer}
                  </span>
                  <ShieldCheck size={18} style={{ color: cert.color }} />
                </div>

                <h3 className="font-heading font-bold text-xl text-[#F5F7FA] mb-1 group-hover:text-white transition-colors">
                  {cert.title}
                </h3>
                <span className="font-mono text-xs text-[#9CA3AF] block mb-4">
                  {cert.category}
                </span>

                <p className="font-sans text-sm text-[#9CA3AF] leading-relaxed mb-6">
                  {cert.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center justify-between font-mono text-xs text-[#9CA3AF]">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={14} className="text-[#00D9FF]" />
                  <span>Resume Confirmed</span>
                </div>
                <Sparkles size={14} style={{ color: cert.color }} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
