import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  User,
  Clock,
  Layers,
  Smartphone,
  Target,
  FileText,
  Users,
  CheckCircle2,
  Lightbulb,
  Building2,
  BookOpen,
  GraduationCap,
  DoorOpen,
  Calendar,
  LayoutGrid,
  Sparkles,
  Check,
  Zap,
  ShieldCheck,
  Send,
  Wand2,
  ChevronRight,
  School,
  Database,
  Server,
  Globe,
  Bot,
  Laptop,
  Compass,
  FileSearch,
  CheckSquare,
  HelpCircle,
  BarChart2,
  Cpu,
  RefreshCw,
  Sliders,
  Share2
} from 'lucide-react';

import heroMockup from '../assets/projects/unischedule/hero-mockup-clean.png';
import problemPapers from '../assets/projects/unischedule/problem-papers-clean.png';
import wireframesRow from '../assets/projects/unischedule/wireframes-row-clean.png';
import finalUiRow from '../assets/projects/unischedule/final-ui-row-clean.png';
import mobileScreensRow from '../assets/projects/unischedule/mobile-screens-row-clean.png';

export default function UniScheduleCaseStudy() {
  const heroTags = ['Product Design', 'UX/UI', 'Web Application', 'Interaction Design'];

  const overviewMetadata = [
    {
      label: 'MY ROLE',
      items: ['UX/UI Design', 'Product Design', 'Development'],
    },
    {
      label: 'DURATION',
      items: ['1–2 Months', '~4 hours/day'],
    },
    {
      label: 'PROJECT TYPE',
      items: ['Self-initiated'],
    },
    {
      label: 'PLATFORM',
      items: ['Web Application'],
    },
    {
      label: 'TOOLS',
      items: ['Figma', 'React', 'Vercel', 'LLM-assisted dev'],
    },
    {
      label: 'FOCUS',
      items: ['Academic Scheduling', 'Interaction Design'],
    },
  ];

  const iaChain = [
    { label: 'Departments', icon: Building2 },
    { label: 'Subjects', icon: BookOpen },
    { label: 'Faculty', icon: Users },
    { label: 'Classrooms', icon: DoorOpen },
    { label: 'Time Slots', icon: Clock },
    { label: 'Timetable', icon: Calendar },
  ];

  const iaEntities = [
    {
      title: 'Academic Data',
      desc: 'Departments, course structures, faculty rosters, semester calendars, and classroom inventory.',
      icon: Database,
    },
    {
      title: 'Scheduling Rules',
      desc: 'Workload limits, faculty availability windows, room capacity, and subject priority constraints.',
      icon: Sliders,
    },
    {
      title: 'Timetable Generation',
      desc: 'Algorithmic conflict-checking, automatic slot assignment, and draft schedule generation.',
      icon: Cpu,
    },
    {
      title: 'Timetable Management',
      desc: 'Interactive schedule adjustments, dispute resolution, room reallocations, and final publication.',
      icon: LayoutGrid,
    },
  ];

  const flowSteps = [
    {
      step: '01',
      title: 'SET UP DATA',
      items: [
        'Add departments',
        'Add subjects',
        'Add faculty',
        'Add classrooms',
        'Add time slots',
      ],
      icon: Database,
    },
    {
      step: '02',
      title: 'GENERATE',
      items: ['Configure scheduling rules', 'Run generation algorithm', 'Generate timetable drafts'],
      icon: Wand2,
    },
    {
      step: '03',
      title: 'REVIEW',
      items: ['Review visual schedule', 'Check constraint conflicts', 'Make manual adjustments'],
      icon: CheckCircle2,
    },
    {
      step: '04',
      title: 'PUBLISH',
      items: ['Finalize timetable', 'Publish to departments', 'Notify faculty & students'],
      icon: Send,
    },
  ];

  const wireframeLabels = [
    'Login',
    'Dashboard',
    'Timetable Generator',
    'Manage Faculty',
    'Manage Subjects',
    'Settings',
  ];

  const finalUiLabels = [
    'Dashboard',
    'Timetable Generation',
    'Manage Faculty',
    'Manage Subjects',
    'Timetable View',
  ];

  const mobileScreenLabels = [
    'Login',
    'Home',
    'My Timetable',
    'Notifications',
    'Profile',
  ];

  const techStack = [
    { name: 'React', role: 'Frontend Architecture', color: '#1463FF', bg: 'bg-[#EAF2FF]', border: 'border-[#DCE6F5]' },
    { name: 'Node.js', role: 'Backend API & Rules', color: '#16A34A', bg: 'bg-[#F0FDF4]', border: 'border-[#DCFCE7]' },
    { name: 'MongoDB', role: 'Document Database', color: '#15803D', bg: 'bg-[#F0FDF4]', border: 'border-[#DCFCE7]' },
    { name: 'Vercel', role: 'Production Hosting', color: '#0F172A', bg: 'bg-[#F8FAFC]', border: 'border-[#E2E8F0]' },
    { name: 'AI / LLMs', role: 'Assisted Development', color: '#8B5CF6', bg: 'bg-[#F5F3FF]', border: 'border-[#EDE9FE]' },
  ];

  const devPhases = [
    { label: 'Research', icon: Compass },
    { label: 'Wireframes', icon: LayoutGrid },
    { label: 'UI Design', icon: Sparkles },
    { label: 'Prototype', icon: Smartphone },
    { label: 'Development', icon: Cpu },
    { label: 'Iteration', icon: RefreshCw },
  ];

  const outcomes = [
    {
      title: 'STRUCTURED WORKFLOW',
      desc: 'Academic scheduling information is organized into a clear, unified system eliminating chaotic paper coordination.',
      icon: LayoutGrid,
    },
    {
      title: 'CENTRALIZED MANAGEMENT',
      desc: 'Important scheduling entities — departments, subjects, faculty, and rooms — are managed from a single hub.',
      icon: Building2,
    },
    {
      title: 'CLEARER VISIBILITY',
      desc: 'Administrators, faculty, and students can review schedules through dedicated, conflict-aware interfaces.',
      icon: Users,
    },
    {
      title: 'FOUNDATION FOR AUTOMATION',
      desc: 'The product establishes an extensible foundation for reducing repetitive scheduling overhead across semesters.',
      icon: Zap,
    },
  ];

  const keyLearnings = [
    {
      num: '01',
      title: 'Understand the real workflow before designing the interface.',
      desc: 'Direct observation of faculty scheduling routines highlighted constraints and edge cases that initial assumptions overlooked.',
    },
    {
      num: '02',
      title: 'Complex systems require strong information architecture.',
      desc: 'Designing the relational model between departments, subjects, faculty, and slots was foundational to making the UI intuitive.',
    },
    {
      num: '03',
      title: 'Different users require different levels of information and control.',
      desc: 'Administrators need comprehensive matrix controls, while faculty and students require immediate, focused schedule clarity.',
    },
    {
      num: '04',
      title: 'Designing the workflow is as important as designing the screens.',
      desc: 'A beautiful screen fails if the step-by-step transition from raw academic data to a published schedule is cumbersome.',
    },
    {
      num: '05',
      title: 'Development helped reveal practical interaction and implementation constraints.',
      desc: 'Translating design specifications into working React components exposed state synchronization nuances and grid layout optimizations.',
    },
  ];

  const nextSteps = [
    'Continue product development and refine interactive scheduling grid performance',
    'Conduct more structured usability testing with academic administrative coordinators',
    'Validate the scheduling workflow with additional educational institutions',
    'Improve intelligent conflict-resolution and auto-suggestion workflows',
    'Explore additional automation opportunities for room and resource allocation',
    'Continue iterating based on real-world feedback from faculty and department heads',
  ];

  return (
    <div className="min-h-screen bg-white text-left font-sans text-[#14213D] antialiased selection:bg-[#1463FF] selection:text-white">
      {/* ====================================================
          HEADER
          ==================================================== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#DCE6F5]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 h-16 sm:h-18 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-[#EAF2FF] border border-[#DCE6F5] flex items-center justify-center text-[#1463FF] shadow-2xs group-hover:bg-[#1463FF] group-hover:text-white transition-all">
              <GraduationCap className="w-5 h-5 stroke-[2]" />
            </div>
            <span className="text-xl font-extrabold text-[#102A5C] tracking-tight">
              Uni<span className="text-[#1463FF]">Schedule</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#64748B]">
            <Link to="/work" className="hover:text-[#1463FF] transition-colors">
              Work
            </Link>
            <Link to="/about" className="hover:text-[#1463FF] transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-[#1463FF] transition-colors">
              Contact
            </Link>
          </nav>

          <a
            href="https://exam-college-time-table-generator.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#1463FF] hover:bg-[#0E4ED6] text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow-blue-glow transition-all"
          >
            <span>View Live Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* ====================================================
          HERO SECTION (Compact vertical spacing, increased font readability)
          ==================================================== */}
      <section className="relative overflow-hidden pt-8 sm:pt-10 pb-8 sm:pb-10 border-b border-[#DCE6F5] bg-gradient-to-b from-[#F6F9FF] via-white to-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Side: Editorial Typography & CTAs */}
            <div className="lg:col-span-6 pr-0 lg:pr-4">
              <div className="inline-block font-mono text-xs font-bold text-[#1463FF] tracking-[0.24em] uppercase mb-3">
                AUTOMATE • ORGANIZE • EMPOWER
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none mb-3">
                <span className="text-[#102A5C]">Uni</span>
                <span className="text-[#1463FF]">Schedule</span>
              </h1>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#102A5C] tracking-tight leading-snug mb-4">
                Smarter scheduling for modern campuses.
              </h2>

              <p className="text-base sm:text-lg text-[#475569] leading-relaxed max-w-xl mb-6 font-normal">
                A scheduling management platform designed to help educational institutions organize academic timetables through structured data, streamlined scheduling workflows, and a clearer administrative experience.
              </p>

              {/* Pill tags */}
              <div className="flex flex-wrap items-center gap-2.5 mb-7">
                {heroTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-1.5 rounded-full bg-[#EAF2FF] border border-[#DCE6F5] text-[#14213D] text-xs sm:text-sm font-semibold shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="https://exam-college-time-table-generator.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#1463FF] hover:bg-[#0E4ED6] text-white font-bold text-sm shadow-md hover:shadow-blue-glow transition-all"
                >
                  <span>View Live Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-white hover:bg-slate-50 text-[#1463FF] border border-[#DCE6F5] font-bold text-sm shadow-2xs hover:border-[#1463FF] transition-all"
                >
                  <span>Explore Case Study</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Side: Actual UniSchedule UI Hero Mockup */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[620px] lg:max-w-none">
                <img
                  src={heroMockup}
                  alt="UniSchedule Web & Mobile Mockup"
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
      <section id="overview" className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">01</span>
            <span>PROJECT OVERVIEW</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: At a glance */}
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                At a glance
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                UniSchedule is a self-initiated scheduling platform designed to simplify the creation and management of academic timetables.
              </p>
            </div>

            {/* Right: Metadata Columns */}
            <div className="lg:col-span-8 bg-[#F6F9FF] rounded-[24px] p-5 sm:p-6 border border-[#DCE6F5] shadow-2xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DCE6F5]">
                {overviewMetadata.map((col, idx) => (
                  <div key={idx} className={`flex flex-col ${idx !== 0 ? 'sm:pl-3 pt-3 sm:pt-0' : ''}`}>
                    <div className="text-xs font-bold text-[#1463FF] tracking-wider uppercase mb-1.5">
                      {col.label}
                    </div>
                    <div className="space-y-1">
                      {col.items.map((it, itIdx) => (
                        <div key={itIdx} className="text-xs sm:text-sm font-medium text-[#14213D] leading-tight">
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
      </section>

      {/* ====================================================
          02 · THE PROBLEM
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">02</span>
            <span>THE PROBLEM</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: Problem Statement & Insight */}
            <div className="lg:col-span-7 pr-0 lg:pr-4 space-y-3.5">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight leading-tight">
                Manual academic scheduling is time-consuming and difficult to manage.
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                Academic timetable creation often requires faculty and administrators to coordinate departments, subjects, faculty availability, classrooms, time slots, semesters, and other constraints manually.
              </p>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                The idea for UniSchedule came from observing a faculty member spend multiple classes working on timetable creation and related scheduling tasks.
              </p>

              {/* Highlighted Insight Card */}
              <div className="bg-[#EAF2FF] rounded-[20px] p-4 sm:p-5 border border-[#DCE6F5] shadow-2xs mt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white text-[#1463FF] flex items-center justify-center shrink-0 shadow-2xs">
                    <Lightbulb className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1463FF] uppercase tracking-wider mb-1">
                      Core Observation & Question
                    </h4>
                    <p className="text-sm sm:text-base font-semibold text-[#102A5C] leading-snug">
                      “Could a structured digital system reduce the amount of manual coordination required?”
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Side: Papers Visual */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="w-full max-w-[440px] rounded-[24px] overflow-hidden border border-[#DCE6F5] shadow-sm bg-[#F6F9FF]">
                <img
                  src={problemPapers}
                  alt="Manual timetable paperwork and scheduling conflicts"
                  className="w-full h-auto object-cover block"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          03 · USER RESEARCH
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">03</span>
            <span>USER RESEARCH</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                Learning from people who manage academic schedules
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                I spoke with teachers and Heads of Departments to understand how academic scheduling is handled, what information needs to be coordinated, and where the process becomes difficult.
              </p>
            </div>

            {/* 3 Research Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#F6F9FF] rounded-[24px] p-5 border border-[#DCE6F5] shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center mb-3 shadow-2xs">
                    <Users className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#1463FF] mb-2 uppercase tracking-wider">
                    WHO I SPOKE TO
                  </h4>
                  <ul className="text-xs sm:text-sm text-[#14213D] space-y-1.5 font-medium">
                    <li>• Teachers</li>
                    <li>• Heads of Departments</li>
                    <li>• Academic / administrative staff</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#F6F9FF] rounded-[24px] p-5 border border-[#DCE6F5] shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center mb-3 shadow-2xs">
                    <FileSearch className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#1463FF] mb-2 uppercase tracking-wider">
                    WHAT I EXPLORED
                  </h4>
                  <ul className="text-xs sm:text-sm text-[#14213D] space-y-1 font-medium">
                    <li>• Timetable creation process</li>
                    <li>• Scheduling constraints</li>
                    <li>• Faculty availability</li>
                    <li>• Classroom allocation</li>
                    <li>• Subject organization</li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#EAF2FF] rounded-[24px] p-5 border border-[#DCE6F5] shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-xl bg-white text-[#1463FF] flex items-center justify-center mb-3 shadow-2xs">
                    <Compass className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#1463FF] mb-2 uppercase tracking-wider">
                    KEY DIRECTION
                  </h4>
                  <p className="text-xs sm:text-sm text-[#102A5C] leading-relaxed font-semibold">
                    “Create a structured workflow that brings scheduling information into one place and makes timetable creation easier to manage.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          04 · USER TYPES
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">04</span>
            <span>USER TYPES</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                Designing around the people involved
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                Based on research, I identified the key product user types participating in the academic scheduling ecosystem.
              </p>
            </div>

            {/* 3 User Type Cards */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#F6F9FF] rounded-[24px] p-5 border border-[#DCE6F5] shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-2xl bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center mb-3">
                    <User className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-[#102A5C] mb-1">
                    FACULTY MEMBER
                  </h4>
                  <div className="text-xs font-bold text-[#1463FF] uppercase tracking-wider mb-2.5">
                    Needs & Objectives
                  </div>
                  <ul className="text-xs sm:text-sm text-[#475569] space-y-1.5 font-normal">
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1463FF] font-bold">•</span>
                      <span>Access to teaching schedules</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1463FF] font-bold">•</span>
                      <span>Clear timetable visibility</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1463FF] font-bold">•</span>
                      <span>Easy schedule updates</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#F6F9FF] rounded-[24px] p-5 border border-[#DCE6F5] shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-2xl bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center mb-3">
                    <Building2 className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-[#102A5C] mb-1">
                    HOD / ADMINISTRATOR
                  </h4>
                  <div className="text-xs font-bold text-[#1463FF] uppercase tracking-wider mb-2.5">
                    Needs & Objectives
                  </div>
                  <ul className="text-xs sm:text-sm text-[#475569] space-y-1.5 font-normal">
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1463FF] font-bold">•</span>
                      <span>Manage departments</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1463FF] font-bold">•</span>
                      <span>Coordinate faculty availability</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1463FF] font-bold">•</span>
                      <span>Generate & review timetables</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-[#F6F9FF] rounded-[24px] p-5 border border-[#DCE6F5] shadow-2xs flex flex-col justify-between">
                <div>
                  <div className="w-9 h-9 rounded-2xl bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center mb-3">
                    <GraduationCap className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h4 className="text-sm sm:text-base font-extrabold text-[#102A5C] mb-1">
                    STUDENT
                  </h4>
                  <div className="text-xs font-bold text-[#1463FF] uppercase tracking-wider mb-2.5">
                    Needs & Objectives
                  </div>
                  <ul className="text-xs sm:text-sm text-[#475569] space-y-1.5 font-normal">
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1463FF] font-bold">•</span>
                      <span>View daily class timetable</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1463FF] font-bold">•</span>
                      <span>Understand class locations</span>
                    </li>
                    <li className="flex items-start gap-1.5">
                      <span className="text-[#1463FF] font-bold">•</span>
                      <span>Access schedule on mobile</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          05 · INFORMATION ARCHITECTURE
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">05</span>
            <span>INFORMATION ARCHITECTURE</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                A structured system for complex scheduling
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal mb-2">
                The architecture maps the direct relationship from raw institutional data through constraint validation to published timetables.
              </p>
            </div>

            <div className="lg:col-span-8 space-y-3.5">
              <div className="bg-[#F6F9FF] rounded-[24px] p-4 sm:p-5 border border-[#DCE6F5] shadow-2xs">
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2 sm:gap-3">
                  {iaChain.map((item, idx) => (
                    <React.Fragment key={idx}>
                      <div className="flex-1 min-w-[90px] bg-white rounded-2xl p-2.5 sm:p-3 border border-[#DCE6F5] text-center shadow-2xs">
                        <div className="w-8 h-8 rounded-xl bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center mx-auto mb-1">
                          <item.icon className="w-4 h-4 stroke-[2]" />
                        </div>
                        <div className="text-xs sm:text-sm font-bold text-[#102A5C] leading-tight">
                          {item.label}
                        </div>
                      </div>
                      {idx < iaChain.length - 1 && (
                        <div className="text-[#1463FF] font-bold hidden sm:block">
                          ↓
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {iaEntities.map((ent, idx) => (
                  <div key={idx} className="bg-[#F6F9FF] rounded-2xl p-3.5 border border-[#DCE6F5] shadow-2xs">
                    <div className="w-7 h-7 rounded-lg bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center mb-1.5">
                      <ent.icon className="w-4 h-4" />
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#102A5C] mb-1">
                      {ent.title}
                    </h4>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {ent.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          06 · USER FLOWS
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">06</span>
            <span>USER FLOWS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                Mapping the scheduling journey
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                I designed a sequential workflow that guides coordinators seamlessly from entity setup to timetable distribution.
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#F6F9FF] rounded-[28px] p-5 sm:p-6 border border-[#DCE6F5] shadow-2xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {flowSteps.map((step, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-4 border border-[#DCE6F5] shadow-2xs flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-2.5">
                        <div className="w-8 h-8 rounded-xl bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center">
                          <step.icon className="w-4 h-4 stroke-[2]" />
                        </div>
                        <span className="font-mono text-xs font-bold text-[#64748B]">{step.step}</span>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#102A5C] uppercase tracking-wider mb-2">
                        {step.title}
                      </h4>
                      <ul className="text-xs text-[#64748B] space-y-1 font-medium">
                        {step.items.map((it, itIdx) => (
                          <li key={itIdx} className="flex items-start gap-1">
                            <span className="text-[#1463FF]">•</span>
                            <span>{it}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          07 · WIREFRAMES
          ==================================================== */}
      <section id="wireframes" className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">07</span>
            <span>WIREFRAMES</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                Exploring the experience before visual design
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                I created low-fidelity wireframes to explore the information hierarchy, workflow, and relationships between the different scheduling functions before moving into the final visual design.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="w-full bg-[#F6F9FF] rounded-[28px] p-2.5 sm:p-4 border border-[#DCE6F5] shadow-2xs overflow-hidden">
                <img
                  src={wireframesRow}
                  alt="UniSchedule wireframes - Login, Dashboard, Timetable Generation, Manage Faculty, Manage Subjects, Settings"
                  className="w-full h-auto object-contain block rounded-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          08 · DESIGN SYSTEM
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">08</span>
            <span>DESIGN SYSTEM</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                A clean visual language for complex information
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                A structured design system engineered to present dense schedules, tables, badges, and controls with high legibility and minimal cognitive load.
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#F6F9FF] rounded-[28px] p-5 sm:p-6 border border-[#DCE6F5] shadow-2xs space-y-5">
              {/* Color Palette */}
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#1463FF] mb-2.5 uppercase tracking-wider">
                  COLOR PALETTE
                </h4>
                <div className="grid grid-cols-3 sm:grid-cols-7 gap-3 text-center">
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#1463FF] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-[#14213D]">Primary Blue</div>
                    <div className="text-[10px] text-[#64748B] font-mono">#1463FF</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#102A5C] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-[#14213D]">Deep Navy</div>
                    <div className="text-[10px] text-[#64748B] font-mono">#102A5C</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#16A34A] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-[#14213D]">Success</div>
                    <div className="text-[10px] text-[#64748B] font-mono">#16A34A</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#F59E0B] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-[#14213D]">Warning</div>
                    <div className="text-[10px] text-[#64748B] font-mono">#F59E0B</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#EF4444] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-[#14213D]">Error</div>
                    <div className="text-[10px] text-[#64748B] font-mono">#EF4444</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#FFFFFF] border border-[#DCE6F5] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-[#14213D]">Background</div>
                    <div className="text-[10px] text-[#64748B] font-mono">#FFFFFF</div>
                  </div>
                  <div>
                    <div className="w-9 h-9 rounded-full bg-[#64748B] mx-auto mb-1 shadow-xs"></div>
                    <div className="text-xs font-bold text-[#14213D]">Neutral</div>
                    <div className="text-[10px] text-[#64748B] font-mono">#64748B</div>
                  </div>
                </div>
              </div>

              {/* Typography & Actual Component Tokens */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-3 border-t border-[#DCE6F5]">
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#1463FF] mb-2 uppercase tracking-wider">
                    TYPOGRAPHY
                  </h4>
                  <div className="flex items-center gap-3">
                    <span className="text-3xl font-extrabold text-[#102A5C]">Aa</span>
                    <div className="text-xs sm:text-sm text-[#64748B] space-y-0.5">
                      <div><strong className="text-[#102A5C]">Large Heading:</strong> Inter Bold / 34px</div>
                      <div><strong className="text-[#102A5C]">Section Heading:</strong> Inter SemiBold / 20px</div>
                      <div><strong className="text-[#102A5C]">Body & Caption:</strong> Inter Regular / 15px / 13px</div>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#1463FF] mb-2 uppercase tracking-wider">
                    COMPONENTS
                  </h4>
                  <div className="flex flex-wrap items-center gap-2">
                    <button className="px-3.5 py-1.5 rounded-xl bg-[#1463FF] text-white font-bold text-xs shadow-2xs">
                      Primary Button
                    </button>
                    <button className="px-3.5 py-1.5 rounded-xl bg-white border border-[#DCE6F5] text-[#1463FF] font-bold text-xs shadow-2xs">
                      Secondary Button
                    </button>
                    <span className="px-2.5 py-1 rounded-full bg-[#EAF2FF] text-[#1463FF] font-semibold text-xs border border-[#DCE6F5]">
                      Active Status
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          09 · FINAL UI
          ==================================================== */}
      <section id="final-ui" className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">09</span>
            <span>FINAL UI</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                Bringing the system to life
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                The high-fidelity UniSchedule web interface delivers an intuitive dashboard, timetable generator, faculty directory, subject catalog, and calendar views.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="w-full bg-[#F6F9FF] rounded-[28px] p-3 sm:p-5 border border-[#DCE6F5] shadow-2xs overflow-hidden">
                <img
                  src={finalUiRow}
                  alt="UniSchedule high fidelity web interface screens - Sign In, Timetable, Dashboard, Faculty Management, Subject Catalog"
                  className="w-full h-auto object-contain block rounded-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          10 · FUTURE ENHANCEMENT: MOBILE EXPERIENCE
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">10</span>
            <span>FUTURE ENHANCEMENT · MOBILE EXPERIENCE</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4 space-y-2.5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-[#1463FF] text-[11px] font-bold tracking-wider uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[#1463FF] animate-pulse"></span>
                <span>Future Enhancement</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight">
                The schedule, wherever users need it
              </h3>

              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                As a planned future enhancement, a dedicated mobile companion app will extend the platform beyond desktop workstations — providing faculty and students with instant on-the-go schedule lookup, room change alerts, and push notifications.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="w-full bg-[#060B18] rounded-[28px] p-2.5 sm:p-4 border border-slate-800/80 shadow-md overflow-hidden">
                <img
                  src={mobileScreensRow}
                  alt="UniSchedule mobile app experience - Sign in, Dashboard, Timetable, Notifications, Profile"
                  className="w-full h-auto object-contain block rounded-2xl"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          11 · DEVELOPMENT
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">11</span>
            <span>DEVELOPMENT</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                From design to reality
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                I developed UniSchedule from scratch and used LLM-assisted development as part of the implementation workflow to turn UI designs into interactive, production-ready code.
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#F6F9FF] rounded-[28px] p-5 sm:p-6 border border-[#DCE6F5] shadow-2xs space-y-4">
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                {devPhases.map((phase, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex-1 min-w-[80px] bg-white rounded-xl p-2.5 sm:p-3 border border-[#DCE6F5] text-center shadow-2xs">
                      <div className="w-7 h-7 rounded-lg bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center mx-auto mb-1">
                        <phase.icon className="w-3.5 h-3.5 stroke-[2]" />
                      </div>
                      <div className="text-xs font-bold text-[#102A5C]">
                        {phase.label}
                      </div>
                    </div>
                    {idx < devPhases.length - 1 && (
                      <span className="text-[#1463FF] font-bold hidden sm:block">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-3 border-t border-[#DCE6F5]">
                {techStack.map((tech, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-3 border border-[#DCE6F5] text-center shadow-2xs">
                    <div className="text-xs sm:text-sm font-bold text-[#102A5C] mb-0.5">
                      {tech.name}
                    </div>
                    <div className="text-xs text-[#64748B]">
                      {tech.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          12 · OUTCOME
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">12</span>
            <span>OUTCOME</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                A more structured approach to academic scheduling
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                UniSchedule establishes a systematic foundation that transforms complex institutional scheduling from manual paper assembly into an organized digital experience.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {outcomes.map((out, idx) => (
                <div key={idx} className="bg-[#F6F9FF] rounded-[24px] p-5 border border-[#DCE6F5] shadow-2xs">
                  <div className="w-9 h-9 rounded-xl bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center mb-2.5">
                    <out.icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#1463FF] uppercase tracking-wider mb-1.5">
                    {out.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#14213D] leading-relaxed font-medium">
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
      <section className="py-8 sm:py-10 border-b border-[#DCE6F5] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#EAF2FF] text-[#1463FF] flex items-center justify-center font-bold text-[10px]">13</span>
            <span>LEARNINGS & NEXT STEPS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#102A5C] tracking-tight mb-2">
                What I learned
              </h3>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed font-normal">
                Reflections from end-to-end UX research, architectural structuring, and technical realization.
              </p>
            </div>

            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-[#F6F9FF] rounded-[24px] p-5 sm:p-6 border border-[#DCE6F5] shadow-2xs space-y-3.5">
                <h4 className="text-xs sm:text-sm font-bold text-[#1463FF] uppercase tracking-wider">
                  KEY LEARNINGS
                </h4>
                <div className="space-y-3">
                  {keyLearnings.map((learn, idx) => (
                    <div key={idx} className="text-xs sm:text-sm">
                      <div className="font-bold text-[#102A5C] mb-0.5">
                        <span className="text-[#1463FF] mr-1.5">{learn.num}</span>
                        {learn.title}
                      </div>
                      <p className="text-xs text-[#64748B] leading-relaxed pl-5">
                        {learn.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#F6F9FF] rounded-[24px] p-5 sm:p-6 border border-[#DCE6F5] shadow-2xs space-y-3.5">
                <h4 className="text-xs sm:text-sm font-bold text-[#1463FF] uppercase tracking-wider">
                  NEXT STEPS
                </h4>
                <ul className="space-y-2.5 text-xs sm:text-sm text-[#14213D] font-medium">
                  {nextSteps.map((step, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-[#1463FF] shrink-0 mt-0.5" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          FOOTER
          ==================================================== */}
      <footer className="py-10 bg-white border-t border-[#DCE6F5]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-[#EAF2FF] border border-[#DCE6F5] flex items-center justify-center text-[#1463FF]">
              <GraduationCap className="w-4 h-4" />
            </div>
            <span className="text-base font-extrabold text-[#102A5C] tracking-tight">
              Uni<span className="text-[#1463FF]">Schedule</span>
            </span>
          </div>

          <div className="text-xs sm:text-sm text-[#64748B] font-medium text-center">
            Smarter schedules. Better academic experiences.
          </div>

          <div className="flex items-center gap-6 text-xs sm:text-sm font-semibold text-[#64748B]">
            <Link to="/work" className="hover:text-[#1463FF] transition-colors">
              Work
            </Link>
            <Link to="/about" className="hover:text-[#1463FF] transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-[#1463FF] transition-colors">
              Contact
            </Link>
          </div>
        </div>
        <div className="text-center text-xs text-[#64748B] mt-5">
          Designed & Developed by Shubham Patil
        </div>
      </footer>
    </div>
  );
}
