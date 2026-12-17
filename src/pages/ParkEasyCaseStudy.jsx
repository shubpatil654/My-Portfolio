import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ArrowDown,
  Car,
  MapPin,
  Clock,
  QrCode,
  ShieldCheck,
  Zap,
  Users,
  Building2,
  CheckCircle2,
  Lightbulb,
  Layers,
  Settings,
  BarChart2,
  FileText,
  Sliders,
  Sparkles,
  Smartphone,
  Laptop,
  Check,
  Lock,
  ChevronRight,
  Search,
  ScanLine,
  Database,
  Server,
  Code2,
  Navigation
} from 'lucide-react';

import heroComposition from '../assets/projects/parkeasy/hero-composition.png';
import problemBanner from '../assets/projects/parkeasy/problem-banner.png';
import screenReports from '../assets/projects/parkeasy/screen-reports.png';
import screenSettings from '../assets/projects/parkeasy/screen-settings.png';
import screenSpots from '../assets/projects/parkeasy/screen-spots.png';
import screenAvailability from '../assets/projects/parkeasy/screen-availability.png';
import screenPricing from '../assets/projects/parkeasy/screen-pricing.png';
import mobileLogin from '../assets/projects/parkeasy/mobile-login.png';
import mobileBooking from '../assets/projects/parkeasy/mobile-booking.png';
import mobileConfirmation from '../assets/projects/parkeasy/mobile-confirmation.png';
import mobileAddSpot from '../assets/projects/parkeasy/mobile-add-spot.png';
import coreScreensGrid from '../assets/projects/parkeasy/core-screens-grid.png';

