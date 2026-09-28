import React from 'react';
import Hero from '../components/Hero';
import ToolsStrip from '../components/ToolsStrip';
import FeaturedProjects from '../components/FeaturedProjects';
import Services from '../components/Services';
import CreativePlayground from '../components/CreativePlayground';
import About from '../components/About';
import ProcessAndSkills from '../components/ProcessAndSkills';
import Footer from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Hero />
      <ToolsStrip />
      <FeaturedProjects />
      <Services />
      <CreativePlayground />
      <About />
      <ProcessAndSkills />
      <Footer />
    </main>
  );
}
