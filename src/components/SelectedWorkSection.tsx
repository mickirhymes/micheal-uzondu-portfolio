import React from 'react';
import { ArrowUpRight, FolderGit2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  badge: string;
  route: string;
}

const projects: Project[] = [
  {
    id: 'jma-autos',
    number: '01',
    title: 'JMA Autos',
    category: 'Creative Direction • Video Production • Brand Design',
    description: 'Helped shape the digital presence of an automobile import company by creating compelling visual content, producing commercial videos, designing brand assets and developing social media content that communicated professionalism, trust and quality.',
    badge: 'Creative Studio',
    route: '/work/jma-autos',
  },
  {
    id: 'ux-master-learning-map',
    number: '02',
    title: 'UX Master Learning Map',
    category: 'UX Design • UI Design • Frontend Development',
    description: 'A self-initiated project exploring how UX education can be presented through a structured, interactive learning experience while improving my skills in information architecture, interface design and frontend development.',
    badge: 'Case Study',
    route: '/work/ux-master',
  },
  {
    id: 'personal-brand',
    number: '03',
    title: 'Personal Brand',
    category: 'Creative Direction • Storytelling • Content Creation',
    description: 'Building a personal brand through filmmaking, design, storytelling and educational content while documenting my journey as a multidisciplinary creative.',
    badge: 'Personal Project',
    route: '/work/personal-brand',
  },
];

export const SelectedWorkSection: React.FC = () => {
  return (
    <section id="work" className="w-full bg-[#FAFAFC] border-t border-[#E5E5E7] text-[#1D1D1F] py-20 md:py-28 px-6 sm:px-12 md:px-16 lg:px-24">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12 md:mb-16 border-b border-[#E5E5E7] pb-8">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#86868B] block mb-3 flex items-center gap-2">
              <FolderGit2 className="w-4 h-4 text-[#1D1D1F]" /> Portfolio Showcase
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-medium tracking-tight text-[#1D1D1F]">
              Featured Work
            </h2>
          </div>
          <p className="text-xs font-mono text-[#86868B] max-w-xs">
            A curated overview of projects spanning design, technology, and storytelling.
          </p>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to={project.route}
              className="block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D1D1F] focus-visible:ring-offset-4 rounded-2xl"
            >
              <motion.article
                id={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="bg-white rounded-2xl border border-[#E5E5E7] p-8 flex flex-col justify-between hover:border-[#D2D2D7] hover:shadow-md transition-all group relative h-full cursor-pointer"
              >
                <div>
                  {/* Top Badge & Number */}
                  <div className="flex items-center justify-between gap-4 mb-6">
                    <span className="text-xs font-mono uppercase tracking-widest text-[#86868B]">
                      Project // {project.number}
                    </span>
                    <span className="px-3 py-1 bg-[#F5F5F7] border border-[#E5E5E7] text-[#1D1D1F] text-xs font-mono font-medium rounded-md">
                      {project.badge}
                    </span>
                  </div>

                  {/* Project Title */}
                  <h3 className="text-2xl font-medium tracking-tight text-[#1D1D1F] mb-3 group-hover:text-black transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <ArrowUpRight className="w-5 h-5 text-[#86868B] group-hover:text-[#1D1D1F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </h3>

                  {/* Category Tagline */}
                  <p className="text-xs font-mono text-[#86868B] uppercase tracking-wider mb-5">
                    {project.category}
                  </p>

                  {/* Short Description */}
                  <p className="text-sm text-[#515154] leading-relaxed font-normal">
                    {project.description}
                  </p>
                </div>

                {/* Bottom Card Footer */}
                <div className="pt-8 mt-8 border-t border-[#F0F0F2] flex items-center justify-between text-xs font-mono text-[#86868B]">
                  <span>Case Study</span>
                  <span className="text-[#1D1D1F] group-hover:underline font-semibold flex items-center gap-1">
                    Read Story →
                  </span>
                </div>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
