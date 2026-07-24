import React, { useRef, useState, useEffect } from 'react';
import { ArrowUpRight, Film, Play, ImageIcon, CheckCircle2, Camera } from 'lucide-react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  MediaAsset,
  HeroVideoMedia,
  FeaturedReelMedia,
  GalleryMediaCard,
  LightboxModal,
} from './MediaSystem';
import { ImpactResultsSection, MetricItem } from './ImpactResultsSection';

export interface CaseStudyData {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  categoryTagline: string;
  status: {
    label: string;
    variant: 'completed' | 'in-progress' | 'ongoing';
  };
  metadata: {
    role: string;
    services: string;
    tools: string;
    industryOrType: string;
  };
  heroVideoSrc?: string;
  heroVideoPoster?: string;
  mainReelMedia?: {
    src?: string;
    poster?: string;
    type?: 'video' | 'image';
    title?: string;
  };
  primaryAction?: {
    label: string;
    targetId: string;
  };
  secondaryAction?: {
    label: string;
    targetId: string;
  };
  hookText: string;
  overviewDescription?: string;
  challengeText?: string;
  goalText?: string;
  whatIBuilt?: string[];
  whatIDo?: string[];
  whyIBuiltIt?: string;
  whatILearned?: string[];
  creativePhilosophy?: string;
  aiPerspective?: string;
  coreValues?: string[];
  longTermVision?: string;
  challengeTitle?: string;
  roleDetails?: {
    title: string;
    description: string;
  }[];
  gallery: {
    title: string;
    subtitle: string;
    mainAssetLabel: string;
    assets: MediaAsset[];
  };
  photographyGallery?: {
    title: string;
    subtitle: string;
    category: string;
    description: string;
    assets: MediaAsset[];
  };
  galleryCta?: {
    heading: string;
    bodyParagraphs: string[];
    buttonText: string;
    buttonPath: string;
  };
  creativeProcessSteps?: {
    number: string;
    title: string;
    description: string;
  }[];
  biggestChallenge?: string;
  reflection?: string;
  impactResults?: MetricItem[];
  showImpactResults?: boolean;
  sections?: {
    number: string;
    title: string;
  }[];
  nextProject: {
    number: string;
    title: string;
    category: string;
    path: string;
  };
}

const narrativeSectionList = [
  { id: 'hero', number: '01', title: 'Hero' },
  { id: 'project-overview', number: '02', title: 'Project Overview' },
  { id: 'my-role', number: '03', title: 'My Role' },
  { id: 'gallery-section', number: '04', title: 'Selected Work Gallery' },
  { id: 'creative-process', number: '05', title: 'Creative Process' },
  { id: 'biggest-challenge', number: '06', title: 'Biggest Challenge' },
  { id: 'reflection', number: '07', title: 'Reflection' },
  { id: 'next-project', number: '08', title: 'Next Project' },
];

