import { ArrowRight, Check, ExternalLink } from 'lucide-react';
import {
  HERO_IMAGE,
  PLATFORM_DEMO_STATS,
  PREMIUM_BENEFITS,
  TARGET_AUDIENCES,
} from '../data/sampleData';
import type { AppRoute, StudentProject } from '../types';
import { ProjectVisual } from './ProjectVisual';

interface HomePageProps {
  featuredProjects: StudentProject[];
  onNavigate: (route: AppRoute) => void;
  onStartCheckout: () => void;
  onSelectProject: (project: StudentProject) => void;
}

export function HomePage({
  featuredProjects,
  onNavigate,
  onStartCheckout,
  onSelectProject,
}: HomePageProps) {
  return (
    <div className="bg-white">
      {/* Split-Screen Hero */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 pb-16 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-sm font-medium text-[#2563EB]">
              Show Your Skills. Share Your Work. Build Your Future.
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight text-[#0B172A] leading-[1.08]">
              Build Your Digital Identity with Students Portfolio Hub
            </h1>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
              Create your professional portfolio, showcase your projects, highlight your
              skills and get noticed by recruiters.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('builder')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
              >
                Create My Portfolio
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('projects')}
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-[#0B172A] bg-white border border-slate-300 rounded-lg hover:bg-slate-50 transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                Explore Student Portfolios
              </button>
            </div>

            <div className="pt-1">
              <button
                type="button"
                onClick={onStartCheckout}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:text-[#1D4ED8] transition-colors underline underline-offset-4 decoration-[#2563EB]/40 hover:decoration-[#1D4ED8]"
              >
                Join Premium – ₹99/month
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[300px] lg:min-h-[430px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/70">
              <img
                src={HERO_IMAGE}
                alt="College computer science student building her digital portfolio on a laptop"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B172A]/70 via-[#0B172A]/15 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <p className="text-sm font-medium text-slate-200">Recruiter-ready structure</p>
                <p className="font-display text-xl font-semibold mt-1">
                  Projects, verified certificates, and resume in one shareable link.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column Demo Statistics row below split */}
        <div className="mt-14 pt-8 border-t border-slate-200">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {PLATFORM_DEMO_STATS.map((stat) => (
              <div key={stat.label} className="space-y-1">
                <p className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B172A] tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-medium text-slate-700">{stat.label}</p>
                <p className="text-xs text-slate-500">{stat.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Built for Every Computing Student */}
      <section className="bg-[#F8FAFC] border-y border-slate-200/80 py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="max-w-2xl space-y-3 mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              Designed for ambitious college graduates and freshers
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              Move beyond plain PDF resumes. Present live demos, GitHub repositories,
              academic coursework, and technical milestones clearly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8">
            {TARGET_AUDIENCES.map((audience, idx) => (
              <div
                key={audience}
                className="pt-5 border-t border-slate-300/80 flex flex-col gap-2"
              >
                <span className="font-mono text-xs text-slate-500 tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="font-display text-lg font-semibold text-[#0B172A]">
                  {audience}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Structured templates tailored for academic projects, semester capstones,
                  internships, and campus placement drives.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Student Projects Preview */}
      <section className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0B172A]">
              Featured student work
            </h2>
            <p className="text-base text-slate-600">
              Browse real-world capstone systems, web platforms, AI tools, and security
              utilities built by students across India.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('projects')}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B172A] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
          >
            View all projects
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredProjects.slice(0, 3).map((project) => (
            <article
              key={project.id}
              className="group flex flex-col bg-white border border-slate-200 rounded-xl overflow-hidden hover:border-slate-300 transition-colors"
            >
              <button
                type="button"
                onClick={() => onSelectProject(project)}
                className="aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2563EB]"
              >
                <ProjectVisual
                  imageUrl={project.imageUrl}
                  title={project.title}
                  category={project.category}
                  visualVariant={project.visualVariant}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </button>
              <div className="p-6 flex flex-col flex-1 gap-3">
                <div className="text-xs text-slate-500 flex flex-wrap items-center gap-1.5">
                  <span className="font-medium text-[#2563EB]">{project.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.studentName}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#0B172A] leading-snug">
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="text-left hover:text-[#2563EB] transition-colors"
                  >
                    {project.title}
                  </button>
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-2 flex-1">
                  {project.description}
                </p>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span className="truncate pr-3">
                    {project.technologies.slice(0, 3).join(' · ')}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    className="inline-flex items-center gap-1 font-semibold text-[#0B172A] hover:text-[#2563EB] whitespace-nowrap shrink-0"
                  >
                    Details
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Dark Navy Premium Highlight Band */}
      <section className="bg-[#0B172A] text-white py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <p className="text-sm font-medium text-blue-300">Student Portfolio Premium</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Stand out in campus placements for just ₹99 per month
              </h2>
              <p className="text-base text-slate-300 leading-relaxed max-w-xl">
                Publish unlimited projects, showcase verified certificates, claim a clean
                personal portfolio URL, and unlock curated internship resources with zero
                hidden auto-debits.
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 pt-2 text-sm text-slate-200">
                {PREMIUM_BENEFITS.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-[#112340] border border-slate-700/80 rounded-2xl p-8 space-y-6">
                <div className="space-y-1">
                  <p className="text-sm font-medium text-slate-300">
                    Student Portfolio Premium
                  </p>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-5xl font-bold text-white tabular-nums">
                      ₹99
                    </span>
                    <span className="text-base text-slate-300">/ month</span>
                  </div>
                  <p className="text-xs text-slate-400 pt-1">
                    Manual renewal by default. No surprise automatic charges.
                  </p>
                </div>

                <div className="space-y-3">
                  <button
                    type="button"
                    onClick={onStartCheckout}
                    className="w-full py-3 px-5 text-sm font-semibold text-[#0B172A] bg-white rounded-lg hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    Subscribe Now
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('pricing')}
                    className="w-full py-3 px-5 text-sm font-medium text-slate-200 border border-slate-600 rounded-lg hover:bg-[#19325B] transition-colors"
                  >
                    Compare Free vs Premium
                  </button>
                </div>

                <p className="text-xs text-slate-400 text-center">
                  Supports UPI · Google Pay · PhonePe · Cards · Net Banking
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
