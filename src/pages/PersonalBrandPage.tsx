import React, { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Sparkles, Compass, BrainCircuit, CheckCircle2, Layers, Lightbulb, Eye, ArrowRight, Play, Images, Users } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { LightboxModal, MediaAsset } from '../components/MediaSystem';
import { ContactCtaSection } from '../components/ContactCtaSection';

import creatorReelVid from '../assets/videos/creative-showcase/creator_reel.mp4';
import creativeTeamImg from '../assets/images/creative-showcase/creative-team/creative_team.jpg';

import noodlesFriedBoiledEggImg from '../assets/images/creative-showcase/chow-plug/noodles_fried_boiled_egg.jpg';
import chickenPuffpuffImg from '../assets/images/creative-showcase/chow-plug/chicken_puffpuff.jpg';
import jollofFriedChickenColeslawImg from '../assets/images/creative-showcase/chow-plug/jollof_fried_chicken_coleslaw.jpg';
import noodlesImg from '../assets/images/creative-showcase/chow-plug/noodles.jpg';
import jollofFriedBeefPlantainEggImg from '../assets/images/creative-showcase/chow-plug/jollof_fried_beef_plantain_egg.jpg';
import jollofChickenBulk01Img from '../assets/images/creative-showcase/chow-plug/jollof_chicken_bulk_01.jpg';
import spaghettiChickenImg from '../assets/images/creative-showcase/chow-plug/spaghetti_chicken.jpg';
import noodlesChickenPlantainImg from '../assets/images/creative-showcase/chow-plug/noodles_chicken_plantain.jpg';
import jollofChickenImg from '../assets/images/creative-showcase/chow-plug/jollof_chicken.jpg';
import jollofChickenBulk02Img from '../assets/images/creative-showcase/chow-plug/jollof_chicken_bulk_02.jpg';

import apparel01Img from '../assets/images/creative-showcase/apparel/design_01.jpg';
import apparel02Img from '../assets/images/creative-showcase/apparel/design_02.jpg';
import apparel03Img from '../assets/images/creative-showcase/apparel/design_03.jpg';
import apparel04Img from '../assets/images/creative-showcase/apparel/design_04.jpg';
import apparel05Img from '../assets/images/creative-showcase/apparel/design_05.jpg';
import apparel06Img from '../assets/images/creative-showcase/apparel/design_06.jpg';
import apparel07Img from '../assets/images/creative-showcase/apparel/design_07.jpg';
import apparel08Img from '../assets/images/creative-showcase/apparel/design_08.jpg';

const apparelImageList = [
  { img: apparel01Img, title: 'Concept Design 01' },
  { img: apparel02Img, title: 'Concept Design 02' },
  { img: apparel03Img, title: 'Concept Design 03' },
  { img: apparel04Img, title: 'Concept Design 04' },
  { img: apparel05Img, title: 'Concept Design 05' },
  { img: apparel06Img, title: 'Concept Design 06' },
  { img: apparel07Img, title: 'Concept Design 07' },
  { img: apparel08Img, title: 'Concept Design 08' },
];

const apparelGallery: MediaAsset[] = apparelImageList.map((item, idx) => ({
  number: String(idx + 1).padStart(2, '0'),
  title: `Apparel Design — ${item.title}`,
  category: 'Fashion • Streetwear • Brand',
  description: 'A collection of visual concepts, merchandise graphics and apparel design experiments created across personal and collaborative brand projects.',
  type: 'image',
  image: item.img,
}));

const creatorReelAsset: MediaAsset = {
  number: '01',
  title: 'Creator Reel',
  category: 'Behind the Scenes • Lifestyle',
  description: 'A personal reel showcasing my work behind the camera, creative process, production moments and everyday lifestyle as a multimedia creative.',
  type: 'video',
  src: creatorReelVid,
};

