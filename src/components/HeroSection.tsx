import React from 'react';
import { ArrowDown, FileText, Layers, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export const HeroSection: React.FC = () => {
  const scrollToWork = () => {
    const workElem = document.getElementById('work');
    if (workElem) {
      workElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="min-h-screen w-full bg-white flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-24 pt-28 md:pt-36 pb-12 selection:bg-[#1D1D1F] selection:text-white relative overflow-hidden">
      {/* Main Grid: Left Narrative + Right Real Work Preview Composition */}
      <div className="my-auto w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Narrative Column */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 flex flex-col items-start pr-0 lg:pr-4"
        >
          {/* Small Eyebrow */}
          <span className="text-xs font-semibold text-[#1D1D1F] tracking-[0.16em] uppercase font-mono mb-6">
            MICHEAL UZONDU
          </span>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-[56px] font-medium tracking-[-0.035em] text-[#1D1D1F] leading-[1.1] mb-8">
            Creating thoughtful solutions through creativity, technology and continuous learning.
          </h1>

          {/* Supporting Copy */}
          <p className="text-base sm:text-lg md:text-[20px] font-normal text-[#6E6E73] leading-[1.5] max-w-2xl mb-10 tracking-[-0.015em]">
            I'm a multidisciplinary creative passionate about solving problems through design, storytelling and technology. My work spans branding, digital experiences, video production and AI-assisted workflows, with a focus on creating thoughtful solutions that are both meaningful and practical.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={scrollToWork}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#1D1D1F] text-white text-xs sm:text-sm font-medium rounded-full hover:bg-black active:scale-[0.98] transition-all group duration-200 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] focus-visible:ring-offset-2"
            >
              <span>Explore My Work</span>
              <ArrowDown className="w-4 h-4 text-white/80 group-hover:text-white group-hover:translate-y-0.5 transition-all duration-200" />
            </button>

            <Link
              to="/resume"
              className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#E5E5E7] text-[#1D1D1F] bg-white text-xs sm:text-sm font-medium rounded-full hover:bg-[#F5F5F7] hover:border-[#D2D2D7] active:scale-[0.98] transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] focus-visible:ring-offset-2"
            >
              <FileText className="w-4 h-4 text-[#6E6E73]" />
              <span>Download Resume</span>
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Real Project Previews Composition Placeholder */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex flex-col w-full"
        >
          <div className="w-full relative rounded-2xl border border-[#E5E5E7] bg-[#F5F5F7] p-6 sm:p-8 flex flex-col justify-between min-h-[420px] space-y-6">
            
            {/* Header Tag */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E5E5E7]">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#86868B] flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5" /> Selected Works Showcase
              </span>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white border border-[#E5E5E7] text-[#515154]">
                3 Featured Works
              </span>
            </div>

            {/* Stacked Project Preview Cards */}
            <div className="space-y-3.5">
              {/* Project Card Slot 01: JMA Autos */}
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <Link
                  to="/work/jma-autos"
                  className="p-4 bg-white rounded-xl border border-[#E5E5E7] flex items-center justify-between shadow-2xs cursor-pointer group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] border border-[#E5E5E7] flex items-center justify-center font-mono text-xs font-semibold text-[#1D1D1F]">
                      01
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-semibold text-[#1D1D1F] group-hover:text-black transition-colors">
                        JMA Autos
                      </h3>
                      <p className="text-[11px] font-mono text-[#86868B]">
                        Video Production & Brand Design
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#1D1D1F] px-2 py-0.5 rounded bg-[#F5F5F7] border border-[#E5E5E7]">
                    Creative Studio
                  </span>
                </Link>
              </motion.div>

              {/* Project Card Slot 02: UX Master Learning Map */}
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <Link
                  to="/work/ux-master"
                  className="p-4 bg-white rounded-xl border border-[#E5E5E7] flex items-center justify-between shadow-2xs cursor-pointer group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] border border-[#E5E5E7] flex items-center justify-center font-mono text-xs font-semibold text-[#1D1D1F]">
                      02
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-semibold text-[#1D1D1F] group-hover:text-black transition-colors">
                        UX Master Learning Map
                      </h3>
                      <p className="text-[11px] font-mono text-[#86868B]">
                        UX, UI & Frontend
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#1D1D1F] px-2 py-0.5 rounded bg-[#F5F5F7] border border-[#E5E5E7]">
                    Case Study
                  </span>
                </Link>
              </motion.div>

              {/* Project Card Slot 03: Personal Brand */}
              <motion.div whileHover={{ x: 4 }} transition={{ duration: 0.2 }}>
                <Link
                  to="/work/personal-brand"
                  className="p-4 bg-white rounded-xl border border-[#E5E5E7] flex items-center justify-between shadow-2xs cursor-pointer group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-8 h-8 rounded-lg bg-[#F5F5F7] border border-[#E5E5E7] flex items-center justify-center font-mono text-xs font-semibold text-[#1D1D1F]">
                      03
                    </div>
                    <div>
                      <h3 className="text-xs sm:text-sm font-semibold text-[#1D1D1F] group-hover:text-black transition-colors">
                        Personal Brand
                      </h3>
                      <p className="text-[11px] font-mono text-[#86868B]">
                        Storytelling & Content
                      </p>
                    </div>
                  </div>
                  <span className="text-[10px] font-mono text-[#1D1D1F] px-2 py-0.5 rounded bg-[#F5F5F7] border border-[#E5E5E7]">
                    Personal Project
                  </span>
                </Link>
              </motion.div>
            </div>

            {/* Bottom Caption */}
            <div className="pt-3 border-t border-[#E5E5E7] flex items-center justify-between text-[11px] font-mono text-[#86868B]">
              <span className="flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 text-[#1D1D1F]" /> Curated Selected Projects
              </span>
              <span>2026 Edition</span>
            </div>

          </div>
        </motion.div>
      </div>

      {/* Subtle Bottom Scroll Indicator */}
      <div className="w-full border-t border-[#E5E5E7] pt-5 mt-12 flex items-center justify-between text-xs text-[#86868B] font-mono">
        <span>Micheal Uzondu — Portfolio</span>
        <button
          onClick={scrollToWork}
          className="flex items-center gap-2 hover:text-[#1D1D1F] transition-colors cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] rounded"
        >
          <span className="uppercase tracking-wider text-[10px]">Scroll</span>
          <div className="w-3.5 h-5 rounded-full border border-[#86868B] group-hover:border-[#1D1D1F] flex items-start justify-center p-1 transition-colors">
            <div className="w-0.5 h-1.5 bg-[#86868B] group-hover:bg-[#1D1D1F] rounded-full animate-bounce" />
          </div>
        </button>
        <span>Portfolio Showcase</span>
      </div>
    </section>
  );
};
