import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, Footprints, BatteryCharging, Radio, Cpu, Sparkles, Award, FileText } from 'lucide-react';

const ENERGY_STEPS = [
  {
    step: '01',
    title: 'HUMAN FOOTSTEP',
    subtitle: 'Locomotion Input',
    desc: 'Kinetic energy generated from walking & running movement.',
    icon: Footprints,
    color: '#FF6B35',
  },
  {
    step: '02',
    title: 'MECHANICAL ENERGY',
    subtitle: 'Vibrational Force',
    desc: 'Low-frequency mechanical force captured via transducer floor tiles.',
    icon: Zap,
    color: '#F7C948',
  },
  {
    step: '03',
    title: 'ENERGY HARVESTING',
    subtitle: 'Piezoelectric Conversion',
    desc: 'Transduces mechanical strain into raw AC electrical pulses.',
    icon: BatteryCharging,
    color: '#00D9FF',
  },
  {
    step: '04',
    title: 'POWER MANAGEMENT',
    subtitle: 'Optimized Circuitry',
    desc: 'Low-loss rectification and impedance matching architecture.',
    icon: Cpu,
    color: '#FF6B35',
  },
  {
    step: '05',
    title: 'STORAGE / REGULATION',
    subtitle: 'Energy Reservoir',
    desc: 'Regulates harvested voltage for supercapacitors & micro-batteries.',
    icon: BatteryCharging,
    color: '#F7C948',
  },
  {
    step: '06',
    title: 'USABLE ELECTRICAL POWER',
    subtitle: 'System Output',
    desc: 'Powers low-power IoT sensors & wearable electronic devices.',
    icon: Radio,
    color: '#00D9FF',
  },
];

export default function CoreProject() {
  const [activeStep, setActiveStep] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="mb-20">
      {/* Featured Banner Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="relative rounded-3xl bg-[#080A12] border-2 border-[#FF6B35]/40 p-8 sm:p-12 shadow-2xl overflow-hidden group"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Futuristic Background Glows */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6B35]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#FF6B35]/20 transition-all duration-500" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00D9FF]/10 rounded-full blur-3xl pointer-events-none group-hover:bg-[#00D9FF]/20 transition-all duration-500" />

        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <span className="px-4 py-1.5 rounded-full bg-[#FF6B35]/15 border border-[#FF6B35]/40 text-[#FF6B35] font-mono text-xs font-bold tracking-wider flex items-center gap-1.5 shadow-md">
              <Sparkles size={14} />
              <span>⭐ CORE FEATURED PROJECT</span>
            </span>
            <span className="px-3 py-1.5 rounded-full bg-[#00D9FF]/15 border border-[#00D9FF]/40 text-[#00D9FF] font-mono text-xs font-semibold">
              SIH PROJECT
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-mono text-[#F7C948] bg-[#F7C948]/10 px-3 py-1.5 rounded-lg border border-[#F7C948]/30">
            <FileText size={14} />
            <span>PAPER PUBLISHED &bull; DECEMBER 2025</span>
          </div>
        </div>

        {/* Project Title & Description */}
        <div className="max-w-4xl mb-12">
          <h3 className="font-heading font-bold text-2xl sm:text-4xl text-[#F5F7FA] leading-tight mb-4 group-hover:text-white transition-colors">
            OPTIMIZED POWER MANAGEMENT ARCHITECTURE FOR LOW-FREQUENCY MECHANICAL ENERGY EXPLORATION FROM HUMAN LOCOMOTION
          </h3>
          <p className="font-sans text-base sm:text-lg text-[#9CA3AF] leading-relaxed">
            Designed an innovative engineering architecture that captures mechanical energy generated from human movement such as walking or running and converts it into usable electrical power. Incorporates an optimized power management system for storing and regulating harvested energy for low-power electronic devices.
          </p>
        </div>

        {/* ============================================================ */}
        {/* INTERACTIVE CONCEPTUAL ENERGY HARVESTING VISUALIZATION FLOW  */}
        {/* ============================================================ */}
        <div className="mb-12 pt-6 border-t border-white/10">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2 font-mono text-xs text-[#00D9FF] tracking-wider uppercase">
              <Zap size={16} />
              <span>SYSTEM ARCHITECTURE & ENERGY PULSE VISUALIZATION</span>
            </div>
            <span className="font-mono text-xs text-[#9CA3AF] hidden sm:block">
              [ Hover step to inspect node ]
            </span>
          </div>

          {/* Interactive Step Nodes Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3 relative">
            {ENERGY_STEPS.map((step, idx) => {
              const IconComp = step.icon;
              const isSelected = activeStep === idx;
              return (
                <motion.div
                  key={step.step}
                  onMouseEnter={() => setActiveStep(idx)}
                  whileHover={{ scale: 1.03 }}
                  className={`p-4 rounded-xl border transition-all cursor-pointer relative overflow-hidden ${
                    isSelected
                      ? 'bg-[#111827] border-[#00D9FF] shadow-lg shadow-[#00D9FF]/20'
                      : 'bg-[#111827]/50 border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Energy Pulse Line indicator */}
                  {isSelected && (
                    <motion.div
                      layoutId="pulseGlow"
                      className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#FF6B35] via-[#F7C948] to-[#00D9FF]"
                    />
                  )}

                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-xs text-[#9CA3AF] font-bold">
                      {step.step}
                    </span>
                    <IconComp
                      size={20}
                      style={{ color: isSelected ? '#00D9FF' : step.color }}
                    />
                  </div>

                  <h4 className="font-heading font-bold text-xs text-[#F5F7FA] mb-1 tracking-wide">
                    {step.title}
                  </h4>
                  <p className="font-mono text-[10px] text-[#9CA3AF] mb-2">
                    {step.subtitle}
                  </p>
                </motion.div>
              );
            })}
          </div>

          {/* Active Step Highlight Detail Panel */}
          <div className="mt-4 p-5 rounded-2xl bg-[#111827] border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-inner">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-xl bg-[#080A12] border border-[#00D9FF]/30 text-[#00D9FF]">
                <Zap size={24} className="animate-pulse" />
              </div>
              <div>
                <span className="font-mono text-xs text-[#FF6B35] font-bold block">
                  STAGE {ENERGY_STEPS[activeStep].step} &bull; {ENERGY_STEPS[activeStep].title}
                </span>
                <p className="font-sans text-sm text-[#F5F7FA] mt-0.5">
                  {ENERGY_STEPS[activeStep].desc}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-end sm:self-center">
              <span className="w-2 h-2 rounded-full bg-[#00D9FF] animate-ping" />
              <span className="font-mono text-xs text-[#00D9FF]">STATUS: ACTIVE REGULATION</span>
            </div>
          </div>
        </div>

        {/* Technical Tags & Meta */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-[#9CA3AF] mr-2">TECH STACK:</span>
            <span className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-xs font-mono text-[#F5F7FA]">
              Power Management Architecture
            </span>
            <span className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-xs font-mono text-[#F5F7FA]">
              Energy Harvesting
            </span>
            <span className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-xs font-mono text-[#F5F7FA]">
              Embedded Sensors
            </span>
            <span className="px-3 py-1 rounded-md bg-[#111827] border border-white/10 text-xs font-mono text-[#F5F7FA]">
              Voltage Regulation
            </span>
          </div>

          <div className="font-mono text-xs text-[#F7C948]">
            SIH National Exploration &bull; Dec 2025
          </div>
        </div>
      </motion.div>
    </div>
  );
}
