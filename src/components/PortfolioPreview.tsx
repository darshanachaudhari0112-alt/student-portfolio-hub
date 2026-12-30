import { Award, ExternalLink, FileText, Github, Linkedin } from 'lucide-react';
import type { StudentProfile } from '../types';
import { safeExternalUrl } from '../utils/safeUrl';
import { ProjectVisual } from './ProjectVisual';

interface PortfolioPreviewProps {
  profile: StudentProfile;
  isPremium: boolean;
}

export function PortfolioPreview({ profile, isPremium }: PortfolioPreviewProps) {
  const isMidnight = profile.template === 'midnight';
  const isMinimal = profile.template === 'minimal';
  const githubHref = safeExternalUrl(profile.githubUrl);
  const linkedinHref = safeExternalUrl(profile.linkedinUrl);

  const shellClass = isMidnight
    ? 'bg-[#0B172A] text-white border-slate-700'
    : 'bg-white text-[#0B172A] border-slate-200';
  const mutedText = isMidnight ? 'text-slate-300' : 'text-slate-600';
  const faintText = isMidnight ? 'text-slate-400' : 'text-slate-500';
  const divider = isMidnight ? 'border-slate-800' : 'border-slate-200';
  const cardSurface = isMidnight ? 'bg-[#112340] border-slate-700' : 'bg-[#F8FAFC] border-slate-200/80';

  return (
    <div className={`rounded-2xl border overflow-hidden ${shellClass}`}>
      {/* Simulated Browser URL Bar */}
      <div
        className={`px-4 py-2.5 border-b flex items-center justify-between text-xs font-mono ${
          isMidnight
            ? 'bg-[#07101F] border-slate-800 text-slate-400'
            : 'bg-slate-50 border-slate-200 text-slate-500'
        }`}
      >
        <span className="truncate">
          {isPremium
            ? `studentsportfoliohub.in/u/${profile.slug}`
            : `studentsportfoliohub.in/preview/${profile.id}`}
        </span>
        <span className="shrink-0 pl-3 font-sans text-[11px] font-medium">
          {profile.template === 'midnight'
            ? 'Midnight Template'
            : profile.template === 'minimal'
              ? 'Minimal Template'
              : 'Executive Template'}
        </span>
      </div>

      {/* Header Profile Block */}
      <div className={`p-6 sm:p-8 border-b ${divider}`}>
        <div
          className={`flex flex-col ${
            isMinimal ? 'items-start' : 'sm:flex-row sm:items-center'
          } gap-5`}
        >
          <div className="w-20 h-20 rounded-2xl overflow-hidden bg-slate-200 shrink-0 border border-slate-300/60">
            {profile.photoUrl ? (
              <img
                src={profile.photoUrl}
                alt={profile.fullName}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center font-display text-xl font-bold bg-[#0B172A] text-white">
                {profile.fullName
                  .split(' ')
                  .map((p) => p[0])
                  .slice(0, 2)
                  .join('')
                  .toUpperCase()}
              </div>
            )}
          </div>

          <div className="space-y-1.5 min-w-0 flex-1">
            <h2 className="font-display text-2xl font-bold tracking-tight truncate">
              {profile.fullName || 'Your Name'}
            </h2>
            <p className={`text-sm ${mutedText}`}>
              {profile.course} · {profile.academicYear}
            </p>
            <p className={`text-xs ${faintText}`}>
              {profile.collegeName}
              {profile.location ? ` · ${profile.location}` : ''}
            </p>
          </div>
        </div>

        <p className={`mt-5 text-sm leading-relaxed ${mutedText}`}>
          {profile.about || 'Write a concise summary about your engineering focus and career goals.'}
        </p>

        <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-medium">
          {githubHref && (
            <a
              href={githubHref}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 hover:underline ${
                isMidnight ? 'text-blue-300' : 'text-[#0B172A]'
              }`}
            >
              <Github className="w-3.5 h-3.5" />
              GitHub
            </a>
          )}
          {linkedinHref && (
            <a
              href={linkedinHref}
              target="_blank"
              rel="noreferrer"
              className={`inline-flex items-center gap-1.5 hover:underline ${
                isMidnight ? 'text-blue-300' : 'text-[#0B172A]'
              }`}
            >
              <Linkedin className="w-3.5 h-3.5" />
              LinkedIn
            </a>
          )}
          {profile.resumeFileName && (
            <span className={`inline-flex items-center gap-1.5 ${mutedText}`}>
              <FileText className="w-3.5 h-3.5" />
              {profile.resumeDataUrl ? (
                <a
                  href={profile.resumeDataUrl}
                  download={profile.resumeFileName}
                  className="underline underline-offset-4"
                >
                  {profile.resumeFileName}
                </a>
              ) : (
                <span>{profile.resumeFileName}</span>
              )}
            </span>
          )}
        </div>
      </div>

      {/* Technical Skills */}
      <div className={`px-6 sm:px-8 py-6 border-b ${divider} space-y-2`}>
        <h3 className={`text-xs font-semibold ${faintText}`}>Technical Skills</h3>
        <p className={`text-sm leading-relaxed font-medium ${isMidnight ? 'text-slate-100' : 'text-[#0B172A]'}`}>
          {profile.skills.length > 0 ? profile.skills.join(' · ') : 'No skills listed yet.'}
        </p>
      </div>

      {/* Projects */}
      <div className={`px-6 sm:px-8 py-6 border-b ${divider} space-y-4`}>
        <h3 className={`text-xs font-semibold ${faintText}`}>
          Selected Projects ({profile.projects.length})
        </h3>
        {profile.projects.length === 0 ? (
          <p className={`text-sm ${faintText}`}>Add projects from the editor to preview them here.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {profile.projects.map((proj) => {
              const demoHref = safeExternalUrl(proj.liveDemoUrl);
              return (
                <div key={proj.id} className={`rounded-xl border overflow-hidden ${cardSurface}`}>
                  <div className="aspect-[16/10] bg-slate-200 overflow-hidden">
                    <ProjectVisual
                      imageUrl={proj.imageUrl}
                      title={proj.title}
                      category={proj.category}
                      visualVariant={proj.visualVariant}
                    />
                  </div>
                  <div className="p-4 space-y-1.5">
                    <p className={`text-[11px] font-medium ${isMidnight ? 'text-blue-300' : 'text-[#2563EB]'}`}>
                      {proj.category}
                    </p>
                    <h4 className="font-display text-sm font-semibold leading-snug">
                      {proj.title}
                    </h4>
                    <p className={`text-xs line-clamp-2 ${mutedText}`}>{proj.description}</p>
                    <div className="pt-2 flex items-center justify-between text-[11px]">
                      <span className={`truncate pr-2 ${faintText}`}>
                        {proj.technologies.slice(0, 3).join(' · ')}
                      </span>
                      {demoHref && (
                        <a
                          href={demoHref}
                          target="_blank"
                          rel="noreferrer"
                          className={`inline-flex items-center gap-1 shrink-0 font-medium ${
                            isMidnight ? 'text-blue-300' : 'text-[#0B172A]'
                          }`}
                        >
                          Demo
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Certificates & Achievements */}
      <div className="px-6 sm:px-8 py-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h3 className={`text-xs font-semibold ${faintText}`}>
            Certificates ({profile.certificates.length})
          </h3>
          {profile.certificates.length === 0 ? (
            <p className={`text-xs ${faintText}`}>No certificates added yet.</p>
          ) : (
            <ul className="space-y-2.5">
              {profile.certificates.map((cert) => (
                <li key={cert.id} className="text-xs space-y-0.5">
                  <p className="font-semibold flex items-start gap-1.5">
                    <Award className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${isMidnight ? 'text-blue-300' : 'text-[#2563EB]'}`} />
                    <span>{cert.title}</span>
                  </p>
                  <p className={`pl-5 ${faintText}`}>
                    {cert.issuer} · {cert.date}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-3">
          <h3 className={`text-xs font-semibold ${faintText}`}>
            Achievements ({profile.achievements.length})
          </h3>
          {profile.achievements.length === 0 ? (
            <p className={`text-xs ${faintText}`}>No achievements added yet.</p>
          ) : (
            <ul className="space-y-2.5">
              {profile.achievements.map((ach) => (
                <li key={ach.id} className="text-xs space-y-0.5">
                  <p className="font-semibold">{ach.title}</p>
                  <p className={faintText}>
                    {ach.organization} · {ach.year}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
