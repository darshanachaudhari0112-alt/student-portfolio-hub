import { useState, type ChangeEvent } from 'react';
import { Check, Plus, Trash2, Upload } from 'lucide-react';
import { PROJECT_CATEGORIES } from '../data/sampleData';
import type {
  PortfolioTemplate,
  ProjectCategory,
  StudentAchievement,
  StudentCertificate,
  StudentProfile,
  StudentProject,
} from '../types';
import { slugifyName } from '../utils/safeUrl';
import { PortfolioPreview } from './PortfolioPreview';

interface PortfolioBuilderProps {
  profile: StudentProfile;
  isPremium: boolean;
  onUpdateProfile: (next: StudentProfile) => void;
  onAddCommunityProject: (project: StudentProject) => void;
  onUpgradeClick: () => void;
}

type BuilderTab = 'profile' | 'projects' | 'credentials' | 'template';

export function PortfolioBuilder({
  profile,
  isPremium,
  onUpdateProfile,
  onAddCommunityProject,
  onUpgradeClick,
}: PortfolioBuilderProps) {
  const [activeTab, setActiveTab] = useState<BuilderTab>('profile');
  const [savedNotice, setSavedNotice] = useState('');
  const [skillInput, setSkillInput] = useState('');

  const [newProject, setNewProject] = useState<{
    title: string;
    category: ProjectCategory;
    description: string;
    technologies: string;
    githubUrl: string;
    liveDemoUrl: string;
    imageUrl: string;
  }>({
    title: '',
    category: 'Web Development',
    description: '',
    technologies: '',
    githubUrl: '',
    liveDemoUrl: '',
    imageUrl: '',
  });

  const [newCert, setNewCert] = useState({
    title: '',
    issuer: '',
    date: '',
    credentialId: '',
    fileName: '',
  });

  const [newAch, setNewAch] = useState({
    title: '',
    organization: '',
    year: '2026',
    detail: '',
  });

  const notifySaved = (message: string) => {
    setSavedNotice(message);
    window.setTimeout(() => setSavedNotice(''), 2800);
  };

  const handleField = <K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) => {
    const updated: StudentProfile = { ...profile, [key]: value };
    if (key === 'fullName' && typeof value === 'string') {
      updated.slug = slugifyName(value);
    }
    onUpdateProfile(updated);
  };

  const handlePhotoUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        handleField('photoUrl', reader.result);
        notifySaved('Profile photo updated.');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResumeUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      onUpdateProfile({
        ...profile,
        resumeFileName: file.name,
        resumeDataUrl: typeof reader.result === 'string' && file.size < 1_500_000 ? reader.result : undefined,
      });
      notifySaved('Resume attached to portfolio.');
    };
    reader.readAsDataURL(file);
  };

  const handleProjectImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setNewProject((prev) => ({ ...prev, imageUrl: reader.result as string }));
      }
    };
    reader.readAsDataURL(file);
  };

  const addSkill = () => {
    const cleaned = skillInput.trim();
    if (!cleaned || profile.skills.includes(cleaned)) return;
    handleField('skills', [...profile.skills, cleaned]);
    setSkillInput('');
  };

  const removeSkill = (skill: string) => {
    handleField('skills', profile.skills.filter((s) => s !== skill));
  };

  const addProject = () => {
    if (!newProject.title.trim() || !newProject.description.trim()) return;
    const project: StudentProject = {
      id: `proj_${Date.now()}`,
      title: newProject.title.trim(),
      description: newProject.description.trim(),
      category: newProject.category,
      technologies: newProject.technologies
        .split(',')
        .map((t) => t.trim())
        .filter(Boolean),
      studentName: profile.fullName || 'Student',
      studentCollege: profile.collegeName || 'College',
      studentCourse: profile.course || 'Computer Science',
      imageUrl: newProject.imageUrl || undefined,
      visualVariant:
        newProject.category === 'Python'
          ? 'python'
          : newProject.category === 'Machine Learning'
            ? 'ml'
            : 'data',
      githubUrl: newProject.githubUrl.trim(),
      liveDemoUrl: newProject.liveDemoUrl.trim(),
      createdAt: new Date().toISOString().split('T')[0],
    };

    onUpdateProfile({
      ...profile,
      projects: [project, ...profile.projects],
    });
    onAddCommunityProject(project);
    setNewProject({
      title: '',
      category: 'Web Development',
      description: '',
      technologies: '',
      githubUrl: '',
      liveDemoUrl: '',
      imageUrl: '',
    });
    notifySaved('Project added to portfolio and showcase.');
  };

  const removeProject = (id: string) => {
    handleField('projects', profile.projects.filter((p) => p.id !== id));
    notifySaved('Project removed.');
  };

  const addCertificate = () => {
    if (!newCert.title.trim() || !newCert.issuer.trim()) return;
    const cert: StudentCertificate = {
      id: `cert_${Date.now()}`,
      title: newCert.title.trim(),
      issuer: newCert.issuer.trim(),
      date: newCert.date.trim() || '2026',
      credentialId: newCert.credentialId.trim() || 'N/A',
      fileName: newCert.fileName.trim() || undefined,
    };
    handleField('certificates', [cert, ...profile.certificates]);
    setNewCert({ title: '', issuer: '', date: '', credentialId: '', fileName: '' });
    notifySaved('Certificate added.');
  };

  const removeCertificate = (id: string) => {
    handleField('certificates', profile.certificates.filter((c) => c.id !== id));
  };

  const addAchievement = () => {
    if (!newAch.title.trim() || !newAch.organization.trim()) return;
    const ach: StudentAchievement = {
      id: `ach_${Date.now()}`,
      title: newAch.title.trim(),
      organization: newAch.organization.trim(),
      year: newAch.year.trim() || '2026',
      detail: newAch.detail.trim(),
    };
    handleField('achievements', [ach, ...profile.achievements]);
    setNewAch({ title: '', organization: '', year: '2026', detail: '' });
    notifySaved('Achievement added.');
  };

  const removeAchievement = (id: string) => {
    handleField('achievements', profile.achievements.filter((a) => a.id !== id));
  };

  const templates: { id: PortfolioTemplate; name: string; note: string; premiumOnly: boolean }[] = [
    { id: 'executive', name: 'Executive White & Navy', note: 'Clean split layout for placements', premiumOnly: false },
    { id: 'minimal', name: 'Minimal Monograph', note: 'Stacked editorial layout for freshers', premiumOnly: true },
    { id: 'midnight', name: 'Midnight Navy', note: 'High-contrast dark navy showcase', premiumOnly: true },
  ];

  const inputClass =
    'w-full px-3.5 py-2 text-sm text-[#0B172A] bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20';
  const labelClass = 'block text-xs font-semibold text-slate-700 mb-1.5';

  return (
    <div className="bg-[#F8FAFC] min-h-[80vh]">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-10 lg:py-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
          <div className="space-y-1.5">
            <h1 className="font-display text-3xl font-bold tracking-tight text-[#0B172A]">
              Portfolio Builder
            </h1>
            <p className="text-sm text-slate-600">
              Edit your details on the left and watch your live recruiter portfolio update instantly.
            </p>
          </div>
          <div className="flex items-center gap-3">
            {savedNotice && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                <Check className="w-3.5 h-3.5" />
                {savedNotice}
              </span>
            )}
            <button
              type="button"
              onClick={() => notifySaved('Portfolio changes saved locally.')}
              className="px-5 py-2.5 text-sm font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] transition-colors whitespace-nowrap"
            >
              Save Portfolio
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          {/* Left Editor Panel */}
          <div className="xl:col-span-5 bg-white border border-slate-200 rounded-2xl overflow-hidden">
            <div className="flex border-b border-slate-200 overflow-x-auto" role="tablist">
              {(
                [
                  { id: 'profile', label: 'Profile' },
                  { id: 'projects', label: 'Projects' },
                  { id: 'credentials', label: 'Credentials' },
                  { id: 'template', label: 'Template' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-4 py-3 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-[#2563EB] text-[#0B172A]'
                      : 'border-transparent text-slate-500 hover:text-[#0B172A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-6 space-y-5">
              {activeTab === 'profile' && (
                <>
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0">
                      {profile.photoUrl && (
                        <img
                          src={profile.photoUrl}
                          alt={profile.fullName}
                          className="w-full h-full object-cover"
                        />
                      )}
                    </div>
                    <div className="space-y-1.5">
                      <label className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-[#0B172A] bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        Upload Profile Photo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="sr-only"
                        />
                      </label>
                      <p className="text-[11px] text-slate-500">JPG or PNG square headshot recommended.</p>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pb-name" className={labelClass}>Full Name</label>
                    <input
                      id="pb-name"
                      type="text"
                      value={profile.fullName}
                      onChange={(e) => handleField('fullName', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="pb-college" className={labelClass}>College Name</label>
                      <input
                        id="pb-college"
                        type="text"
                        value={profile.collegeName}
                        onChange={(e) => handleField('collegeName', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="pb-location" className={labelClass}>Location</label>
                      <input
                        id="pb-location"
                        type="text"
                        value={profile.location}
                        onChange={(e) => handleField('location', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="pb-course" className={labelClass}>Course</label>
                      <input
                        id="pb-course"
                        type="text"
                        value={profile.course}
                        onChange={(e) => handleField('course', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="pb-year" className={labelClass}>Academic Year</label>
                      <input
                        id="pb-year"
                        type="text"
                        value={profile.academicYear}
                        onChange={(e) => handleField('academicYear', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="pb-about" className={labelClass}>About Me</label>
                    <textarea
                      id="pb-about"
                      rows={3}
                      value={profile.about}
                      onChange={(e) => handleField('about', e.target.value)}
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="pb-skill" className={labelClass}>Technical Skills</label>
                    <div className="flex gap-2">
                      <input
                        id="pb-skill"
                        type="text"
                        value={skillInput}
                        onChange={(e) => setSkillInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            addSkill();
                          }
                        }}
                        placeholder="e.g. React, SQL, Docker"
                        className={inputClass}
                      />
                      <button
                        type="button"
                        onClick={addSkill}
                        className="px-3.5 py-2 text-xs font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] shrink-0"
                      >
                        Add
                      </button>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5 text-xs text-slate-700">
                      {profile.skills.map((skill) => (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => removeSkill(skill)}
                          className="inline-flex items-center gap-1 hover:text-red-600 transition-colors"
                          title={`Remove ${skill}`}
                        >
                          <span>{skill}</span>
                          <span aria-hidden="true" className="text-slate-400">×</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="pb-github" className={labelClass}>GitHub Profile</label>
                      <input
                        id="pb-github"
                        type="url"
                        value={profile.githubUrl}
                        onChange={(e) => handleField('githubUrl', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="pb-linkedin" className={labelClass}>LinkedIn Profile</label>
                      <input
                        id="pb-linkedin"
                        type="url"
                        value={profile.linkedinUrl}
                        onChange={(e) => handleField('linkedinUrl', e.target.value)}
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100">
                    <label className={labelClass}>Resume Upload</label>
                    <label className="flex items-center justify-between gap-3 px-4 py-3 border border-dashed border-slate-300 rounded-lg bg-slate-50 hover:bg-slate-100 cursor-pointer text-xs">
                      <span className="text-slate-700 truncate">
                        {profile.resumeFileName || 'Choose PDF or DOCX resume'}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-[#2563EB] shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        Upload
                      </span>
                      <input
                        type="file"
                        accept=".pdf,.doc,.docx"
                        onChange={handleResumeUpload}
                        className="sr-only"
                      />
                    </label>
                  </div>
                </>
              )}

              {activeTab === 'projects' && (
                <div className="space-y-6">
                  <div className="space-y-3 pb-5 border-b border-slate-200">
                    <h2 className="font-display text-sm font-semibold text-[#0B172A]">
                      Add New Project
                    </h2>
                    <input
                      type="text"
                      placeholder="Project name"
                      value={newProject.title}
                      onChange={(e) => setNewProject((p) => ({ ...p, title: e.target.value }))}
                      className={inputClass}
                    />
                    <select
                      value={newProject.category}
                      onChange={(e) =>
                        setNewProject((p) => ({
                          ...p,
                          category: e.target.value as ProjectCategory,
                        }))
                      }
                      className={inputClass}
                    >
                      {PROJECT_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                    <textarea
                      rows={2}
                      placeholder="Concise description of what you built and the outcome"
                      value={newProject.description}
                      onChange={(e) => setNewProject((p) => ({ ...p, description: e.target.value }))}
                      className={inputClass}
                    />
                    <input
                      type="text"
                      placeholder="Technologies (comma-separated, e.g. React, Python, SQL)"
                      value={newProject.technologies}
                      onChange={(e) => setNewProject((p) => ({ ...p, technologies: e.target.value }))}
                      className={inputClass}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        type="url"
                        placeholder="GitHub URL"
                        value={newProject.githubUrl}
                        onChange={(e) => setNewProject((p) => ({ ...p, githubUrl: e.target.value }))}
                        className={inputClass}
                      />
                      <input
                        type="url"
                        placeholder="Live Demo URL"
                        value={newProject.liveDemoUrl}
                        onChange={(e) => setNewProject((p) => ({ ...p, liveDemoUrl: e.target.value }))}
                        className={inputClass}
                      />
                    </div>
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-[#2563EB] cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      {newProject.imageUrl ? 'Screenshot attached (click to replace)' : 'Attach project screenshot (optional)'}
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleProjectImageUpload}
                        className="sr-only"
                      />
                    </label>
                    <button
                      type="button"
                      onClick={addProject}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B] transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                      Add Project
                    </button>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-xs font-semibold text-slate-500">
                      Your Projects ({profile.projects.length})
                    </h3>
                    {profile.projects.map((proj) => (
                      <div
                        key={proj.id}
                        className="flex items-start justify-between gap-3 py-3 border-b border-slate-100 last:border-b-0"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0B172A] truncate">{proj.title}</p>
                          <p className="text-xs text-slate-500">{proj.category}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeProject(proj.id)}
                          aria-label={`Remove ${proj.title}`}
                          className="p-1.5 text-slate-400 hover:text-red-600 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'credentials' && (
                <div className="space-y-6">
                  <div className="space-y-3 pb-5 border-b border-slate-200">
                    <h2 className="font-display text-sm font-semibold text-[#0B172A]">
                      Add Certificate
                    </h2>
                    <input
                      type="text"
                      placeholder="Certificate title"
                      value={newCert.title}
                      onChange={(e) => setNewCert((c) => ({ ...c, title: e.target.value }))}
                      className={inputClass}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Issuer (e.g. NPTEL)"
                        value={newCert.issuer}
                        onChange={(e) => setNewCert((c) => ({ ...c, issuer: e.target.value }))}
                        className={inputClass}
                      />
                      <input
                        type="text"
                        placeholder="Date (e.g. 2026-08)"
                        value={newCert.date}
                        onChange={(e) => setNewCert((c) => ({ ...c, date: e.target.value }))}
                        className={inputClass}
                      />
                    </div>
                    <input
                      type="text"
                      placeholder="Credential ID"
                      value={newCert.credentialId}
                      onChange={(e) => setNewCert((c) => ({ ...c, credentialId: e.target.value }))}
                      className={inputClass}
                    />
                    <button
                      type="button"
                      onClick={addCertificate}
                      className="w-full py-2 text-xs font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B]"
                    >
                      Add Certificate
                    </button>

                    <ul className="space-y-2 pt-2">
                      {profile.certificates.map((cert) => (
                        <li key={cert.id} className="flex items-center justify-between gap-2 text-xs">
                          <span className="truncate text-slate-700">
                            {cert.title} · {cert.issuer}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeCertificate(cert.id)}
                            className="text-slate-400 hover:text-red-600"
                            aria-label={`Remove ${cert.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-3">
                    <h2 className="font-display text-sm font-semibold text-[#0B172A]">
                      Add Achievement
                    </h2>
                    <input
                      type="text"
                      placeholder="Achievement title"
                      value={newAch.title}
                      onChange={(e) => setNewAch((a) => ({ ...a, title: e.target.value }))}
                      className={inputClass}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        placeholder="Organization"
                        value={newAch.organization}
                        onChange={(e) => setNewAch((a) => ({ ...a, organization: e.target.value }))}
                        className={inputClass}
                      />
                      <input
                        type="text"
                        placeholder="Year"
                        value={newAch.year}
                        onChange={(e) => setNewAch((a) => ({ ...a, year: e.target.value }))}
                        className={inputClass}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={addAchievement}
                      className="w-full py-2 text-xs font-semibold text-white bg-[#0B172A] rounded-lg hover:bg-[#19325B]"
                    >
                      Add Achievement
                    </button>

                    <ul className="space-y-2 pt-2">
                      {profile.achievements.map((ach) => (
                        <li key={ach.id} className="flex items-center justify-between gap-2 text-xs">
                          <span className="truncate text-slate-700">
                            {ach.title} · {ach.year}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeAchievement(ach.id)}
                            className="text-slate-400 hover:text-red-600"
                            aria-label={`Remove ${ach.title}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'template' && (
                <div className="space-y-3">
                  <p className="text-xs text-slate-600">
                    Choose a recruiter-ready layout for your portfolio page.
                  </p>
                  {templates.map((tpl) => {
                    const selected = profile.template === tpl.id;
                    const locked = tpl.premiumOnly && !isPremium;
                    return (
                      <button
                        key={tpl.id}
                        type="button"
                        onClick={() => {
                          if (locked) {
                            onUpgradeClick();
                          } else {
                            handleField('template', tpl.id);
                          }
                        }}
                        className={`w-full text-left p-4 rounded-xl border transition-colors ${
                          selected
                            ? 'border-[#2563EB] bg-blue-50/40'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-[#0B172A]">
                            {tpl.name}
                          </span>
                          <span className="text-[11px] font-medium text-slate-500">
                            {selected ? 'Active' : locked ? 'Premium (₹99/mo)' : 'Select'}
                          </span>
                        </div>
                        <p className="text-xs text-slate-600 mt-1">{tpl.note}</p>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Live Preview */}
          <div className="xl:col-span-7 space-y-3">
            <div className="flex items-center justify-between text-xs text-slate-500 px-1">
              <span className="font-medium text-[#0B172A]">Live Portfolio Preview</span>
              <span>Updates as you type</span>
            </div>
            <PortfolioPreview profile={profile} isPremium={isPremium} />
          </div>
        </div>
      </div>
    </div>
  );
}
