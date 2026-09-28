import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Copy, Check, Send, MapPin, Sparkles, ArrowUpRight, Linkedin, Instagram, Github, Globe } from 'lucide-react';
import { siteConfig } from '../data/siteConfig';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const getSocialIcon = (name) => {
    switch (name) {
      case 'LinkedIn':
        return Linkedin;
      case 'Instagram':
        return Instagram;
      case 'GitHub':
        return Github;
      default:
        return Globe;
    }
  };

  return (
    <main className="pt-32 pb-24 min-h-screen bg-white text-left">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          
          {/* Left Column: Contact Info */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-blue-light border border-[#D9E6FF] text-brand-blue text-xs font-bold tracking-tag uppercase mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-blue"></span>
              GET IN TOUCH
            </div>

            <h1 className="hero-title font-extrabold text-brand-text mb-6 tracking-tight">
              Let's create something <span className="text-brand-blue">impactful.</span>
            </h1>

            <p className="text-base sm:text-lg text-brand-muted leading-relaxed mb-8">
              Whether you have an upcoming product launch, redesign project, or freelance inquiry, my inbox is always open.
            </p>

            {/* Email Copy Card */}
            <div className="p-5 rounded-2xl bg-brand-surface border border-brand-border/80 mb-8 shadow-xs">
              <div className="text-xs font-semibold text-brand-muted uppercase tracking-wider mb-2">
                DIRECT EMAIL
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono text-sm sm:text-base font-bold text-brand-text truncate">
                  {siteConfig.email}
                </span>
                <button
                  onClick={handleCopyEmail}
                  className="px-3.5 py-1.5 rounded-lg bg-white border border-brand-border text-xs font-bold text-brand-text hover:bg-brand-blue hover:text-white hover:border-transparent transition-all flex items-center gap-1.5 shadow-xs shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Cards */}
            <div>
              <div className="text-xs font-bold text-brand-muted uppercase tracking-wider mb-3">
                ONLINE PROFILES
              </div>
              <div className="grid grid-cols-2 gap-3">
                {siteConfig.socials.map((social) => {
                  const Icon = getSocialIcon(social.name);
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-3.5 rounded-xl bg-white border border-brand-border hover:border-brand-blue hover:shadow-soft flex items-center justify-between transition-all group"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-brand-blue" />
                        <span className="text-xs font-semibold text-brand-text group-hover:text-brand-blue">
                          {social.name}
                        </span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-brand-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-brand-surface border border-brand-border/80 shadow-soft">
              {formSubmitted ? (
                <div className="py-12 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-brand-text mb-2">Message Sent!</h3>
                  <p className="text-sm text-brand-muted max-w-md mx-auto mb-6">
                    Thank you for reaching out. I will review your message and get back to you within 24–48 hours.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-2.5 rounded-full bg-brand-blue text-white text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="text-xl font-bold text-brand-text mb-2">Send a Message</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-brand-text mb-1.5 uppercase tracking-wider">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Johnson"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-brand-border text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-brand-text mb-1.5 uppercase tracking-wider">
                        Your Email
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-white border border-brand-border text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-text mb-1.5 uppercase tracking-wider">
                      Subject / Project Scope
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="UI/UX Redesign, SaaS Product, Brand Identity..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-brand-border text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-text mb-1.5 uppercase tracking-wider">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your goals, timeline, and deliverables..."
                      className="w-full px-4 py-3 rounded-xl bg-white border border-brand-border text-sm text-brand-text focus:outline-none focus:ring-2 focus:ring-brand-blue/30 focus:border-brand-blue transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 rounded-xl bg-brand-blue text-white font-bold text-sm sm:text-base hover:bg-brand-blue-hover shadow-sm hover:shadow-blue-glow transition-all flex items-center justify-center gap-2"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