export default function ParkEasyCaseStudy() {
  const [activeScreenTab, setActiveScreenTab] = useState('all');

  const heroTags = ['Product Design', 'UX/UI', 'Web Application', 'Admin Dashboard'];

  const overviewMetadata = [
    {
      label: 'MY ROLE',
      items: ['UX/UI Design', 'Product Design', 'Development'],
      icon: Users,
    },
    {
      label: 'DURATION',
      items: ['1–2 Months', '(Approx.)'],
      icon: Clock,
    },
    {
      label: 'PROJECT TYPE',
      items: ['Self-Initiated'],
      icon: Sparkles,
    },
    {
      label: 'PLATFORM',
      items: ['Web Application'],
      icon: Laptop,
    },
    {
      label: 'TOOLS',
      items: ['Figma', 'React', 'Vercel'],
      icon: Code2,
    },
    {
      label: 'FOCUS',
      items: ['Parking Management', 'Admin Dashboard', 'User Experience'],
      icon: Car,
    },
  ];

  const userDiscoveryCards = [
    {
      title: 'WHO I SPOKE TO',
      icon: Users,
      items: [
        'Parking facility operators',
        'Potential users (drivers)',
        'Administrative stakeholders',
      ],
    },
    {
      title: 'WHAT I EXPLORED',
      icon: Search,
      items: [
        'Current parking processes',
        'Common challenges',
        'Booking and payment flow',
        'Entry/exit management',
        'Reporting requirements',
      ],
    },
    {
      title: 'KEY INSIGHTS',
      icon: Lightbulb,
      items: [
        'Real-time availability is essential',
        'Simple and quick booking flow',
        'Clear administrative controls',
        'Easy entry/exit verification (QR)',
        'Transparent pricing builds trust',
      ],
    },
  ];

  const userTypes = [
    {
      role: 'PARKING USER',
      badge: 'DRIVER',
      icon: Car,
      items: [
        'Find available parking spots',
        'Quick and easy platform',
        'Clear pricing & availability',
        'Smooth entry/exit process',
      ],
    },
    {
      role: 'PARKING OPERATOR',
      badge: 'STAFF',
      icon: ScanLine,
      items: [
        'Manage parking spots',
        'Monitor real-time usage',
        'Handle entry/exit scanning',
        'Generate reports',
      ],
    },
    {
      role: 'ADMINISTRATOR',
      badge: 'MANAGER',
      icon: Settings,
      items: [
        'Configure pricing and settings',
        'View analytics and reports',
        'Manage multiple parking areas',
        'Ensure smooth operations',
      ],
    },
  ];

  const iaSteps = [
    { label: 'Parking Discovery', icon: MapPin },
    { label: 'Booking', icon: Clock },
    { label: 'Entry/Exit (QR Scan)', icon: QrCode },
    { label: 'Management (Admin)', icon: Building2 },
    { label: 'Reports & Analytics', icon: BarChart2 },
  ];

  const userFlow = [
    'Find Parking',
    'Select Spot',
    'Book & Pay',
    'Get QR Code',
    'Scan at Entry',
    'Park',
    'Scan at Exit',
  ];

  const adminFlow = [
    'Manage Spots',
    'Monitor Usage',
    'Scan Entry/Exit',
    'View Reports',
    'Configure Settings',
  ];

  const coreScreens = [
    {
      id: 'landing',
      title: 'Landing Page & Hero',
      desc: 'High-impact value proposition with quick parking spot search and instant reservation call-to-action.',
      image: problemBanner,
    },
    {
      id: 'availability',
      title: 'Parking Availability Grid',
      desc: 'Live interactive status matrix displaying open, occupied, and reserved bike and car parking slots.',
      image: screenAvailability,
    },
    {
      id: 'spots',
      title: 'Parking Spots Management',
      desc: 'Administrative hub for configuring rows, spot capacities, slot assignments, and real-time status toggling.',
      image: screenSpots,
    },
    {
      id: 'pricing',
      title: 'Pricing & Plans',
      desc: 'Transparent hourly, daily, and monthly rate cards with instant plan selection and feature breakdowns.',
      image: screenPricing,
    },
    {
      id: 'reports',
      title: 'Reports & Analytics',
      desc: 'Operations reporting engine for daily summaries, monthly analytics, revenue breakdowns, and vehicle logs.',
      image: screenReports,
    },
    {
      id: 'settings',
      title: 'System Settings & Pricing',
      desc: 'Granular control over hourly pricing tiers, automated notifications, refresh intervals, and admin credentials.',
      image: screenSettings,
    },
  ];

  const mobileScreens = [
    {
      title: 'Admin Login',
      desc: 'Secure credential verification for parking staff and admins with single sign-on support.',
      image: mobileLogin,
    },
    {
      title: 'Book Parking Spot',
      desc: 'Streamlined slot reservation with live rate calculation, vehicle type selector, and duration picker.',
      image: mobileBooking,
    },
    {
      title: 'Booking Confirmed',
      desc: 'Instant QR code pass generation with entry gate deadline timer and one-click download/sharing.',
      image: mobileConfirmation,
    },
    {
      title: 'Add New Parking Spot',
      desc: 'Rapid spot creation modal allowing facility operators to expand lot capacity with custom row IDs.',
      image: mobileAddSpot,
    },
  ];

  const devPhases = [
    { label: 'Research', icon: Search },
    { label: 'UI/UX Design', icon: Layers },
    { label: 'Prototype', icon: Smartphone },
    { label: 'Development', icon: Code2 },
    { label: 'Testing', icon: ShieldCheck },
    { label: 'Deployment', icon: Zap },
  ];

  const techStack = [
    { name: 'React', role: 'Frontend UI Framework' },
    { name: 'Tailwind CSS', role: 'Responsive Styling' },
    { name: 'Vercel', role: 'Cloud Deployment' },
    { name: 'QR Code API', role: 'Gate Verification Engine' },
    { name: 'Lucide Icons', role: 'Iconography System' },
  ];

  const outcomeCards = [
    {
      title: 'EASIER PARKING',
      desc: 'Simplifies spot discovery and booking with clear real-time slot visibility and instant reservations.',
      icon: Car,
    },
    {
      title: 'REAL-TIME MANAGEMENT',
      desc: 'Provides operators with a centralized, live view of lot occupancy, revenue, and daily turnover.',
      icon: BarChart2,
    },
    {
      title: 'BETTER ORGANIZATION',
      desc: 'Structures parking spots, bookings, entry/exit scanning, and auditing into a single digital hub.',
      icon: Building2,
    },
    {
      title: 'SCALABLE SYSTEM',
      desc: 'Creates a robust modular foundation capable of supporting multi-level garages and future city networks.',
      icon: Zap,
    },
  ];

  const keyLearnings = [
    'Understanding both driver and parking facility operator workflows is crucial to eliminate friction.',
    'Simplicity and high-contrast glanceable information lead to higher user adoption during driving contexts.',
    'Real-time status feedback and instant QR code generation improve customer trust and prevent slot collisions.',
    'A modular information architecture makes the platform effortless to scale across multiple locations.',
    'Designing the complete end-to-end journey is significantly more effective than optimizing isolated screens.',
  ];

  const nextSteps = [
    'Add integrated payment gateway for instant in-app checkout',
    'Introduce user accounts and persistent booking history',
    'Implement automated SMS/email arrival and expiration alerts',
    'Explore native mobile companion applications for iOS and Android',
    'Conduct on-site usability testing with parking operators and real drivers',
  ];

  return (
    <div className="min-h-screen bg-white text-left font-sans text-[#1E293B] antialiased selection:bg-[#9333EA] selection:text-white">
      {/* ====================================================
          HEADER
          ==================================================== */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 h-16 sm:h-18 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-[#F8F5FF] border border-[#E9D5FF] flex items-center justify-center text-[#9333EA] shadow-2xs group-hover:bg-[#9333EA] group-hover:text-white transition-all">
              <Car className="w-5 h-5 stroke-[2.2]" />
            </div>
            <span className="text-xl font-extrabold text-[#172033] tracking-tight">
              Park<span className="text-[#9333EA]">Easy</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-[#64748B]">
            <Link to="/work" className="hover:text-[#9333EA] transition-colors">
              Work
            </Link>
            <Link to="/about" className="hover:text-[#9333EA] transition-colors">
              About
            </Link>
            <Link to="/contact" className="hover:text-[#9333EA] transition-colors">
              Contact
            </Link>
          </nav>

          <a
            href="https://parking-lot-self.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#9333EA] hover:bg-[#7E22CE] text-white font-bold text-xs sm:text-sm shadow-sm hover:shadow-purple-glow transition-all"
          >
            <span>View Live Project</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </header>

      {/* ====================================================
          HERO SECTION
          ==================================================== */}
      <section className="relative overflow-hidden pt-8 sm:pt-12 pb-10 sm:pb-14 border-b border-[#E2E8F0] bg-gradient-to-b from-[#FAF7FF] via-[#FFFFFF] to-white">
        {/* Subtle background decorative shapes */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-radial from-purple-200/30 via-transparent to-transparent pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-[400px] h-[300px] bg-radial from-purple-100/40 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left Column: Typography & CTAs */}
            <div className="lg:col-span-6 pr-0 lg:pr-4">
              <div className="inline-block font-mono text-xs font-bold text-[#9333EA] tracking-[0.24em] uppercase mb-3">
                FIND • BOOK • PARK • MANAGE
              </div>

              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-none mb-3">
                <span className="text-[#172033]">Park</span>
                <span className="text-[#9333EA]">Easy</span>
              </h1>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#172033] tracking-tight leading-snug mb-4">
                Smart parking solutions for modern spaces.
              </h2>

              <p className="text-base sm:text-lg text-[#64748B] leading-relaxed max-w-xl mb-6 font-normal">
                A web-based parking management system designed to help users find, book, and manage parking spaces easily, while enabling administrators to monitor parking operations in real-time.
              </p>

              {/* Tag Pills */}
              <div className="flex flex-wrap items-center gap-2.5 mb-7">
                {heroTags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="px-4 py-1.5 rounded-full bg-[#F8F5FF] border border-[#E9D5FF] text-[#172033] text-xs sm:text-sm font-semibold shadow-2xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="https://parking-lot-self.vercel.app/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-[#9333EA] hover:bg-[#7E22CE] text-white font-bold text-sm shadow-md hover:shadow-purple-glow transition-all"
                >
                  <span>View Live Project</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>

                <a
                  href="#overview"
                  className="inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-white hover:bg-slate-50 text-[#9333EA] border border-[#E2E8F0] font-bold text-sm shadow-2xs hover:border-[#9333EA] transition-all"
                >
                  <span>Explore Case Study</span>
                  <ArrowDown className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Right Column: Layered Mockup Visual */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[640px] lg:max-w-none">
                <img
                  src={heroComposition}
                  alt="ParkEasy Admin Dashboard and Mobile Reservation UI"
                  className="w-full h-auto object-contain block drop-shadow-xl transform hover:scale-[1.01] transition-transform duration-300"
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
      <section id="overview" className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">01</span>
            <span>PROJECT OVERVIEW</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: At a glance */}
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                At a glance
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                ParkEasy is a parking management platform that simplifies parking discovery, booking, entry/exit management, and administrative monitoring for parking facilities.
              </p>
            </div>

            {/* Right: Metadata Grid */}
            <div className="lg:col-span-8 bg-[#F8F5FF] rounded-[24px] p-5 sm:p-6 border border-[#E9D5FF] shadow-2xs">
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E9D5FF]">
                {overviewMetadata.map((col, idx) => (
                  <div key={idx} className={`flex flex-col ${idx !== 0 ? 'sm:pl-3 pt-3 sm:pt-0' : ''}`}>
                    <div className="flex items-center gap-1 text-xs font-bold text-[#9333EA] tracking-wider uppercase mb-1.5">
                      <col.icon className="w-3.5 h-3.5" />
                      <span>{col.label}</span>
                    </div>
                    <div className="space-y-1">
                      {col.items.map((it, itIdx) => (
                        <div key={itIdx} className="text-xs sm:text-sm font-medium text-[#172033] leading-tight">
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
      <section className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">02</span>
            <span>THE PROBLEM</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            {/* Left: Problem statement & Insight */}
            <div className="lg:col-span-6 pr-0 lg:pr-4 space-y-3.5">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight leading-tight">
                Parking can be chaotic and inefficient.
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                Finding an available parking spot is often time-consuming, and manual management leads to confusion, inefficiencies, and lack of real-time visibility for both users and operators.
              </p>

              {/* Highlighted Insight Card */}
              <div className="bg-[#F8F5FF] rounded-[20px] p-4 sm:p-5 border border-[#E9D5FF] shadow-2xs mt-3">
                <div className="flex items-start gap-3.5">
                  <div className="w-9 h-9 rounded-xl bg-white text-[#9333EA] flex items-center justify-center shrink-0 shadow-2xs border border-[#E9D5FF]">
                    <Lightbulb className="w-5 h-5 stroke-[2]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#9333EA] uppercase tracking-wider mb-1">
                      Core Design Question
                    </h4>
                    <p className="text-sm sm:text-base font-semibold text-[#172033] leading-snug">
                      “How might we simplify parking space discovery and management through a digital solution?”
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Actual ParkEasy Hero Banner Visual */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="w-full rounded-[24px] overflow-hidden border border-[#E9D5FF] shadow-sm bg-[#9333EA]">
                <img
                  src={problemBanner}
                  alt="ParkEasy Smart Parking Solutions actual landing UI"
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
      <section className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">03</span>
            <span>USER DISCOVERY</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
            <div className="lg:col-span-5 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                Understanding user needs
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                I explored the needs of both parking users and administrators to identify key pain points and opportunities for a better experience.
              </p>
            </div>
          </div>

          {/* 3 User Discovery Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {userDiscoveryCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-[#F8F5FF] rounded-[24px] p-6 border border-[#E9D5FF] shadow-2xs hover:border-[#9333EA]/40 transition-colors"
              >
                <div className="flex items-center gap-2.5 mb-3.5">
                  <div className="w-8 h-8 rounded-lg bg-white text-[#9333EA] border border-[#E9D5FF] flex items-center justify-center shadow-2xs">
                    <card.icon className="w-4 h-4 stroke-[2]" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#9333EA] uppercase tracking-wider">
                    {card.title}
                  </h4>
                </div>

                <ul className="space-y-2 text-xs sm:text-sm text-[#172033] font-medium">
                  {card.items.map((item, iIdx) => (
                    <li key={iIdx} className="flex items-start gap-2">
                      <span className="text-[#9333EA] font-bold shrink-0">•</span>
                      <span className="leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          04 · USER TYPES
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">04</span>
            <span>USER TYPES</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
            <div className="lg:col-span-5 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                Designing for all stakeholders
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                ParkEasy addresses the distinct requirements of everyday drivers, front-desk gate operators, and overall facility administrators.
              </p>
            </div>
          </div>

          {/* 3 User Type Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {userTypes.map((u, idx) => (
              <div
                key={idx}
                className="bg-[#F8F5FF] rounded-[24px] p-6 border border-[#E9D5FF] shadow-2xs hover:border-[#9333EA]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-white text-[#9333EA] border border-[#E9D5FF] flex items-center justify-center shadow-2xs">
                        <u.icon className="w-4 h-4 stroke-[2]" />
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#172033] tracking-tight">
                        {u.role}
                      </h4>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E9D5FF] text-[#9333EA] text-[10px] font-bold tracking-wider uppercase">
                      {u.badge}
                    </span>
                  </div>

                  <ul className="space-y-2 text-xs sm:text-sm text-[#64748B] pt-2 border-t border-[#E9D5FF]/60">
                    {u.items.map((item, itIdx) => (
                      <li key={itIdx} className="flex items-start gap-2">
                        <span className="text-[#9333EA] font-bold">•</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          05 · INFORMATION ARCHITECTURE
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">05</span>
            <span>INFORMATION ARCHITECTURE</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
            <div className="lg:col-span-6 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                A structured system for seamless parking
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                The platform is organized into clear modules to support both user and admin workflows.
              </p>
            </div>
          </div>

          {/* Horizontal Journey Flow */}
          <div className="bg-[#F8F5FF] rounded-[28px] p-5 sm:p-6 border border-[#E9D5FF] shadow-2xs space-y-6">
            <div className="flex flex-wrap lg:flex-nowrap items-center justify-between gap-3">
              {iaSteps.map((step, idx) => (
                <React.Fragment key={idx}>
                  <div className="flex-1 min-w-[140px] bg-white rounded-2xl p-4 border border-[#E9D5FF] shadow-2xs text-center">
                    <div className="w-8 h-8 rounded-xl bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center mx-auto mb-2 border border-[#E9D5FF]">
                      <step.icon className="w-4 h-4 stroke-[2]" />
                    </div>
                    <div className="text-xs sm:text-sm font-bold text-[#172033]">
                      {step.label}
                    </div>
                  </div>
                  {idx < iaSteps.length - 1 && (
                    <div className="text-[#9333EA] font-bold hidden lg:flex items-center justify-center">
                      →
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>

            {/* Dual Experience Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E9D5FF]">
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E9D5FF] shadow-2xs">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#9333EA]" />
                  <h4 className="text-xs sm:text-sm font-bold text-[#9333EA] uppercase tracking-wider">
                    USER EXPERIENCE
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#172033]">
                  <span className="px-3 py-1 rounded-full bg-[#F8F5FF] border border-[#E9D5FF]">Parking Discovery</span>
                  <span className="px-3 py-1 rounded-full bg-[#F8F5FF] border border-[#E9D5FF]">Spot Booking</span>
                  <span className="px-3 py-1 rounded-full bg-[#F8F5FF] border border-[#E9D5FF]">QR Confirmation</span>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#E9D5FF] shadow-2xs">
                <div className="flex items-center gap-2 mb-2">
                  <span className="w-2 h-2 rounded-full bg-[#9333EA]" />
                  <h4 className="text-xs sm:text-sm font-bold text-[#9333EA] uppercase tracking-wider">
                    ADMIN EXPERIENCE
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#172033]">
                  <span className="px-3 py-1 rounded-full bg-[#F8F5FF] border border-[#E9D5FF]">Dashboard</span>
                  <span className="px-3 py-1 rounded-full bg-[#F8F5FF] border border-[#E9D5FF]">Gate Scanner</span>
                  <span className="px-3 py-1 rounded-full bg-[#F8F5FF] border border-[#E9D5FF]">Parking Spots</span>
                  <span className="px-3 py-1 rounded-full bg-[#F8F5FF] border border-[#E9D5FF]">Bookings</span>
                  <span className="px-3 py-1 rounded-full bg-[#F8F5FF] border border-[#E9D5FF]">Reports</span>
                  <span className="px-3 py-1 rounded-full bg-[#F8F5FF] border border-[#E9D5FF]">Settings</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          06 · USER FLOWS
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">06</span>
            <span>USER FLOWS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
            <div className="lg:col-span-6 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                Mapping the parking journey
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                A unified and intuitive flow for users, and powerful tools for administrators.
              </p>
            </div>
          </div>

          <div className="bg-[#F8F5FF] rounded-[28px] p-5 sm:p-6 border border-[#E9D5FF] shadow-2xs space-y-6">
            {/* User Flow */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#9333EA]"></span>
                <span className="text-xs font-bold text-[#9333EA] uppercase tracking-wider">
                  USER FLOW
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {userFlow.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <span className="px-3.5 py-1.5 rounded-xl bg-white border border-[#E9D5FF] text-xs sm:text-sm font-semibold text-[#172033] shadow-2xs">
                      {step}
                    </span>
                    {idx < userFlow.length - 1 && (
                      <span className="text-[#9333EA] font-bold text-sm">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Admin Flow */}
            <div className="pt-4 border-t border-[#E9D5FF]">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#172033]"></span>
                <span className="text-xs font-bold text-[#172033] uppercase tracking-wider">
                  ADMIN FLOW
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                {adminFlow.map((step, idx) => (
                  <React.Fragment key={idx}>
                    <span className="px-3.5 py-1.5 rounded-xl bg-white border border-[#E9D5FF] text-xs sm:text-sm font-semibold text-[#172033] shadow-2xs">
                      {step}
                    </span>
                    {idx < adminFlow.length - 1 && (
                      <span className="text-[#9333EA] font-bold text-sm">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          07 · CORE EXPERIENCE (CORE SCREENS)
          ==================================================== */}
      <section id="core-screens" className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">07</span>
            <span>CORE EXPERIENCE</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-8">
            <div className="lg:col-span-6 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                Core screens
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                A showcase of the main interfaces designed for ParkEasy across user discovery, spot reservations, and admin control centers.
              </p>
            </div>
          </div>

          {/* Actual UI Screens Showcase Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreScreens.map((screen) => (
              <div
                key={screen.id}
                className="group bg-[#F8F5FF] rounded-[24px] p-3.5 sm:p-4 border border-[#E9D5FF] shadow-2xs hover:border-[#9333EA]/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative rounded-[16px] overflow-hidden bg-white border border-[#E9D5FF] shadow-xs mb-3 aspect-[16/10] flex items-center justify-center">
                  <img
                    src={screen.image}
                    alt={screen.title}
                    className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div>
                  <h4 className="text-sm sm:text-base font-bold text-[#172033] mb-1 group-hover:text-[#9333EA] transition-colors">
                    {screen.title}
                  </h4>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {screen.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          08 · RESPONSIVE EXPERIENCE
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">08</span>
            <span>RESPONSIVE EXPERIENCE</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
            <div className="lg:col-span-5 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                Accessible anywhere
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                The interface is designed to be fully responsive, ensuring a seamless experience across desktops, tablets, and mobile devices.
              </p>
            </div>
          </div>

          {/* Mobile Screens Grid Showcase */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {mobileScreens.map((item, idx) => (
              <div
                key={idx}
                className="group bg-[#F8F5FF] rounded-[24px] p-3.5 sm:p-4 border border-[#E9D5FF] shadow-2xs hover:border-[#9333EA]/50 hover:shadow-lg transition-all duration-300 flex flex-col justify-between"
              >
                <div className="relative rounded-[18px] overflow-hidden bg-white border border-[#E9D5FF]/80 shadow-xs mb-3 flex items-center justify-center p-3 sm:p-4 min-h-[320px]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-auto max-h-[380px] object-contain block drop-shadow-xs group-hover:scale-[1.02] transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="pt-1">
                  <h4 className="text-sm sm:text-base font-bold text-[#172033] mb-1 group-hover:text-[#9333EA] transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          09 · DESIGN SYSTEM
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">09</span>
            <span>DESIGN SYSTEM</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
            <div className="lg:col-span-5 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                Visual language & components
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                A cohesive design language engineered for glanceable contrast, clear status communication, and intuitive parking management.
              </p>
            </div>
          </div>

          <div className="bg-[#F8F5FF] rounded-[28px] p-5 sm:p-6 border border-[#E9D5FF] shadow-2xs space-y-6">
            {/* Color System */}
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-[#9333EA] mb-3 uppercase tracking-wider">
                COLOR PALETTE
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 text-center">
                <div className="bg-white p-3 rounded-xl border border-[#E9D5FF] shadow-2xs">
                  <div className="w-8 h-8 rounded-full bg-[#9333EA] mx-auto mb-1.5 shadow-xs" />
                  <div className="text-xs font-bold text-[#172033]">Primary Purple</div>
                  <div className="text-[10px] text-[#64748B] font-mono">#9333EA</div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-[#E9D5FF] shadow-2xs">
                  <div className="w-8 h-8 rounded-full bg-[#A855F7] mx-auto mb-1.5 shadow-xs" />
                  <div className="text-xs font-bold text-[#172033]">Secondary</div>
                  <div className="text-[10px] text-[#64748B] font-mono">#A855F7</div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-[#E9D5FF] shadow-2xs">
                  <div className="w-8 h-8 rounded-full bg-[#E9D5FF] border border-[#C084FC] mx-auto mb-1.5 shadow-xs" />
                  <div className="text-xs font-bold text-[#172033]">Light Purple</div>
                  <div className="text-[10px] text-[#64748B] font-mono">#E9D5FF</div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-[#E9D5FF] shadow-2xs">
                  <div className="w-8 h-8 rounded-full bg-[#172033] mx-auto mb-1.5 shadow-xs" />
                  <div className="text-xs font-bold text-[#172033]">Deep Navy</div>
                  <div className="text-[10px] text-[#64748B] font-mono">#172033</div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-[#E9D5FF] shadow-2xs">
                  <div className="w-8 h-8 rounded-full bg-[#22C55E] mx-auto mb-1.5 shadow-xs" />
                  <div className="text-xs font-bold text-[#172033]">Success Green</div>
                  <div className="text-[10px] text-[#64748B] font-mono">#22C55E</div>
                </div>

                <div className="bg-white p-3 rounded-xl border border-[#E9D5FF] shadow-2xs">
                  <div className="w-8 h-8 rounded-full bg-[#64748B] mx-auto mb-1.5 shadow-xs" />
                  <div className="text-xs font-bold text-[#172033]">Slate Gray</div>
                  <div className="text-[10px] text-[#64748B] font-mono">#64748B</div>
                </div>
              </div>
            </div>

            {/* Typography & Components */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-4 border-t border-[#E9D5FF]">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#9333EA] mb-2 uppercase tracking-wider">
                  TYPOGRAPHY
                </h4>
                <div className="flex items-center gap-3">
                  <span className="text-3xl font-extrabold text-[#172033]">Aa</span>
                  <div className="text-xs sm:text-sm text-[#64748B] space-y-0.5">
                    <div><strong className="text-[#172033]">Heading:</strong> Inter Bold / 32px–48px</div>
                    <div><strong className="text-[#172033]">Subheading:</strong> Inter SemiBold / 20px</div>
                    <div><strong className="text-[#172033]">Body & Meta:</strong> Inter Regular / 15px / 13px</div>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#9333EA] mb-2 uppercase tracking-wider">
                  COMPONENTS
                </h4>
                <div className="flex flex-wrap items-center gap-2">
                  <button className="px-3.5 py-1.5 rounded-xl bg-[#9333EA] text-white font-bold text-xs shadow-2xs">
                    Primary Button
                  </button>
                  <button className="px-3.5 py-1.5 rounded-xl bg-white border border-[#E9D5FF] text-[#9333EA] font-bold text-xs shadow-2xs">
                    Secondary Button
                  </button>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 font-semibold text-xs border border-emerald-200">
                    ● Available Spot
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-purple-50 text-purple-700 font-semibold text-xs border border-purple-200">
                    ● Reserved
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          10 · DEVELOPMENT
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">10</span>
            <span>DEVELOPMENT</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-4 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                From design to deployment
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal mb-3">
                The project was built using modern web technologies with a focus on performance, scalability, and ease of use.
              </p>
              <p className="text-xs sm:text-sm text-[#9333EA] font-semibold italic">
                "ParkEasy was designed with implementation in mind, allowing the interface, interaction patterns, and system structure to translate into a functional product."
              </p>
            </div>

            <div className="lg:col-span-8 bg-[#F8F5FF] rounded-[28px] p-5 sm:p-6 border border-[#E9D5FF] shadow-2xs space-y-4">
              <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-2">
                {devPhases.map((phase, idx) => (
                  <React.Fragment key={idx}>
                    <div className="flex-1 min-w-[80px] bg-white rounded-xl p-2.5 sm:p-3 border border-[#E9D5FF] text-center shadow-2xs">
                      <div className="w-7 h-7 rounded-lg bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center mx-auto mb-1">
                        <phase.icon className="w-3.5 h-3.5 stroke-[2]" />
                      </div>
                      <div className="text-xs font-bold text-[#172033]">
                        {phase.label}
                      </div>
                    </div>
                    {idx < devPhases.length - 1 && (
                      <span className="text-[#9333EA] font-bold hidden sm:block">→</span>
                    )}
                  </React.Fragment>
                ))}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-3 border-t border-[#E9D5FF]">
                {techStack.map((tech, idx) => (
                  <div key={idx} className="bg-white rounded-2xl p-3 border border-[#E9D5FF] text-center shadow-2xs">
                    <div className="text-xs sm:text-sm font-bold text-[#172033] mb-0.5">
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
          11 · OUTCOME
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">11</span>
            <span>OUTCOME</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
            <div className="lg:col-span-5 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                A smarter parking experience
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                ParkEasy provides a more organized, efficient, and transparent parking management system for users and operators.
              </p>
            </div>
          </div>

          {/* 4 Outcome Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {outcomeCards.map((card, idx) => (
              <div
                key={idx}
                className="bg-[#F8F5FF] rounded-[24px] p-5 sm:p-6 border border-[#E9D5FF] shadow-2xs hover:border-[#9333EA]/50 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="w-9 h-9 rounded-xl bg-white text-[#9333EA] border border-[#E9D5FF] flex items-center justify-center mb-3.5 shadow-2xs">
                    <card.icon className="w-5 h-5 stroke-[2]" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#172033] uppercase tracking-wider mb-1.5">
                    {card.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed font-normal">
                    {card.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ====================================================
          12 · LEARNINGS & NEXT STEPS
          ==================================================== */}
      <section className="py-8 sm:py-10 border-b border-[#E2E8F0] bg-white">
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-2.5 mb-4 text-[#64748B] font-bold text-xs tracking-[0.22em] uppercase">
            <span className="w-6 h-6 rounded-md bg-[#F8F5FF] text-[#9333EA] flex items-center justify-center font-bold text-[10px]">12</span>
            <span>LEARNINGS & NEXT STEPS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center mb-6">
            <div className="lg:col-span-5 pr-0 lg:pr-4">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#172033] tracking-tight mb-2">
                What's next?
              </h3>
              <p className="text-sm sm:text-base text-[#64748B] leading-relaxed font-normal">
                Reflections on the project outcomes and prioritized roadmap for future iterations.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Key Learnings */}
            <div className="bg-[#F8F5FF] rounded-[24px] p-6 border border-[#E9D5FF] shadow-2xs">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#9333EA]" />
                <h4 className="text-xs sm:text-sm font-bold text-[#9333EA] uppercase tracking-wider">
                  KEY LEARNINGS
                </h4>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-[#172033] font-medium">
                {keyLearnings.map((l, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#9333EA] shrink-0 mt-0.5 stroke-[2]" />
                    <span className="leading-snug">{l}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Next Steps */}
            <div className="bg-[#F8F5FF] rounded-[24px] p-6 border border-[#E9D5FF] shadow-2xs">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#172033]" />
                <h4 className="text-xs sm:text-sm font-bold text-[#172033] uppercase tracking-wider">
                  NEXT STEPS
                </h4>
              </div>
              <ul className="space-y-3 text-xs sm:text-sm text-[#172033] font-medium">
                {nextSteps.map((s, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-4 h-4 rounded-full bg-[#E9D5FF] text-[#9333EA] font-bold text-[10px] flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-snug">{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================
          FOOTER
          ==================================================== */}
      <footer className="py-12 sm:py-16 bg-[#FAF8FF] border-t border-[#E9D5FF] relative overflow-hidden">
        {/* Subtle background blob */}
        <div className="absolute -bottom-10 right-0 w-96 h-96 bg-radial from-purple-200/40 via-transparent to-transparent pointer-events-none" />

        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 lg:px-16 relative z-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#E9D5FF]">
            <div className="text-left">
              <div className="flex items-center gap-2.5 mb-1.5">
                <div className="w-7 h-7 rounded-lg bg-[#9333EA] text-white flex items-center justify-center shadow-xs">
                  <Car className="w-4 h-4" />
                </div>
                <span className="text-lg font-extrabold text-[#172033] tracking-tight">
                  Park<span className="text-[#9333EA]">Easy</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#64748B]">
                Smarter parking for brighter cities.
              </p>
            </div>

            <div className="flex items-center gap-8 text-xs sm:text-sm font-bold text-[#64748B]">
              <Link to="/work" className="hover:text-[#9333EA] transition-colors">
                Work
              </Link>
              <Link to="/about" className="hover:text-[#9333EA] transition-colors">
                About
              </Link>
              <Link to="/contact" className="hover:text-[#9333EA] transition-colors">
                Contact
              </Link>
            </div>

            <div className="flex items-center gap-3">
              <a
                href="https://www.linkedin.com/in/shubhampatil0507/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded-full bg-white border border-[#E9D5FF] flex items-center justify-center text-[#9333EA] hover:bg-[#9333EA] hover:text-white transition-all shadow-2xs"
              >
                in
              </a>
              <a
                href="https://www.instagram.com/patil0507?hvrq=MTZubjF3enFmMnFleg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded-full bg-white border border-[#E9D5FF] flex items-center justify-center text-[#9333EA] hover:bg-[#9333EA] hover:text-white transition-all shadow-2xs"
              >
                ig
              </a>
              <a
                href="https://github.com/shubpatil654"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="w-8 h-8 rounded-full bg-white border border-[#E9D5FF] flex items-center justify-center text-[#9333EA] hover:bg-[#9333EA] hover:text-white transition-all shadow-2xs"
              >
                gh
              </a>
            </div>
          </div>

          <div className="pt-6 text-center text-xs text-[#64748B] font-medium">
            Designed & Developed by <strong className="text-[#172033]">Shubham Patil</strong>
          </div>
        </div>
      </footer>
    </div>
  );
}