const chowPlugImageList = [
  { img: noodlesFriedBoiledEggImg, title: 'Fried Noodles with Boiled Egg' },
  { img: chickenPuffpuffImg, title: 'Crispy Chicken & Puff Puff' },
  { img: jollofFriedChickenColeslawImg, title: 'Jollof & Fried Rice with Chicken & Coleslaw' },
  { img: noodlesImg, title: 'Signature Stir-Fried Noodles' },
  { img: jollofFriedBeefPlantainEggImg, title: 'Special Combo: Jollof, Fried Rice, Beef, Plantain & Egg' },
  { img: jollofChickenBulk01Img, title: 'Bulk Catering Service (Package 1)' },
  { img: spaghettiChickenImg, title: 'Stir-Fried Spaghetti with Peppered Chicken' },
  { img: noodlesChickenPlantainImg, title: 'Noodles with Peppered Chicken & Fried Plantain' },
  { img: jollofChickenImg, title: 'Smokey Jollof Rice & Chicken' },
  { img: jollofChickenBulk02Img, title: 'Bulk Catering Service (Package 2)' },
];

const chowPlugGallery: MediaAsset[] = chowPlugImageList.map((item, idx) => ({
  number: String(idx + 1).padStart(2, '0'),
  title: `Chow Plug — ${item.title}`,
  category: 'Food Brand • Catering • Entrepreneurship',
  description: 'Chow Plug is my entrepreneurial food brand where I previously operated a walk-in food outlet and now provide catering for events and bulk food orders. This gallery showcases a selection of meals and catering work from my journey.',
  type: 'image',
  image: item.img,
}));

const creativeTeamAsset: MediaAsset = {
  number: '03',
  title: 'Creative Team',
  category: 'Collaboration • Production',
  description: 'One of the greatest parts of my creative journey has been collaborating with talented teams to deliver meaningful productions. This photo represents one of those moments.',
  type: 'image',
  image: creativeTeamImg,
};

const narrativeSections = [
  { id: 'hero', number: '01', title: 'Hero' },
  { id: 'philosophy', number: '02', title: 'Philosophy' },
  { id: 'creative-journey', number: '03', title: 'Creative Journey' },
  { id: 'how-i-think', number: '04', title: 'How I Think' },
  { id: 'creative-process', number: '05', title: 'Creative Process' },
  { id: 'ai-and-creativity', number: '06', title: 'AI & Creativity' },
  { id: 'core-strengths', number: '07', title: 'Core Strengths' },
  { id: 'long-term-vision', number: '08', title: 'Long-Term Vision' },
  { id: 'reflection', number: '09', title: 'Reflection' },
  { id: 'media-and-contact', number: '10', title: 'Contact' },
];

