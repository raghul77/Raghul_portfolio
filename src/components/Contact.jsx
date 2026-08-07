import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Github, Linkedin, Check, Sparkles, MessageSquare } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 relative bg-[#080A12]">
      {/* Background Ambient Orbs */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#00D9FF]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF6B35]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs text-[#00D9FF] tracking-widest uppercase mb-2">
            <MessageSquare size={14} />
            <span>GET IN TOUCH</span>
          </div>
          <h2 className="font-heading font-bold text-4xl sm:text-6xl text-[#F5F7FA]">
            LET'S BUILD SOMETHING
          </h2>
          <p className="font-sans text-[#9CA3AF] text-sm sm:text-base mt-2 max-w-xl">
            Whether you have a software development opportunity, engineering project, or technical inquiry, feel free to connect.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-[#00D9FF] via-[#FF6B35] to-[#F7C948] mt-4 rounded-full" />
        </div>

        {/* Contact Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* LEFT: Contact Direct Info */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              <h3 className="font-heading font-bold text-2xl text-[#F5F7FA]">
                CONTACT INFORMATION
              </h3>
              <p className="font-sans text-sm text-[#9CA3AF] leading-relaxed">
                Open to full-time roles, software engineering internships, AI/ML research collaborations, and hardware-software system opportunities.
              </p>

              {/* Direct Info Items */}
              <div className="space-y-4 pt-2">
                <a
                  href="mailto:raghul1472005@gmail.com"
                  className="p-4 rounded-xl bg-[#111827] border border-white/10 hover:border-[#00D9FF]/50 flex items-center gap-4 group transition-all"
                >
                  <div className="p-3 rounded-lg bg-[#080A12] text-[#00D9FF] group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#9CA3AF] block">EMAIL</span>
                    <span className="font-heading font-semibold text-sm text-[#F5F7FA] group-hover:text-[#00D9FF] transition-colors">
                      raghul1472005@gmail.com
                    </span>
                  </div>
                </a>

                <div className="p-4 rounded-xl bg-[#111827] border border-white/10 flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#080A12] text-[#FF6B35]">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#9CA3AF] block">PHONE</span>
                    <span className="font-heading font-semibold text-sm text-[#F5F7FA]">
                      +91 9659344477
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#111827] border border-white/10 flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-[#080A12] text-[#F7C948]">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-[#9CA3AF] block">LOCATION</span>
                    <span className="font-heading font-semibold text-sm text-[#F5F7FA]">
                      Tiruppur, Tamil Nadu, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <span className="font-mono text-xs text-[#9CA3AF] block mb-3">CONNECT ONLINE</span>
              <div className="flex gap-4">
                <a
                  href="https://github.com/raghul77"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#111827] border border-white/10 hover:border-[#00D9FF]/50 text-[#F5F7FA] hover:text-[#00D9FF] font-mono text-xs font-semibold flex items-center gap-2 transition-all"
                >
                  <Github size={16} />
                  <span>GitHub</span>
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-xl bg-[#111827] border border-white/10 hover:border-[#00D9FF]/50 text-[#F5F7FA] hover:text-[#00D9FF] font-mono text-xs font-semibold flex items-center gap-2 transition-all"
                >
                  <Linkedin size={16} />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl bg-[#111827] border border-white/10 p-8 shadow-2xl"
            >
              <h3 className="font-heading font-bold text-2xl text-[#F5F7FA] mb-6">
                SEND A MESSAGE
              </h3>

              {submitted ? (
                <div className="p-6 rounded-xl bg-[#00D9FF]/10 border border-[#00D9FF]/40 text-center space-y-3">
                  <div className="w-12 h-12 rounded-full bg-[#00D9FF] text-[#080A12] flex items-center justify-center mx-auto">
                    <Check size={24} />
                  </div>
                  <h4 className="font-heading font-bold text-lg text-[#F5F7FA]">
                    Message Sent Successfully!
                  </h4>
                  <p className="font-sans text-sm text-[#9CA3AF]">
                    Thank you for reaching out, Raghul will respond to your message promptly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="font-mono text-xs text-[#9CA3AF] block mb-2">
                      YOUR NAME
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#080A12] border border-white/10 text-[#F5F7FA] font-sans text-sm focus:outline-none focus:border-[#00D9FF] transition-all"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-xs text-[#9CA3AF] block mb-2">
                      EMAIL ADDRESS
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="name@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#080A12] border border-white/10 text-[#F5F7FA] font-sans text-sm focus:outline-none focus:border-[#00D9FF] transition-all"
                    />
                  </div>

                  <div>
                    <label className="font-mono text-xs text-[#9CA3AF] block mb-2">
                      YOUR MESSAGE
                    </label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Write your message or project inquiry..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-[#080A12] border border-white/10 text-[#F5F7FA] font-sans text-sm focus:outline-none focus:border-[#00D9FF] transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#FF6B35] to-[#00D9FF] text-[#080A12] font-heading font-bold text-sm tracking-wider shadow-lg hover:shadow-[#FF6B35]/30 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <span>SENDING...</span>
                    ) : (
                      <>
                        <span>SEND MESSAGE</span>
                        <Send size={16} />
                      </>
                    )}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
