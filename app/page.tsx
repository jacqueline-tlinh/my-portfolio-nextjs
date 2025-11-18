'use client';

import { useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Contact from '@/components/Contact';
import Others from '@/components/Others';

export default function Home() {
  const [widgetVisible, setWidgetVisible] = useState(false);
  
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <Header widgetVisible={widgetVisible} setWidgetVisible={setWidgetVisible} />
      <Hero widgetVisible={widgetVisible} />
      <About />
      <Projects />
      <Contact />
      <Others />
    </div>
  );
}