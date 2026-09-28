import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  User,
  Clock,
  Share2,
  Smartphone,
  Target,
  FileSearch,
  FileText,
  Users,
  AlertTriangle,
  CheckCircle2,
  Building2,
  Folder,
  Calendar,
  UploadCloud,
  Check,
  Settings,
  ShieldCheck,
  Layers,
  Lightbulb,
  Sparkles,
  RefreshCw,
  Code2,
  Briefcase,
  FilePlus,
  Eye,
  Lock,
} from 'lucide-react';

import heroPhones from '../assets/projects/cleardoks/hero-phones.png';
import problemBuilding from '../assets/projects/cleardoks/problem-building.png';
import wireframesRow from '../assets/projects/cleardoks/wireframes-row.png';
import wireframeToUi from '../assets/projects/cleardoks/wireframe-to-ui.png';
import finalScreensRow from '../assets/projects/cleardoks/final-screens-row.png';

export default function ClearDoksCaseStudy() {
  const [activeFlowTab, setActiveFlowTab] = useState('Add a Document');

  const heroTags = ['Product Design', 'UX Research', 'Interaction Design', 'Mobile App'];

  const overviewNodes = [
    {
      icon: User,
      label: 'My Role',
      desc: 'Product Designer & Developer',
    },
    {
      icon: Clock,
      label: 'Duration',
      desc: '2 Months (2–3 hrs/day)',
    },
    {
      icon: Share2,
      label: 'Project Type',
      desc: 'Self-initiated',
    },
    {
      icon: Smartphone,
      label: 'Platform',
      desc: 'Mobile (iOS/Android)',
    },
    {
      icon: 'figma',
      label: 'Tools',
      desc: 'Figma + LLMs',
    },
    {
      icon: Target,
      label: 'Focus',
      desc: 'UX Research, Interaction Design, UI Design, Prototyping',
    },
  ];

  const userPersonas = [
    {
      initials: 'PO',
      role: 'Property Owner',
      gradient: 'from-pink-400 to-indigo-500',
      points: [
        'Owns multiple properties',
        'Needs quick access to documents',
        'Wants reminders for expiring documents',
      ],
    },
    {
      initials: 'PM',
      role: 'Property Manager',
      gradient: 'from-cyan-400 to-blue-600',
      points: [
        'Manages documents for multiple clients',
        'Handles regular updates',
        'Needs structured organization',
      ],
    },
    {
      initials: 'CP',
      role: 'Construction Professional',
      gradient: 'from-emerald-400 to-teal-600',
      points: [
        'Works with multiple projects',
        'Deals with regulatory documents',
        'Needs easy document sharing',
      ],
    },
  ];

  const iaTree = {
    root: 'ClearDoks',
    branches: [
      {
        category: 'Property',
        items: ['Property List', 'Add Property', 'Property Details'],
      },
      {
        category: 'Documents',
        items: ['Document List', 'Add Document', 'Document Details', 'Update Document'],
      },
      {
        category: 'Account',
        items: ['Profile', 'Edit Profile', 'Settings', 'Password Manager'],
      },
    ],
  };

  const flowTabs = ['Add a Document', 'Add a Property', 'Update a Document', 'Login Flow'];

  const flowSteps = [
    { label: 'Property', icon: Building2 },
    { label: 'Documents', icon: FileText },
    { label: 'Add Document', icon: FilePlus },
    { label: 'Enter Details & Upload', icon: UploadCloud },
    { label: 'Save', icon: Check },
    { label: 'Document Details', icon: FileText },
  ];

  const wireframeLabels = ['Login', 'Dashboard', 'Documents', 'Add Document', 'Document Details'];

  const finalScreenLabels = [
    'Dashboard',
    'Add Property',
    'Document List',
    'Add Document',
    'Document Details',
    'Notifications',
    'Profile',
    'Settings',
    'Password Manager',
  ];

  const improvements = [
    'Better visual hierarchy',
    'Clearer property cards',
    'More prominent actions',
    'Consistent navigation',
    'Improved information structure',
  ];

  const devWorkflow = [
    { label: 'Research', icon: FileSearch },
    { label: 'Wireframes', icon: Layers },
    { label: 'UI Design', icon: Sparkles },
    { label: 'Prototype', icon: Smartphone },
    { label: 'Development (LLMs)', icon: Code2 },
    { label: 'Iteration', icon: RefreshCw },
  ];

  const outcomes = [
    {
      title: 'Structured property-document relationship',
      desc: 'Documents organized strictly by physical property entity.',
      icon: Building2,
      bg: 'bg-[#F4F8FD]',
      border: 'border-blue-100/70',
      iconColor: 'text-[#0D62F0]',
    },
    {
      title: 'Complete end-to-end document management flow',
      desc: 'Seamless upload, categorization, update, and search journeys.',
      icon: Folder,
      bg: 'bg-[#F0FDF4]',
      border: 'border-emerald-100/70',
      iconColor: 'text-[#10B981]',
    },
    {
      title: 'Clean and consistent mobile experience',
      desc: 'Unified design system and component language across all screens.',
      icon: Smartphone,
      bg: 'bg-[#FFFBEB]',
      border: 'border-amber-100/70',
      iconColor: 'text-[#F59E0B]',
    },
  ];

  const learnings = [
    'Start with structure before aesthetics.',
    'Context makes information easier to understand.',
    'Screens are only part of the experience.',
    'Design and development inform each other.',
  ];

  const nextSteps = [
    'Continue product development',
    'Conduct more structured user testing',
    'Explore advanced features (sharing, collaboration, reminders)',
  ];

  return (
    <div className="min-h-screen bg-white text-left font-sans text-slate-800 antialiased selection:bg-[#0D62F0] selection:text-white">
      {/* ====================================================
          TOP NAVIGATION BAR
          ==================================================== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 h-16 sm:h-18 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-[#0D62F0]/10 border border-[#0D62F0]/20 flex items-center justify-center text-[#0D62F0]">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="m9 15 2 2 4-4" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-xl font-extrabold text-[#08132A] tracking-tight">
              Clear<span className="text-[#0D62F0]">Doks</span>
            </span>
          </Link>

          <div className="flex items-center gap-8">
            <nav className="hidden md:flex items-center gap-7 text-sm font-semibold text-slate-600">
              <Link to="/work" className="hover:text-[#0D62F0] transition-colors">
                Work
              </Link>
              <Link to="/about" className="hover:text-[#0D62F0] transition-colors">
                About
              </Link>
              <Link to="/contact" className="hover:text-[#0D62F0] transition-colors">
                Contact
              </Link>
            </nav>

            <a
              href="#wireframes"
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#0B409C] hover:bg-[#093480] text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow-blue-glow transition-all"
            >
              <span>View Prototype</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      {/* ====================================================
          HERO SECTION (Compact spacing, larger fonts)
          ==================================================== */}
      <section className="relative overflow-hidden pt-8 sm:pt-10 pb-8 sm:pb-10 border-b border-slate-100">
        <div className="absolute top-0 right-0 w-3/5 h-full bg-gradient-to-l from-[#E6F0FA]/50 via-[#F3F8FD]/20 to-transparent pointer-events-none -z-0"></div>

        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column */}
            <div className="lg:col-span-6 xl:col-span-7 pr-0 lg:pr-4">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none mb-3">
                <span className="text-[#08132A]">Clear</span>
                <span className="text-[#0D62F0]">Doks</span>
              </h1>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#0B132B] tracking-tight leading-snug mb-4">
                Simplifying property <br />
                document management
              </h2>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl mb-6 font-normal">
                A mobile-first product concept designed to help property owners and property management teams organize, access and manage important documents from one centralized experience.
              </p>

              {/* Tags */}
              <div className="flex flex-wrap items-center gap-2.5 mb-7">
                {heroTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-1.5 rounded-full bg-[#F4F8FD] border border-blue-200/70 text-slate-700 text-xs sm:text-sm font-semibold shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#wireframes"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#0B409C] hover:bg-[#093480] text-white font-bold text-sm shadow-md hover:shadow-blue-glow transition-all"
                >
                  <span>View Prototype</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-white hover:bg-slate-50 text-[#0B409C] border border-blue-200/90 font-bold text-sm shadow-2xs hover:border-[#0B409C] transition-all"
                >
                  <span>See Full Case Study</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column */}
            <div className="lg:col-span-6 xl:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[540px] lg:max-w-none">
                <img
                  src={heroPhones}
                  alt="ClearDoks Mobile Mockup"
                  className="w-full h-auto object-contain block drop-shadow-xl"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          01 · PROJECT OVERVIEW
          ==================================================== */}
      <section id="overview" className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">01</span>
            <span className="text-slate-500">PROJECT OVERVIEW</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                At a glance
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                ClearDoks is a self-initiated mobile product concept focused on simplifying property document management. The goal is to bring property information, document storage, updates, and account management into a single, easy to use mobile experience.
              </p>
            </div>

            <div className="lg:col-span-7 bg-[#F4F8FD] rounded-[24px] p-5 sm:p-6 border border-blue-100/70 shadow-2xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
                {overviewNodes.map((node, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-2xl bg-[#E1EDFC] text-[#0D62F0] flex items-center justify-center mb-1.5 shadow-2xs">
                      {node.icon === 'figma' ? (
                        <svg className="w-5 h-5" viewBox="0 0 38 57" fill="none">
                          <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE"/>
                          <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83"/>
                          <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262"/>
                          <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E"/>
                          <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF"/>
                        </svg>
                      ) : (
                        <node.icon className="w-5 h-5 stroke-[2]" />
                      )}
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#0B1020] mb-0.5 leading-tight">
                      {node.label}
                    </div>
                    <div className="text-xs text-slate-500 font-medium leading-tight">
                      {node.desc}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          02 · THE PROBLEM
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">02</span>
            <span className="text-slate-500">THE PROBLEM</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-6 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight leading-tight mb-3">
                Property documents are scattered, <br />
                hard to manage and easy to lose track of.
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-4">
                People in construction, real estate and property management deal with multiple documents across different properties, often stored in different places, making it difficult to find, update and maintain them.
              </p>

              <div className="bg-[#F4F8FD] rounded-[24px] p-4 sm:p-5 border border-blue-100/70 shadow-2xs">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-[#E1EDFC] text-[#0D62F0] flex items-center justify-center shrink-0">
                    <FileSearch className="w-5 h-5 stroke-[1.8]" />
                  </div>
                  <div>
                    <h4 className="text-sm sm:text-base font-extrabold text-[#08132A] mb-0.5">
                      Design Challenge
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                      How might we create a mobile experience that makes property and document management simple, structured and easy to navigate?
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 relative flex flex-col items-center">
              <div className="w-full rounded-[24px] overflow-hidden shadow-sm bg-[#E9F3FC]">
                <img
                  src={problemBuilding}
                  alt="Modern Architecture"
                  className="w-full h-auto object-cover block"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          03 · USER DISCOVERY
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">03</span>
            <span className="text-slate-500">USER DISCOVERY</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                Learning from people in the field
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                I had informal conversations with my cousin and his friends who work in construction, real estate and property management to understand their document management challenges.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="bg-[#F0F6FE] rounded-[24px] p-5 border border-blue-100/70 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-white text-[#0D62F0] flex items-center justify-center mb-2.5 shadow-2xs">
                  <Users className="w-5 h-5 stroke-[2]" />
                </div>
                <h4 className="text-xs sm:text-sm font-extrabold text-[#08132A] mb-1.5">
                  Who I spoke to
                </h4>
                <ul className="text-xs sm:text-sm text-slate-600 space-y-1 font-normal">
                  <li>• Construction staff</li>
                  <li>• Real estate agents</li>
                  <li>• Property managers</li>
                </ul>
              </div>

              <div className="bg-[#F0FDF4] rounded-[24px] p-5 border border-emerald-100/70 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-white text-[#10B981] flex items-center justify-center mb-2.5 shadow-2xs">
                  <CheckCircle2 className="w-5 h-5 stroke-[2]" />
                </div>
                <h4 className="text-xs sm:text-sm font-extrabold text-[#08132A] mb-1.5">
                  What I explored
                </h4>
                <ul className="text-xs sm:text-sm text-slate-600 space-y-1 font-normal">
                  <li>• How they organize files</li>
                  <li>• Search & find speed</li>
                  <li>• Document updates</li>
                </ul>
              </div>

              <div className="bg-[#FFFBEB] rounded-[24px] p-5 border border-amber-100/70 shadow-2xs">
                <div className="w-9 h-9 rounded-xl bg-white text-[#F59E0B] flex items-center justify-center mb-2.5 shadow-2xs">
                  <Lightbulb className="w-5 h-5 stroke-[2]" />
                </div>
                <h4 className="text-xs sm:text-sm font-extrabold text-[#08132A] mb-1.5">
                  Key Insight
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                  Organize documents around the property they belong to.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          04 · USER PERSONAS
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">04</span>
            <span className="text-slate-500">USER PERSONAS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-5 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                Key user types
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                Based on my conversations, I identified a few primary user types.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {userPersonas.map((persona, idx) => (
                <div key={idx} className="bg-[#F4F8FD] rounded-[24px] p-5 border border-blue-100/70 shadow-2xs">
                  <div className="flex items-center gap-3 mb-2.5">
                    <div className={`w-9 h-9 rounded-full bg-gradient-to-tr ${persona.gradient} flex items-center justify-center text-white font-bold text-xs shadow-xs`}>
                      {persona.initials}
                    </div>
                    <h4 className="text-xs sm:text-sm font-extrabold text-[#08132A]">
                      {persona.role}
                    </h4>
                  </div>
                  <ul className="text-xs sm:text-sm text-slate-600 space-y-1 font-normal">
                    {persona.points.map((pt, pIdx) => (
                      <li key={pIdx}>• {pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          05 · INFORMATION ARCHITECTURE
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">05</span>
            <span className="text-slate-500">INFORMATION ARCHITECTURE</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                A simple and scalable structure
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                The product is organized around the relationship between properties and their documents.
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#F4F8FD] rounded-[28px] p-5 sm:p-6 border border-blue-100/70 shadow-2xs">
              <div className="flex flex-col items-center">
                <div className="px-6 py-2 rounded-xl bg-[#0B409C] text-white font-bold text-xs sm:text-sm mb-5 shadow-xs">
                  {iaTree.root}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 w-full">
                  {iaTree.branches.map((b, idx) => (
                    <div key={idx} className="bg-white rounded-2xl p-4 border border-blue-100 text-center shadow-2xs">
                      <div className="px-3 py-1.5 rounded-lg bg-[#E1EDFC] text-[#0D62F0] font-bold text-xs sm:text-sm mb-2.5">
                        {b.category}
                      </div>
                      <div className="space-y-1">
                        {b.items.map((it, itIdx) => (
                          <div key={itIdx} className="px-2.5 py-1 rounded-md bg-slate-50 text-xs text-slate-600 font-medium">
                            {it}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          06 · USER FLOWS
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">06</span>
            <span className="text-slate-500">USER FLOWS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                Key user journeys
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal mb-3">
                Mapping the core flows to ensure a smooth and intuitive experience:
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#F4F8FD] rounded-[28px] p-5 sm:p-6 border border-blue-100/70 shadow-2xs space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                {flowTabs.map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveFlowTab(tab)}
                    className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-bold transition-all ${
                      activeFlowTab === tab
                        ? 'bg-[#0B409C] text-white shadow-2xs'
                        : 'bg-white text-slate-600 border border-blue-100 hover:bg-slate-50'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                {flowSteps.map((st, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex-1 min-w-[80px] bg-white rounded-2xl p-2.5 border border-blue-100 text-center shadow-2xs">
                      <div className="w-8 h-8 rounded-xl bg-[#E1EDFC] text-[#0D62F0] flex items-center justify-center mx-auto mb-1">
                        <st.icon className="w-4 h-4 stroke-[2]" />
                      </div>
                      <div className="text-[11px] font-bold text-[#08132A] leading-tight">
                        {st.label}
                      </div>
                    </div>
                    {idx < flowSteps.length - 1 && (
                      <span className="text-blue-300 font-bold hidden sm:block">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          07 · WIREFRAMES
          ==================================================== */}
      <section id="wireframes" className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">07</span>
            <span className="text-slate-500">WIREFRAMES</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                Exploring the experience
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                I created low-fidelity wireframes to validate the structure, navigation and content hierarchy before moving to visual design.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="w-full bg-[#F4F8FD] rounded-[28px] p-4 border border-blue-100/70 shadow-2xs">
                <img
                  src={wireframesRow}
                  alt="ClearDoks Wireframes Row"
                  className="w-full h-auto object-contain block rounded-2xl"
                  loading="lazy"
                />
                <div className="grid grid-cols-5 gap-1 text-center mt-2 text-[10px] sm:text-xs font-semibold text-slate-500">
                  {wireframeLabels.map((s, idx) => (
                    <span key={idx}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          08 · DESIGN SYSTEM
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">08</span>
            <span className="text-slate-500">DESIGN SYSTEM</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                A clean and consistent <br />
                visual language
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                A simple, professional design system to ensure consistency across the app.
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#F4F8FD] rounded-[28px] p-5 sm:p-6 border border-blue-100/70 shadow-2xs space-y-5">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#08132A] mb-2.5 uppercase tracking-wider">
                  Color Palette
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 text-center">
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#0D62F0] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-slate-700">Primary</div>
                    <div className="text-[10px] text-slate-400 font-mono">#0D62F0</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#0B409C] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-slate-700">Secondary</div>
                    <div className="text-[10px] text-slate-400 font-mono">#0B409C</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#10B981] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-slate-700">Success</div>
                    <div className="text-[10px] text-slate-400 font-mono">#10B981</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#F59E0B] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-slate-700">Warning</div>
                    <div className="text-[10px] text-slate-400 font-mono">#F59E0B</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#EF4444] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-slate-700">Error</div>
                    <div className="text-[10px] text-slate-400 font-mono">#EF4444</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#64748B] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-slate-700">Gray</div>
                    <div className="text-[10px] text-slate-400 font-mono">#64748B</div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-blue-100">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#08132A] mb-2 uppercase tracking-wider">
                    Typography
                  </h4>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-extrabold text-[#08132A]">Aa</span>
                    <div className="text-xs sm:text-sm text-slate-600 space-y-0.5">
                      <div><strong className="text-slate-800">Heading 1:</strong> Bold / 24px</div>
                      <div><strong className="text-slate-800">Heading 2:</strong> SemiBold / 18px</div>
                      <div><strong className="text-slate-800">Body:</strong> Regular / 14px</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button className="px-4 py-2 rounded-xl bg-[#0B409C] text-white font-bold text-xs shadow-2xs">
                    Primary Button
                  </button>
                  <button className="px-4 py-2 rounded-xl bg-white border border-blue-200 text-[#0B409C] font-bold text-xs shadow-2xs">
                    Secondary Button
                  </button>
                  <div className="px-3 py-1.5 rounded-xl bg-white border border-blue-100 text-xs text-slate-700 flex items-center gap-2">
                    <Building2 className="w-3.5 h-3.5 text-[#0D62F0]" />
                    <span>Grand View</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          09 · FROM WIREFRAME TO FINAL UI
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">09</span>
            <span className="text-slate-500">FROM WIREFRAME TO FINAL UI</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                Refining the experience
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                The wireframes helped establish the structure, and the final design introduced a clearer visual hierarchy and improved usability.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
              <div className="md:col-span-7 bg-[#F4F8FD] rounded-[28px] p-4 border border-blue-100/70 shadow-2xs">
                <img
                  src={wireframeToUi}
                  alt="Wireframe to Final UI Side-by-side"
                  className="w-full h-auto object-contain block rounded-2xl"
                  loading="lazy"
                />
              </div>

              <div className="md:col-span-5 bg-[#F4F8FD] rounded-[24px] p-5 border border-blue-100/70 shadow-2xs">
                <h4 className="text-xs sm:text-sm font-bold text-[#08132A] mb-2.5 uppercase tracking-wider">
                  Key improvements
                </h4>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-700">
                  {improvements.map((imp, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#0D62F0] shrink-0" />
                      <span>{imp}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          10 · FINAL UI SCREENS
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">10</span>
            <span className="text-slate-500">FINAL UI SCREENS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                A seamless experience
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                A collection of key screens from the final design.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="w-full bg-[#F4F8FD] rounded-[28px] p-4 border border-blue-100/70 shadow-2xs">
                <img
                  src={finalScreensRow}
                  alt="ClearDoks Final Screens Showcase"
                  className="w-full h-auto object-contain block rounded-2xl"
                  loading="lazy"
                />
                <div className="grid grid-cols-9 gap-1 text-center mt-2 text-[8px] sm:text-[10px] font-semibold text-slate-500">
                  {finalScreenLabels.map((s, idx) => (
                    <span key={idx}>{s}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          11 · DEVELOPMENT
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">11</span>
            <span className="text-slate-500">DEVELOPMENT</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                Bringing the design to life
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                I am developing ClearDoks using LLM-assisted development workflows, allowing me to translate the designs into functional interfaces and iterate quickly.
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#F4F8FD] rounded-[28px] p-5 sm:p-6 border border-blue-100/70 shadow-2xs">
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                {devWorkflow.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex-1 min-w-[75px] bg-white rounded-xl p-2.5 border border-blue-100 text-center shadow-2xs">
                      <div className="w-8 h-8 rounded-lg bg-[#E1EDFC] text-[#0D62F0] flex items-center justify-center mx-auto mb-1">
                        <step.icon className="w-4 h-4 stroke-[2]" />
                      </div>
                      <div className="text-xs font-bold text-[#08132A] leading-tight">
                        {step.label}
                      </div>
                    </div>
                    {idx < devWorkflow.length - 1 && (
                      <span className="text-blue-300 font-bold hidden sm:block">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          12 · OUTCOME & IMPACT
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">12</span>
            <span className="text-slate-500">OUTCOME & IMPACT</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                A solid foundation for the future
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                The final concept brings property information, document management, updates, notifications and account settings into a single mobile experience.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {outcomes.map((out, idx) => (
                <div key={idx} className={`${out.bg} rounded-[24px] p-5 border ${out.border} shadow-2xs`}>
                  <div className={`w-9 h-9 rounded-xl bg-white ${out.iconColor} flex items-center justify-center mb-2.5 shadow-2xs`}>
                    <out.icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#08132A] mb-1">
                    {out.title}
                  </h4>
                  <p className="text-xs text-slate-600 font-normal">
                    {out.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          13 · LEARNINGS & NEXT STEPS
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-slate-100 bg-white">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-slate-400 font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-blue-50 text-[#0D62F0] flex items-center justify-center font-bold text-[10px]">13</span>
            <span className="text-slate-500">LEARNINGS & NEXT STEPS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#08132A] tracking-tight mb-2">
                What I learned
              </h3>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-normal">
                This project helped me understand the importance of structure, context and end-to-end thinking in product design.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#F4F8FD] rounded-[24px] p-5 sm:p-6 border border-blue-100/70 shadow-2xs space-y-2.5">
                <h4 className="text-xs sm:text-sm font-bold text-[#08132A] mb-2 uppercase tracking-wider">
                  Key Learnings
                </h4>
                {learnings.map((lrn, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0D62F0] shrink-0 mt-0.5" />
                    <span>{lrn}</span>
                  </div>
                ))}
              </div>

              <div className="bg-[#F4F8FD] rounded-[24px] p-5 sm:p-6 border border-blue-100/70 shadow-2xs space-y-2.5">
                <h4 className="text-xs sm:text-sm font-bold text-[#08132A] mb-2 uppercase tracking-wider">
                  Next Steps
                </h4>
                {nextSteps.map((nxt, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-[#0D62F0] shrink-0 mt-0.5" />
                    <span>{nxt}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          FOOTER
          ==================================================== */}
      <footer className="py-10 bg-white border-t border-slate-100">
        <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#0D62F0]/10 border border-[#0D62F0]/20 flex items-center justify-center text-[#0D62F0]">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <path d="m9 15 2 2 4-4" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <span className="text-base font-extrabold text-[#08132A] tracking-tight">
              Clear<span className="text-[#0D62F0]">Doks</span>
            </span>
          </Link>

          <div className="text-xs sm:text-sm text-slate-500 font-medium">
            Shubham Patil | Product Designer
          </div>
        </div>
      </footer>
    </div>
  );
}
