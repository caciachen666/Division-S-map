import { useEffect } from 'react';
import {
  X, Clock, MapPin, Globe, Layers, Phone, User,
  QrCode, ArrowRight, MessageCircle, Calendar, Languages,
} from 'lucide-react';
import type { Club } from '@/types';

interface Props {
  club: Club | null;
  onClose: () => void;
}

const modeColor = {
  '线上': 'bg-sky-50 text-sky-600',
  '线下': 'bg-emerald-50 text-emerald-600',
} as const;

export default function ClubDetail({ club, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    if (club) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', onKey);
    }
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [club, onClose]);

  if (!club) return null;

  return (
    <div className="fixed inset-0 z-[60]">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-brand-900/50 backdrop-blur-sm animate-fade-in"
        onClick={onClose}
      />

      {/* Drawer */}
      <aside className="absolute right-0 top-0 h-full w-full max-w-md bg-cream shadow-drawer animate-slide-in-right overflow-y-auto scrollbar-hide">
        {/* Header image */}
        <div className="relative h-72 overflow-hidden">
          <img src={club.poster} alt={club.name} className="h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-cream via-brand-900/30 to-transparent" />
          <button
            onClick={onClose}
            className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-md text-brand-500 hover:bg-white hover:scale-105 transition-all"
            aria-label="关闭"
          >
            <X size={20} />
          </button>
          <div className="absolute bottom-4 left-5 flex gap-2">
            <span className={`rounded-full px-3 py-1 text-[11px] font-semibold ${modeColor[club.mode]}`}>
              {club.mode}
            </span>
            <span className="rounded-full bg-gold-400 px-3 py-1 text-[11px] font-semibold text-brand-500">
              {club.district}
            </span>
            <span className="flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-[11px] font-semibold text-brand-500">
              <Languages size={11} />
              {club.language}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          <p className="text-xs tracking-[0.2em] text-gold-500 font-medium">{club.englishName}</p>
          <h2 className="mt-1.5 font-display text-2xl font-bold text-brand-500 leading-tight">{club.name}</h2>

          {/* Info grid */}
          <div className="mt-6 space-y-4">
            <InfoRow icon={Calendar} label="会议星期" value={weekdayLabel(club.weekday)} />
            <InfoRow icon={Clock} label="会议时间" value={club.time} />
            <InfoRow icon={MapPin} label="会议地点" value={club.location} />
            <InfoRow icon={Globe} label="会议模式" value={club.mode} />
            <InfoRow icon={Layers} label="所属小区" value={club.district} />
            <InfoRow icon={Languages} label="会议语言" value={club.language} />
          </div>

          {/* Description */}
          <div className="mt-6">
            <h3 className="text-sm font-semibold text-brand-500 mb-2">俱乐部介绍</h3>
            <p className="text-sm text-ink/70 leading-relaxed">{club.description}</p>
          </div>

          {/* Contact */}
          <div className="mt-6 rounded-2xl bg-white p-5 border border-brand-50">
            <h3 className="text-sm font-semibold text-brand-500 mb-3">联系方式</h3>
            <div className="space-y-3">
              <ContactRow icon={User} label="联系人" value={club.contact} />
              <ContactRow icon={Phone} label="电话" value={club.phone} />
            </div>
          </div>

          {/* QR code */}
          <div className="mt-6 rounded-2xl bg-white p-5 text-center border border-brand-50">
            <h3 className="text-sm font-semibold text-brand-500 mb-3">扫码报名</h3>
            <div className="mx-auto flex h-40 w-40 items-center justify-center rounded-xl bg-brand-50 border-2 border-dashed border-brand-200">
              <div className="flex flex-col items-center gap-2 text-brand-300">
                <QrCode size={48} />
                <span className="text-[11px]">二维码占位</span>
              </div>
            </div>
            <p className="mt-3 text-xs text-ink/40">扫描上方二维码完成报名</p>
          </div>

          {/* CTA */}
          <div className="mt-5 space-y-3">
            <a
              href={club.registerLink}
              className="flex items-center justify-center gap-2 rounded-full bg-gold-400 px-6 py-4 text-brand-500 font-semibold hover:bg-gold-300 transition-all group"
            >
              加入会议
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={`tel:${club.phone}`}
              className="flex items-center justify-center gap-2 rounded-full border border-brand-200 px-6 py-4 text-brand-500 font-semibold hover:bg-brand-50 transition-all"
            >
              <MessageCircle size={18} />
              立即联系
            </a>
          </div>
          <p className="mt-3 text-center text-xs text-ink/40">名额有限，请提前预约</p>
        </div>
      </aside>
    </div>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-50">
        <Icon size={16} className="text-brand-500" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] text-ink/40 tracking-wide">{label}</p>
        <p className="text-sm text-ink/80 font-medium">{value}</p>
      </div>
    </div>
  );
}

function ContactRow({ icon: Icon, label, value }: { icon: typeof Clock; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3">
      <Icon size={15} className="text-gold-500 shrink-0" />
      <span className="text-xs text-ink/40 w-10">{label}</span>
      <span className="text-sm text-ink/80 font-medium">{value}</span>
    </div>
  );
}

function weekdayLabel(w: Club['weekday']): string {
  const map: Record<Club['weekday'], string> = {
    MON: '周一', TUE: '周二', WED: '周三', THU: '周四', FRI: '周五', SAT: '周六', SUN: '周日',
  };
  return map[w];
}