export const CaseStudyLayout: React.FC<{ data: CaseStudyData }> = ({ data }) => {
  const heroRef = useRef<HTMLDivElement>(null);
  const [activeSectionId, setActiveSectionId] = useState<string>('hero');

  // Lightbox Modal state
  const [isLightboxOpen, setIsLightboxOpen] = useState<boolean>(false);
  const [lightboxIndex, setLightboxIndex] = useState<number>(0);

  // Automotive Photography Lightbox state
  const [isPhotoLightboxOpen, setIsPhotoLightboxOpen] = useState<boolean>(false);
  const [photoLightboxIndex, setPhotoLightboxIndex] = useState<number>(0);

  // Scroll-driven hero fade out
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.7], [0, -30]);
  const heroScale = useTransform(scrollYProgress, [0, 0.7], [1, 0.98]);

  // Section observer for reading progress indicator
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

    narrativeSectionList.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollToTarget = (targetId: string) => {
    const elem = document.getElementById(targetId);
    if (elem) {
      elem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const getStatusBadge = () => {
    switch (data.status.variant) {
      case 'completed':
        return 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400';
      case 'in-progress':
        return 'bg-blue-500/10 border-blue-500/20 text-blue-400';
      case 'ongoing':
        return 'bg-amber-500/10 border-amber-500/20 text-amber-400';
      default:
        return 'bg-white/10 border-white/20 text-white';
    }
  };

  const activeSectionIndex = narrativeSectionList.findIndex((s) => s.id === activeSectionId);
  const activeSectionObj = narrativeSectionList[activeSectionIndex >= 0 ? activeSectionIndex : 0];

  // Construct unified lightbox assets: Main Reel (00) + Gallery Assets (01..N)
  const mainReelItem: MediaAsset = {
    number: '00',
    title: data.mainReelMedia?.title || data.title,
    category: data.gallery.mainAssetLabel,
    src: data.mainReelMedia?.src,
    poster: data.mainReelMedia?.poster,
    type: data.mainReelMedia?.type || 'video',
    aspectRatio: 'video',
  };

  const allLightboxItems: MediaAsset[] = [mainReelItem, ...(data.gallery.assets || [])];

  const handleOpenFeaturedReel = () => {
    setLightboxIndex(0);
    setIsLightboxOpen(true);
  };

  const handleOpenGalleryCard = (cardIdx: number) => {
    setLightboxIndex(cardIdx + 1); // offset by 1 because 0 is main reel
    setIsLightboxOpen(true);
  };

  return (
    <div className="w-full bg-white text-[#1D1D1F] relative">
      {/* Subtle Floating Reading Progress Indicator */}
      <div className="fixed bottom-6 right-6 z-40 hidden md:flex items-center gap-3 px-4 py-2 rounded-full bg-white/90 border border-[#E5E5E7] backdrop-blur-md shadow-sm font-mono text-xs text-[#515154] transition-all">
        <span className="w-2 h-2 rounded-full bg-[#1D1D1F] animate-pulse" />
        <span className="text-[#1D1D1F] font-semibold">{activeSectionObj.number} / 08</span>
        <span className="text-[#86868B]">//</span>
        <span className="text-[#1D1D1F] font-medium">{activeSectionObj.title}</span>
      </div>

      {/* 1. HERO SECTION */}
      <section
        id="hero"
        ref={heroRef}
        className="w-full min-h-screen bg-[#0A0A0C] text-white relative flex flex-col justify-between px-6 sm:px-12 md:px-16 lg:px-24 py-16 md:py-20 scroll-mt-16 overflow-hidden selection:bg-white selection:text-black"
      >
        {/* Cinematic Media Background Component */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          <HeroVideoMedia
            src={data.heroVideoSrc}
            poster={data.heroVideoPoster}
            title={data.title}
          />
          {/* Subtle Dark Readability Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0C] via-black/30 to-[#0A0A0C]/60 z-10 pointer-events-none" />
          <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none" />
        </div>

        {/* Hero Content */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY, scale: heroScale }}
          className="relative z-20 w-full max-w-7xl mx-auto min-h-screen flex flex-col justify-between"
        >
          {/* Top Bar */}
          <div className="pt-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-6">
            <div className="flex items-center gap-3 font-mono text-xs text-white/70">
              <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-white">
                <Film className="w-3.5 h-3.5 text-white/90" /> {data.title}
              </span>
              <span className="hidden sm:inline text-white/30">•</span>
              <span className="hidden sm:inline text-white/60">Case Study</span>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs">
              <span className="text-white/50">Status:</span>
              <span className={`px-2.5 py-0.5 rounded border font-medium ${getStatusBadge()}`}>
                {data.status.label}
              </span>
            </div>
          </div>

          {/* Title & Actions */}
          <div className="my-auto py-12 md:py-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl"
            >
              <span className="text-xs font-mono uppercase tracking-[0.18em] text-white/60 block mb-4">
                {data.tag}
              </span>

              <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[76px] font-medium tracking-tight text-white leading-[1.05] mb-6">
                {data.title}
              </h1>

              <p className="text-lg sm:text-xl md:text-2xl font-normal text-white/70 leading-relaxed max-w-2xl tracking-tight mb-10">
                {data.subtitle}
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-4">
                <button
                  onClick={() => scrollToTarget(data.primaryAction?.targetId || 'featured-reel')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-white text-[#0A0A0C] text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-white/90 active:scale-[0.98] transition-all duration-200 cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>{data.primaryAction?.label || 'Watch Featured Reel'}</span>
                </button>

                <button
                  onClick={() => scrollToTarget(data.secondaryAction?.targetId || 'gallery-section')}
                  className="inline-flex items-center gap-2.5 px-6 py-3 bg-white/10 border border-white/20 text-white text-xs font-mono uppercase tracking-wider font-medium rounded-full hover:bg-white/20 hover:border-white/40 active:scale-[0.98] transition-all duration-200 cursor-pointer backdrop-blur-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-white/80" />
                  <span>{data.secondaryAction?.label || 'View Gallery'}</span>
                </button>
              </div>
            </motion.div>
          </div>

          {/* Hero Metadata */}
          <div className="pt-8 border-t border-white/10 pb-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 text-xs">
              <div>
                <span className="text-white/40 font-mono block uppercase tracking-wider mb-1.5 text-[11px]">Role</span>
                <span className="text-white font-medium text-sm leading-snug">{data.metadata.role}</span>
              </div>
              <div>
                <span className="text-white/40 font-mono block uppercase tracking-wider mb-1.5 text-[11px]">Services</span>
                <span className="text-white font-medium text-sm leading-snug">{data.metadata.services}</span>
              </div>
              <div>
                <span className="text-white/40 font-mono block uppercase tracking-wider mb-1.5 text-[11px]">Tools</span>
                <span className="text-white font-medium text-sm leading-snug">{data.metadata.tools}</span>
              </div>
              <div>
                <span className="text-white/40 font-mono block uppercase tracking-wider mb-1.5 text-[11px]">Type / Industry</span>
                <span className="text-white font-medium text-sm leading-snug">{data.metadata.industryOrType}</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. PROJECT OVERVIEW */}
      <section
        id="project-overview"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] bg-[#FAFAFC] scroll-mt-16"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-6">
              02 // Project Overview
            </span>
            <blockquote className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-medium tracking-tight text-[#1D1D1F] leading-[1.3] font-sans mb-8">
              {data.hookText}
            </blockquote>
            {data.overviewDescription && (
              <p className="text-base sm:text-lg text-[#515154] leading-relaxed max-w-3xl font-normal pt-4 border-t border-[#E5E5E7]/70 mb-10">
                {data.overviewDescription}
              </p>
            )}

            {(data.challengeText || data.goalText) && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
                {data.challengeText && (
                  <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                    <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                      Challenge
                    </span>
                    <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                      {data.challengeText}
                    </p>
                  </div>
                )}
                {data.goalText && (
                  <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                    <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                      Goal
                    </span>
                    <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                      {data.goalText}
                    </p>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* 3. MY ROLE & RESPONSIBILITIES */}
      <section
        id="my-role"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-3">
              03 // My Role & Responsibilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F]">
              {data.metadata.role}
            </h2>
          </motion.div>

          {data.roleDetails ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {data.roleDetails.map((item, idx) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-[#FAFAFC] rounded-2xl border border-[#E5E5E7] p-8 flex flex-col justify-between hover:border-[#D2D2D7] transition-all"
                >
                  <div>
                    <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                      Responsibility // 0{idx + 1}
                    </span>
                    <h3 className="text-xl font-medium text-[#1D1D1F] mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#515154] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-6 mt-6 border-t border-[#E5E5E7] flex items-center gap-2 text-xs font-mono text-[#86868B]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#1D1D1F]" /> Active Execution
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
                <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-2">Services</span>
                <p className="text-base font-medium text-[#1D1D1F]">{data.metadata.services}</p>
              </div>
              <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
                <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-2">Tools</span>
                <p className="text-base font-medium text-[#1D1D1F]">{data.metadata.tools}</p>
              </div>
            </div>
          )}

          {(data.whatIBuilt || data.whatIDo || data.whyIBuiltIt) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-[#E5E5E7]">
              {(data.whatIBuilt || data.whatIDo) && (
                <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
                  <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                    {data.whatIDo ? 'What I Do' : 'What I Built'}
                  </span>
                  <ul className="space-y-3">
                    {(data.whatIDo || data.whatIBuilt)?.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-[#515154] leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-[#1D1D1F] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              {data.whyIBuiltIt && (
                <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                      Why I Built It
                    </span>
                    <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                      {data.whyIBuiltIt}
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 4. SELECTED WORK GALLERY */}
      <section
        id="gallery-section"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 pb-6 border-b border-[#E5E5E7]">
            <div>
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-2 flex items-center gap-2">
                <Film className="w-4 h-4 text-[#1D1D1F]" /> 04 // Selected Work Gallery
              </span>
              <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
                {data.gallery.title}
              </h2>
            </div>
            <span className="text-xs font-mono text-[#86868B]">
              {data.gallery.subtitle}
            </span>
          </div>

          {/* Featured Commercial Reel Frame */}
          <FeaturedReelMedia
            src={data.mainReelMedia?.src}
            poster={data.mainReelMedia?.poster}
            type={data.mainReelMedia?.type}
            title={data.title}
            mainAssetLabel={data.gallery.mainAssetLabel}
            onOpenLightbox={handleOpenFeaturedReel}
          />

          {/* Visual Assets Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.gallery.assets.map((asset, idx) => (
              <GalleryMediaCard
                key={asset.number}
                asset={asset}
                index={idx}
                onOpenLightbox={handleOpenGalleryCard}
              />
            ))}
          </div>

          {/* Automotive Photography Section */}
          {data.photographyGallery && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-16 pt-12 border-t border-[#E5E5E7]"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
                <div>
                  <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-2 flex items-center gap-2">
                    <Camera className="w-4 h-4 text-[#1D1D1F]" /> Vehicle Photography
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F]">
                    {data.photographyGallery.title}
                  </h3>
                </div>
                <p className="text-xs text-[#86868B] max-w-md leading-relaxed">
                  {data.photographyGallery.subtitle}
                </p>
              </div>

              <div className="max-w-2xl">
                <button
                  onClick={() => {
                    if (data.photographyGallery && data.photographyGallery.assets.length > 0) {
                      setPhotoLightboxIndex(0);
                      setIsPhotoLightboxOpen(true);
                    }
                  }}
                  className={`w-full text-left rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] p-5 sm:p-6 hover:border-[#1D1D1F] hover:shadow-md transition-all duration-300 group ${data.photographyGallery && data.photographyGallery.assets.length > 0 ? 'cursor-pointer' : 'cursor-default'} focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono text-[#86868B] mb-2">
                      <span>01 // {data.photographyGallery.category}</span>
                      <span className="px-2.5 py-0.5 rounded-full bg-[#1D1D1F] text-white text-[10px] font-mono">
                        {data.photographyGallery.assets.length > 0 ? `${data.photographyGallery.assets.length} Photos` : 'Gallery'}
                      </span>
                    </div>

                    <h4 className="text-xl font-medium text-[#1D1D1F] group-hover:text-black mb-3 flex items-center justify-between">
                      <span>{data.photographyGallery.title}</span>
                      <ArrowUpRight className="w-4 h-4 text-[#86868B] group-hover:text-[#1D1D1F] transition-colors" />
                    </h4>

                    {/* Cover image preview or ready placeholder */}
                    {data.photographyGallery.assets.length > 0 && data.photographyGallery.assets[0].image ? (
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#E5E5E7] mb-3.5 border border-[#E5E5E7]/80 shadow-sm">
                        <img
                          src={data.photographyGallery.assets[0].image}
                          alt="Automotive Photography Cover"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />
                        <div className="absolute bottom-3 right-3 bg-black/75 backdrop-blur-md text-white text-[10px] font-mono px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-sm">
                          <Camera className="w-3.5 h-3.5" />
                          <span>{data.photographyGallery.assets.length} Photos</span>
                        </div>
                      </div>
                    ) : (
                      <div className="relative w-full aspect-video rounded-xl overflow-hidden bg-[#F0F0F2] border border-dashed border-[#D2D2D7] mb-3.5 flex items-center justify-center">
                        <div className="text-center p-4">
                          <Camera className="w-6 h-6 text-[#86868B] mx-auto mb-2" />
                          <span className="text-xs font-mono text-[#86868B]">Ready for Photography Uploads</span>
                        </div>
                      </div>
                    )}

                    <p className="text-xs text-[#515154] leading-relaxed">
                      {data.photographyGallery.description}
                    </p>
                  </div>
                </button>
              </div>
            </motion.div>
          )}

          {/* Editorial Call To Action beneath gallery */}
          {data.galleryCta && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="mt-16 pt-12 border-t border-[#E5E5E7] max-w-3xl"
            >
              <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-3">
                More Work
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F] mb-4">
                {data.galleryCta.heading}
              </h3>
              <div className="space-y-3 text-base sm:text-lg text-[#515154] leading-relaxed mb-8 font-normal">
                {data.galleryCta.bodyParagraphs.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
              <Link
                to={data.galleryCta.buttonPath}
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#1D1D1F] text-white text-xs font-mono uppercase tracking-wider font-semibold rounded-full hover:bg-black active:scale-[0.98] transition-all cursor-pointer shadow-sm group"
              >
                <span>{data.galleryCta.buttonText}</span>
                <ArrowUpRight className="w-4 h-4 text-white/80 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      {/* 5. CREATIVE PROCESS */}
      <section
        id="creative-process"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] bg-[#FAFAFC] scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-12"
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-3">
              05 // Creative Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F]">
              Methodology & Execution
            </h2>
          </motion.div>

          {data.creativeProcessSteps ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {data.creativeProcessSteps.map((step, idx) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white rounded-2xl border border-[#E5E5E7] p-8 flex flex-col justify-between"
                >
                  <div>
                    <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                      Phase {step.number}
                    </span>
                    <h3 className="text-xl font-medium text-[#1D1D1F] mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm text-[#515154] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {data.creativePhilosophy && (
                <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                  <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                    My Creative Philosophy
                  </span>
                  <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                    {data.creativePhilosophy}
                  </p>
                </div>
              )}
              {data.aiPerspective && (
                <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                  <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                    My Perspective on AI
                  </span>
                  <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                    {data.aiPerspective}
                  </p>
                </div>
              )}
              {data.coreValues && (
                <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                  <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                    Core Values
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {data.coreValues.map((val, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-2 rounded-full bg-[#FAFAFC] border border-[#E5E5E7] text-xs font-mono text-[#1D1D1F] font-medium"
                      >
                        {val}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {data.longTermVision && (
                <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                  <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-3">
                    Long-Term Vision
                  </span>
                  <p className="text-sm sm:text-base text-[#515154] leading-relaxed">
                    {data.longTermVision}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* 6. BIGGEST CHALLENGE */}
      <section
        id="biggest-challenge"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] scroll-mt-16"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4">
              06 // Biggest Challenge
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F] mb-6">
              {data.challengeTitle || 'Overcoming Ambiguity in Execution'}
            </h2>
            <div className="p-8 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7]">
              <p className="text-base sm:text-lg text-[#515154] leading-relaxed font-normal">
                {data.biggestChallenge || 'Structuring commercial output to communicate authentic brand value without relying on aggressive marketing tactics.'}
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* IMPACT & RESULTS (IF AVAILABLE OR JMA AUTOS) */}
      {(data.showImpactResults || data.impactResults || data.id === 'jma-autos') && (
        <ImpactResultsSection metrics={data.impactResults} />
      )}

      {/* 7. REFLECTION */}
      <section
        id="reflection"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 border-b border-[#E5E5E7] bg-[#FAFAFC] scroll-mt-16"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-4">
              07 // Reflection & Key Takeaways
            </span>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-[#1D1D1F] mb-6">
              Impact & Insights
            </h2>
            <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7] mb-8">
              <p className="text-base sm:text-lg text-[#515154] leading-relaxed font-normal">
                {data.reflection || 'Consistent brand direction and cinematic storytelling establish direct credibility, creating long-term brand authority.'}
              </p>
            </div>

            {data.whatILearned && (
              <div className="p-8 rounded-2xl bg-white border border-[#E5E5E7]">
                <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-4">
                  What I Learned
                </span>
                <div className="flex flex-wrap gap-3">
                  {data.whatILearned.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-4 py-2 rounded-full bg-[#FAFAFC] border border-[#E5E5E7] text-xs font-mono text-[#1D1D1F] font-medium flex items-center gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1D1D1F]" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* 8. NEXT PROJECT */}
      <section
        id="next-project"
        className="w-full py-24 md:py-32 px-6 sm:px-12 md:px-16 lg:px-24 bg-white scroll-mt-16"
      >
        <div className="max-w-7xl mx-auto">
          <span className="text-xs font-mono uppercase tracking-[0.2em] text-[#86868B] block mb-6">
            08 // Next Project
          </span>

          <Link
            to={data.nextProject.path}
            className="group flex flex-col md:flex-row md:items-center justify-between p-8 sm:p-12 rounded-2xl bg-[#FAFAFC] border border-[#E5E5E7] hover:border-[#D2D2D7] hover:shadow-md transition-all duration-300 cursor-pointer gap-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F]"
          >
            <div>
              <span className="text-xs font-mono text-[#86868B] uppercase tracking-wider block mb-2">
                Project {data.nextProject.number}
              </span>
              <h3 className="text-3xl sm:text-4xl font-medium tracking-tight text-[#1D1D1F] group-hover:text-black transition-colors mb-2">
                {data.nextProject.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-[#86868B]">
                {data.nextProject.category}
              </p>
            </div>

            <div className="inline-flex items-center gap-3 text-xs font-mono uppercase tracking-widest font-semibold text-[#1D1D1F] group-hover:translate-x-1 transition-transform">
              <span>View Case Study</span>
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </Link>
        </div>
      </section>

      {/* Reusable Lightbox Modal */}
      <LightboxModal
        isOpen={isLightboxOpen}
        onClose={() => setIsLightboxOpen(false)}
        items={allLightboxItems}
        currentIndex={lightboxIndex}
        onSelectIndex={(newIdx) => setLightboxIndex(newIdx)}
        title={data.title}
      />

      {/* Automotive Photography Lightbox Modal */}
      {data.photographyGallery && data.photographyGallery.assets.length > 0 && (
        <LightboxModal
          isOpen={isPhotoLightboxOpen}
          onClose={() => setIsPhotoLightboxOpen(false)}
          items={data.photographyGallery.assets}
          currentIndex={photoLightboxIndex}
          onSelectIndex={(newIdx) => setPhotoLightboxIndex(newIdx)}
          title={data.photographyGallery.title}
        />
      )}
    </div>
  );
};