export const PersonalBrandPage: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>('hero');

  // Lightbox Modal state
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);
  const [activeModalItems, setActiveModalItems] = useState<MediaAsset[]>([creatorReelAsset]);
  const [activeModalTitle, setActiveModalTitle] = useState<string>('Creative Showcase');

  const handleOpenModal = (items: MediaAsset[], title: string, index: number = 0) => {
    setActiveModalItems(items);
    setActiveModalTitle(title);
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.7], [0, -30]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSectionId(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -55% 0px' }
    );

    narrativeSections.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeSectionIndex = narrativeSections.findIndex((s) => s.id === activeSectionId);
  const activeSectionObj = narrativeSections[activeSectionIndex >= 0 ? activeSectionIndex : 0];

  const handleOpenLightbox = (index: number) => {
    setLightboxIndex(index);
    setIsLightboxOpen(true);
  };

  return (
    <div className="w-full bg-white text-[#1D1D1F] relative selection:bg-[#1D1D1F] selection:text-white">
      {/* Subtle Floating Reading Progress Indicator */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-3 px-4 py-2 rounded-full bg-white/90 border border-[#E5E5E7] backdrop-blur-md shadow-sm font-mono text-xs text-[#515154] transition-all">
        <span className="w-2 h-2 rounded-full bg-[#1D1D1F] animate-pulse" />
        <span className="text-[#1D1D1F] font-semibold">{activeSectionObj.number} / 10</span>
        <span className="text-[#86868B]">//</span>
        <span className="text-[#1D1D1F] font-medium">{activeSectionObj.title}</span>
      </div>

      {/* 1. HERO SECTION */}
      <section
        id="hero"
        ref={heroRef}
        className="w-full min-h-[90vh] bg-[#0A0A0C] text-white relative flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-24 py-24 md:py-32 scroll-mt-16 overflow-hidden selection:bg-white selection:text-black"
      >
        {/* Ambient Subtle Backlight */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{
              opacity: [0.15, 0.25, 0.15],
              scale: [1, 1.08, 1],
            }}
            transition={{
              duration: 10,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute -top-[20%] -left-[10%] w-[55vw] h-[55vw] rounded-full bg-gradient-to-br from-slate-700/30 via-zinc-800/20 to-transparent blur-3xl"
          />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#0A0A0C_80%)]" />
        </div>

        {/* Hero Top Metadata */}
        <motion.div style={{ opacity: heroOpacity, y: heroY }} className="relative z-10 max-w-7xl mx-auto w-full pt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6 mb-12">
            <span className="px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 text-xs font-mono tracking-widest uppercase text-white/90">
              Flagship Profile // 2026
            </span>
            <span className="text-xs font-mono uppercase tracking-widest text-white/60">
              Creative Direction • Storytelling • Content Strategy
            </span>
          </div>

          <div className="max-w-4xl">
            <span className="text-xs font-mono uppercase tracking-[0.25em] text-white/50 block mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-white" /> Flagship Profile
            </span>
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-medium tracking-tight text-white leading-[1.08] mb-8">
              Building a Creative Career Through Curiosity
            </h1>
            <p className="text-lg sm:text-2xl text-white/80 font-normal leading-relaxed max-w-3xl mb-12">
              Exploring storytelling, design, technology and AI to create meaningful digital experiences.
            </p>
          </div>
        </motion.div>

        {/* Hero Hook Quote */}
        <div className="relative z-10 max-w-7xl mx-auto w-full pt-8 border-t border-white/10">
          <p className="text-base sm:text-xl text-white/90 font-normal leading-relaxed italic max-w-4xl">
            “I don't believe creativity is about following trends. I believe it's about asking better questions, exploring different perspectives and building solutions that people genuinely connect with.”
          </p>
        </div>
      </section>

      {/* EDITORIAL CONTENT CONTAINER */}
      <div className="max-w-5xl mx-auto px-6 sm:px-12 md:px-16 py-20 md:py-32 space-y-28 md:space-y-40">
        {/* 2. PHILOSOPHY */}
        <section id="philosophy" className="scroll-mt-24 border-b border-[#E5E5E7] pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4 flex items-center gap-2">
              <Compass className="w-4 h-4 text-[#1D1D1F]" /> 02 // Philosophy
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-8">
              Curiosity as a Driving Force
            </h2>
            <div className="pl-6 border-l-2 border-[#1D1D1F] space-y-6">
              <p className="text-lg sm:text-xl text-[#515154] leading-relaxed font-normal">
                Curiosity drives everything I create. Even when something has been done before, I enjoy exploring different approaches that make the outcome more meaningful, memorable and useful.
              </p>
              <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed">
                Learning never stops, and every project is an opportunity to improve.
              </p>
            </div>
          </motion.div>
        </section>

        {/* 3. CREATIVE JOURNEY */}
        <section id="creative-journey" className="scroll-mt-24 border-b border-[#E5E5E7] pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4 flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#1D1D1F]" /> 03 // Creative Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-8">
              Documenting Growth & Multidisciplinary Craft
            </h2>
            <p className="text-lg sm:text-xl text-[#515154] leading-relaxed mb-8">
              This project represents my personal journey as a multidisciplinary creative. It documents how I approach problems, experiment with ideas and continuously develop new skills across content creation, branding, UI/UX and digital experiences.
            </p>
            <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed">
              Rather than focusing on one discipline, I intentionally combine different creative fields to produce work that is thoughtful, functional and engaging.
            </p>
          </motion.div>
        </section>

        {/* 4. HOW I THINK */}
        <section id="how-i-think" className="scroll-mt-24 border-b border-[#E5E5E7] pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4 flex items-center gap-2">
              <Lightbulb className="w-4 h-4 text-[#1D1D1F]" /> 04 // How I Think
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-12">
              Principles of Operation
            </h2>

            <div className="space-y-6">
              {[
                { label: 'Research first.', detail: 'Build a deep baseline understanding before making visual or strategic decisions.' },
                { label: 'Think deeply.', detail: 'Uncover the underlying objectives and evaluate multiple creative angles.' },
                { label: 'Experiment.', detail: 'Test ideas, storytelling formats and emerging tools without fear of failure.' },
                { label: 'Refine.', detail: 'Edit rigorously to remove friction and polish every visual and textual detail.' },
                { label: 'Deliver with intention.', detail: 'Ensure every artifact serves a genuine purpose and communicates clearly.' },
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-baseline justify-between py-4 border-b border-[#F0F0F2] gap-2">
                  <span className="text-xl sm:text-2xl font-medium text-[#1D1D1F]">{item.label}</span>
                  <span className="text-sm font-mono text-[#86868B]">{item.detail}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 5. CREATIVE PROCESS */}
        <section id="creative-process" className="scroll-mt-24 border-b border-[#E5E5E7] pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4">
              05 // Creative Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-12">
              Structured Methodology
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="py-6 border-t-2 border-[#1D1D1F]">
                <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                  Phase 01
                </span>
                <h3 className="text-xl font-medium text-[#1D1D1F] mb-3">
                  Research First & Deep Thinking
                </h3>
                <p className="text-sm text-[#515154] leading-relaxed">
                  Research first. Think deeply. Ask better questions and explore different perspectives before writing or designing.
                </p>
              </div>

              <div className="py-6 border-t-2 border-[#1D1D1F]">
                <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                  Phase 02
                </span>
                <h3 className="text-xl font-medium text-[#1D1D1F] mb-3">
                  Experimentation & AI Workflows
                </h3>
                <p className="text-sm text-[#515154] leading-relaxed">
                  Experiment with ideas, storytelling formats and AI tools to accelerate research and improve execution.
                </p>
              </div>

              <div className="py-6 border-t-2 border-[#1D1D1F]">
                <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                  Phase 03
                </span>
                <h3 className="text-xl font-medium text-[#1D1D1F] mb-3">
                  Refinement & Delivery
                </h3>
                <p className="text-sm text-[#515154] leading-relaxed">
                  Refine meticulously and deliver with intention, producing work that is thoughtful, functional and engaging.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* 6. AI & CREATIVITY */}
        <section id="ai-and-creativity" className="scroll-mt-24 border-b border-[#E5E5E7] pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4 flex items-center gap-2">
              <BrainCircuit className="w-4 h-4 text-[#1D1D1F]" /> 06 // AI & Creativity
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-8">
              Human-Centered Technology Workflow
            </h2>
            <p className="text-lg sm:text-xl text-[#515154] leading-relaxed">
              AI is part of my workflow, not a replacement for creativity. I use it to accelerate research, organise ideas, improve execution and create better outcomes while keeping creative thinking at the centre of every project.
            </p>
          </motion.div>
        </section>

        {/* 7. CORE STRENGTHS */}
        <section id="core-strengths" className="scroll-mt-24 border-b border-[#E5E5E7] pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4">
              07 // Core Strengths
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-10">
              Multidisciplinary Capabilities
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {[
                'Creative Direction',
                'Content Strategy',
                'Video Production',
                'Video Editing',
                'Graphic Design',
                'Brand Storytelling',
                'UI/UX Design',
                'Creative Problem Solving',
              ].map((strength, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-xl bg-[#FAFAFC] border border-[#E5E5E7] flex items-center gap-3 text-sm font-medium text-[#1D1D1F]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#1D1D1F] shrink-0" />
                  <span>{strength}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 8. LONG-TERM VISION */}
        <section id="long-term-vision" className="scroll-mt-24 border-b border-[#E5E5E7] pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4 flex items-center gap-2">
              <Eye className="w-4 h-4 text-[#1D1D1F]" /> 08 // Long-Term Vision
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-8">
              Building a Collaborative Creative Platform
            </h2>
            <p className="text-lg sm:text-xl text-[#515154] leading-relaxed">
              Build a creative organisation where designers, filmmakers, strategists and storytellers collaborate to produce exceptional work while continuously learning, teaching and pushing creative boundaries.
            </p>
          </motion.div>
        </section>

        {/* 9. REFLECTION */}
        <section id="reflection" className="scroll-mt-24 border-b border-[#E5E5E7] pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4">
              09 // Reflection
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] mb-8">
              Continuous Growth & Intentional Craft
            </h2>
            <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
              <p className="text-lg sm:text-xl text-[#515154] leading-relaxed font-normal">
                Every project I create teaches me something new. My goal is not simply to produce beautiful work, but to keep becoming a more thoughtful creative who solves meaningful problems and leaves every project better than I found it.
              </p>
            </div>
          </motion.div>
        </section>

        {/* CREATIVE SHOWCASE SECTION */}
        <section className="scroll-mt-24 border-b border-[#E5E5E7] pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-2">
                  Creative Showcase
                </span>
                <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F]">
                  Creative Showcase
                </h2>
              </div>
              <p className="text-xs text-[#86868B] max-w-md leading-relaxed text-left md:text-right">
                A curated collection of creative work, entrepreneurial ventures and behind-the-scenes moments beyond my featured client projects.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {/* PROJECT 01: Creator Reel */}
              <button
                onClick={() => handleOpenModal([creatorReelAsset], 'Creator Reel', 0)}
                className="text-left rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] p-5 sm:p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                    <span>01 // Behind the Scenes • Lifestyle</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white text-[10px]">Video</span>
                  </div>

                  <h3 className="text-xl font-medium text-[#1D1D1F] group-hover:text-black mb-3 flex items-center justify-between">
                    <span>Creator Reel</span>
                    <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                  </h3>

                  {/* Embedded Video Cover Preview */}
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#121214] mb-3.5 border border-[#E5E5E7]/80 shadow-sm">
                    <video
                      src={creatorReelVid}
                      preload="metadata"
                      muted
                      playsInline
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                      <div className="w-12 h-12 rounded-full bg-white/90 text-[#1D1D1F] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-[#515154] leading-relaxed">
                    A personal reel showcasing my work behind the camera, creative process, production moments and everyday lifestyle as a multimedia creative.
                  </p>
                </div>
              </button>

              {/* PROJECT 02: Chow Plug Gallery */}
              <button
                onClick={() => handleOpenModal(chowPlugGallery, 'Chow Plug Gallery', 0)}
                className="text-left rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] p-5 sm:p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                    <span>02 // Food Brand • Catering</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white text-[10px]">Gallery</span>
                  </div>

                  <h3 className="text-xl font-medium text-[#1D1D1F] group-hover:text-black mb-3 flex items-center justify-between">
                    <span>Chow Plug Gallery</span>
                    <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                  </h3>

                  {/* Embedded Gallery Cover Image Preview */}
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#E5E5E7] mb-3.5 border border-[#E5E5E7]/80 shadow-sm">
                    <img
                      src={chowPlugGallery[0].image}
                      alt="Chow Plug Gallery Cover"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                    <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                      <Images className="w-3.5 h-3.5" />
                      <span>{chowPlugGallery.length} Photos</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#515154] leading-relaxed">
                    Chow Plug is my entrepreneurial food brand where I previously operated a walk-in food outlet and now provide catering for events and bulk food orders. This gallery showcases a selection of meals and catering work from my journey.
                  </p>
                </div>
              </button>

              {/* PROJECT 03: Creative Team */}
              <button
                onClick={() => handleOpenModal([creativeTeamAsset], 'Creative Team', 0)}
                className="text-left rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] p-5 sm:p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between h-full"
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                    <span>03 // Collaboration • Production</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white text-[10px]">Photo</span>
                  </div>

                  <h3 className="text-xl font-medium text-[#1D1D1F] group-hover:text-black mb-3 flex items-center justify-between">
                    <span>Creative Team</span>
                    <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                  </h3>

                  {/* Embedded Creative Team Image Preview */}
                  <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#E5E5E7] mb-3.5 border border-[#E5E5E7]/80 shadow-sm">
                    <img
                      src={creativeTeamImg}
                      alt="Creative Team Showcase"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                    <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                      <Users className="w-3.5 h-3.5" />
                      <span>Team Photo</span>
                    </div>
                  </div>

                  <p className="text-xs text-[#515154] leading-relaxed">
                    One of the greatest parts of my creative journey has been collaborating with talented teams to deliver meaningful productions. This photo represents one of those moments.
                  </p>
                </div>
              </button>

              {/* PROJECT 04: Apparel Design */}
              <button
                onClick={() => {
                  if (apparelGallery.length > 0) {
                    handleOpenModal(apparelGallery, 'Apparel Design', 0);
                  }
                }}
                className={`text-left rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] p-5 sm:p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 group ${apparelGallery.length > 0 ? 'cursor-pointer' : 'cursor-default'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between h-full`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                    <span>04 // Fashion • Streetwear • Brand</span>
                    <span className="px-2 py-0.5 rounded-full bg-[#1D1D1F] text-white text-[10px]">
                      {apparelGallery.length > 0 ? 'Gallery' : 'Apparel'}
                    </span>
                  </div>

                  <h3 className="text-xl font-medium text-[#1D1D1F] group-hover:text-black mb-3 flex items-center justify-between">
                    <span>Apparel Design</span>
                    <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                  </h3>

                  {/* Embedded Apparel Cover Image Preview or Placeholder */}
                  {apparelGallery.length > 0 ? (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#E5E5E7] mb-3.5 border border-[#E5E5E7]/80 shadow-sm">
                      <img
                        src={apparelGallery[0].image}
                        alt="Apparel Design Cover"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                      <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                        <Images className="w-3.5 h-3.5" />
                        <span>{apparelGallery.length} Designs</span>
                      </div>
                    </div>
                  ) : (
                    <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#F0F0F2] border border-dashed border-[#D2D2D7] mb-3.5 flex items-center justify-center">
                      <div className="text-center p-4">
                        <Sparkles className="w-5 h-5 text-[#86868B] mx-auto mb-1" />
                        <span className="text-xs font-mono text-[#86868B]">Ready for Apparel Uploads</span>
                      </div>
                    </div>
                  )}

                  <p className="text-xs text-[#515154] leading-relaxed">
                    A collection of visual concepts, merchandise graphics and apparel design experiments created across personal and collaborative brand projects.
                  </p>
                </div>
              </button>

              {/* PROJECTS 05–06: Coming Soon Placeholders */}
              {[
                { number: '05', category: 'Future Project' },
                { number: '06', category: 'Future Project' },
              ].map((item) => (
                <div
                  key={item.number}
                  className="rounded-2xl bg-[#FAFAFC]/60 border border-dashed border-[#E5E5E7] p-5 sm:p-6 flex flex-col justify-between h-full opacity-85"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                      <span>{item.number} // {item.category}</span>
                      <Sparkles className="w-3.5 h-3.5 text-[#C7C7CC]" />
                    </div>

                    <h3 className="text-xl font-medium text-[#1D1D1F] mb-3">
                      Coming Soon
                    </h3>

                    <div className="w-full aspect-video rounded-xl bg-[#F0F0F2] border border-dashed border-[#D2D2D7] mb-3.5 flex items-center justify-center">
                      <span className="text-xs font-mono text-[#A1A1A6] uppercase tracking-wider">Coming Soon</span>
                    </div>

                    <p className="text-xs text-[#86868B] leading-relaxed">
                      This section will continue to grow with future creative projects, collaborations and experiences.
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* 10. NEXT NAVIGATION / RETURN TO WORK */}
        <section className="scroll-mt-24">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-6">
            Navigation
          </span>

          <Link
            to="/work"
            className="group flex flex-col md:flex-row md:items-center justify-between p-8 sm:p-12 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] hover:border-[#D2D2D7] hover:shadow-md transition-all duration-300 cursor-pointer gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
          >
            <div>
              <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-2">
                Portfolio Index
              </span>
              <h3 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] group-hover:text-black transition-colors mb-2">
                Return to Work
              </h3>
              <p className="text-xs sm:text-sm font-mono text-[#86868B]">
                Selected Case Studies & Portfolio Overview
              </p>
            </div>

            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest font-semibold text-[#1D1D1F] group-hover:translate-x-1 transition-transform">
              <span>View All Work</span>
              <ArrowRight className="w-5 h-5" />
            </div>
          </Link>
        </section>
      </div>

      {/* 10. CONTACT CTA SECTION */}
      <div id="media-and-contact" className="scroll-mt-16">
        <ContactCtaSection />
      </div>

      {/* Reusable Lightbox Modal */}
      <LightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        items={activeModalItems}
        currentIndex={lightboxIndex}
        onSelectIndex={(newIdx) => setLightboxIndex(newIdx)}
        title={activeModalTitle}
      />
    </div>
  );
};




