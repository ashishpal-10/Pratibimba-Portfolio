'use client';

import React from 'react';
import About from '@/components/About';
import Contacts from '@/components/Contacts';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Projects from '@/components/Projects';



export default function HomePage() {

  return (
    <div className="min-h-dvh mt-6 bg-[#0d0d0d] text-white selection:bg-[#f5f5f5] selection:text-[#111111]">
      {/* Outer Desktop Case-Study Intro Band (above rounded page frame, matching desktop design) */}
    

      {/* Main Rounded Portfolio Container */}
      <div className="mx-auto max-w-[1200px] px-2.5 py-2.5 sm:px-6 sm:py-6 lg:px-8 lg:pb-12 lg:pt-0">
        <div className="relative overflow-clip rounded-[24px] sm:rounded-[32px] border border-white/15 bg-[#111111] px-5 sm:px-8 lg:px-12">
          <Header />

          <main>
            <Hero />
            <About />
            <Projects />
          </main>

          <Contacts />
        </div>
      </div>

     
    </div>
  );
}
