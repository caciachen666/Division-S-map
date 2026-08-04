import { Clock, MapPin, Wifi, Building2, Languages } from 'lucide-react';
import type { Club } from '@/types';

interface Props {
  club: Club;
  index: number;
  onClick: (club: Club) => void;
}

const modeIcon = {
  '线上': Wifi,
  '线下': Building2,
} as const;

const modeColor = {
  '线上': 'bg-sky-50 text-sky-600',
  '线下': 'bg-emerald-50 text-emerald-600',
} as const;

const langColor: Record<Club['language'], string> = {
  '中文': 'bg-red-50 text-red-600',
  '英文': 'bg-blue-50 text-blue-600',
  '双语': 'bg-purple-50 text-purple-600',
};

export default function ClubCard({ club, index, onClick }: Props) {
  const Icon = modeIcon[club.mode];
  const colorClass = modeColor[club.mode];

  return (
    <button
      onClick={() => onClick(club)}
      style={{ animationDelay: `${index * 0.06}s` }}
      className="group animate-fade-in-up text-left w-full rounded-[20px] bg-white shadow-card hover:shadow-card-hover hover:-translate-y-1.5 transition-all duration-300 overflow-hidden border border-brand-50"
    >
      {/* Poster */}
      <div className="relative aspect-[3/4] overflow-hidden bg-brand-100">
        <img
          src={club.poster}
          alt={club.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-900/70 via-transparent to-transparent" />

        {/* Mode badge */}
        <div className={`absolute top-3 left-3 flex items-center gap-1.5 rounded-full px-3 py-1.5 ${colorClass}`}>
          <Icon size={12} />
          <span className="text-[11px] font-semibold">{club.mode}</span>
        </div>

        {/* District badge */}
        <div className="absolute top-3 right-3 rounded-full bg-gold-400/90 px-3 py-1.5">
          <span className="text-[11px] font-semibold text-brand-500">{club.district}</span>
        </div>

        {/* Language badge */}
        <div className={`absolute bottom-16 right-3 flex items-center gap-1 rounded-full px-2.5 py-1 ${langColor[club.language]}`}>
          <Languages size={10} />
          <span className="text-[10px] font-semibold">{club.language}</span>
        </div>

        {/* Club name overlay */}
        <div className="absolute bottom-0 inset-x-0 p-4">
          <p className="text-white text-sm font-semibold leading-snug line-clamp-2">{club.name}</p>
        </div>
      </div>

      {/* Body */}
      <div className="p-5">
        <p className="text-xs text-ink/40 tracking-wide line-clamp-1">{club.englishName}</p>

        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-2 text-sm text-ink/60">
            <Clock size={14} className="text-gold-500 shrink-0" />
            <span className="line-clamp-1">{club.time}</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-ink/60">
            <MapPin size={14} className="text-gold-500 shrink-0" />
            <span className="line-clamp-1">{club.location}</span>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-brand-50 flex items-center justify-between">
          <span className="text-xs text-ink/40">查看详情</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-50 text-brand-500 group-hover:bg-gold-400 group-hover:text-brand-500 transition-all">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M3 7h8M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </div>
      </div>
    </button>
  );
}
