import { useState } from 'react';
import type { ProjectCategory } from '../types';

interface ProjectVisualProps {
  imageUrl?: string;
  title: string;
  category: ProjectCategory;
  visualVariant?: 'ml' | 'python' | 'data' | 'web' | 'ai' | 'cyber' | 'mobile';
  className?: string;
}

export function ProjectVisual({
  imageUrl,
  title,
  category,
  visualVariant,
  className = 'w-full h-full object-cover',
}: ProjectVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={title}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={className}
      />
    );
  }

  const variant = visualVariant ?? (category.toLowerCase().includes('python') ? 'python' : category.toLowerCase().includes('machine') ? 'ml' : 'data');

  if (variant === 'ml') {
    return (
      <div className="w-full h-full bg-[#0B172A] text-white flex flex-col justify-between p-6 select-none">
        <div className="text-xs font-medium tracking-wide text-slate-300">Machine Learning Model</div>
        <svg viewBox="0 0 320 120" className="w-full h-auto my-2" aria-hidden="true">
          <defs>
            <linearGradient id="mlLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#2563EB" />
            </linearGradient>
          </defs>
          <path d="M12 96 L64 78 L116 84 L168 50 L220 42 L272 24 L308 18" fill="none" stroke="url(#mlLine)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 104 L64 96 L116 92 L168 80 L220 68 L272 58 L308 52" fill="none" stroke="#334155" strokeWidth="1.5" strokeDasharray="4 4" />
          {[
            [64, 78],
            [116, 84],
            [168, 50],
            [220, 42],
            [272, 24],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="4" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          ))}
        </svg>
        <div className="text-xs text-slate-400 font-mono tabular-nums truncate">{title}</div>
      </div>
    );
  }

  if (variant === 'python') {
    return (
      <div className="w-full h-full bg-[#F1F5F9] text-[#0B172A] flex flex-col justify-between p-6 select-none border-b border-slate-200/70">
        <div className="text-xs font-medium text-slate-500">Python Automation Utility</div>
        <div className="space-y-2.5 font-mono text-[11px] text-[#112340] bg-white rounded-lg p-4 border border-slate-200/80">
          <div className="truncate">
            <span className="text-[#2563EB]">def</span> extract_records(pdf_path):
          </div>
          <div className="pl-3 text-slate-600 truncate">pages = parse_layout(pdf_path)</div>
          <div className="pl-3 text-slate-600 truncate">return normalize_csv(pages)</div>
        </div>
        <div className="text-xs text-slate-500 truncate">{category}</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-[#EFF4FA] text-[#0B172A] flex flex-col justify-between p-6 select-none">
      <div className="text-xs font-medium text-slate-600">Data Science Analysis</div>
      <div className="flex items-end gap-2.5 h-24 px-2">
        {[42, 68, 54, 86, 74, 92, 61, 80].map((height, idx) => (
          <div
            key={idx}
            className={`flex-1 rounded-t-sm transition-all ${idx === 5 ? 'bg-[#2563EB]' : idx >= 3 ? 'bg-[#0B172A]' : 'bg-[#94A3B8]/60'}`}
            style={{ height: `${height}%` }}
          />
        ))}
      </div>
      <div className="text-xs text-slate-500 font-mono tabular-nums truncate">{title}</div>
    </div>
  );
}
