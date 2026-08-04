import { Search, X, CalendarDays, Layers, Globe, RotateCcw, Languages } from 'lucide-react';
import type { Weekday, WeekdayInfo, District, DistrictInfo, MeetingMode, Language, LanguageInfo } from '@/types';

interface Props {
  weekdays: WeekdayInfo[];
  districts: DistrictInfo[];
  languages: LanguageInfo[];
  selectedDays: Weekday[];
  selectedDistricts: District[];
  selectedModes: MeetingMode[];
  selectedLanguages: Language[];
  keyword: string;
  onToggleDay: (day: Weekday) => void;
  onToggleDistrict: (d: District) => void;
  onToggleMode: (m: MeetingMode) => void;
  onToggleLanguage: (l: Language) => void;
  onKeywordChange: (k: string) => void;
  onReset: () => void;
}

const modes: MeetingMode[] = ['线上', '线下'];

export default function FilterBar({
  weekdays,
  districts,
  languages,
  selectedDays,
  selectedDistricts,
  selectedModes,
  selectedLanguages,
  keyword,
  onToggleDay,
  onToggleDistrict,
  onToggleMode,
  onToggleLanguage,
  onKeywordChange,
  onReset,
}: Props) {
  const hasActive =
    selectedDays.length > 0 ||
    selectedDistricts.length > 0 ||
    selectedModes.length > 0 ||
    selectedLanguages.length > 0 ||
    keyword.trim() !== '';

  return (
    <div className="rounded-3xl bg-white shadow-card border border-brand-50 overflow-hidden">
      {/* Search bar */}
      <div className="px-6 pt-6 pb-4">
        <div className="relative">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink/30" />
          <input
            type="text"
            value={keyword}
            onChange={(e) => onKeywordChange(e.target.value)}
            placeholder="搜索俱乐部名称、地点或特色关键词…"
            className="w-full rounded-full bg-brand-50/60 border border-transparent focus:border-gold-400 focus:bg-white focus:ring-2 focus:ring-gold-400/20 pl-12 pr-12 py-3.5 text-sm text-ink placeholder:text-ink/30 outline-none transition-all"
          />
          {keyword && (
            <button
              onClick={() => onKeywordChange('')}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-ink/30 hover:text-ink/60"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      {/* Filter rows */}
      <div className="px-6 pb-6 space-y-4">
        {/* Weekday filter */}
        <FilterRow icon={CalendarDays} label="时间">
          {weekdays.map((day) => {
            const active = selectedDays.includes(day.key);
            return (
              <Chip key={day.key} active={active} onClick={() => onToggleDay(day.key)}>
                {day.label}
              </Chip>
            );
          })}
        </FilterRow>

        {/* District filter */}
        <FilterRow icon={Layers} label="小区">
          {districts.map((d) => {
            const active = selectedDistricts.includes(d.key);
            return (
              <Chip key={d.key} active={active} onClick={() => onToggleDistrict(d.key)}>
                {d.labelEn}
              </Chip>
            );
          })}
        </FilterRow>

        {/* Mode filter */}
        <FilterRow icon={Globe} label="模式">
          {modes.map((m) => {
            const active = selectedModes.includes(m);
            return (
              <Chip key={m} active={active} onClick={() => onToggleMode(m)}>
                {m}
              </Chip>
            );
          })}
        </FilterRow>

        {/* Language filter */}
        <FilterRow icon={Languages} label="语言">
          {languages.map((l) => {
            const active = selectedLanguages.includes(l.key);
            return (
              <Chip key={l.key} active={active} onClick={() => onToggleLanguage(l.key)}>
                {l.label}
              </Chip>
            );
          })}
        </FilterRow>
      </div>

      {/* Active filter footer */}
      {hasActive && (
        <div className="px-6 py-3 bg-brand-50/50 border-t border-brand-50 flex items-center justify-between animate-fade-in">
          <p className="text-xs text-ink/50">
            筛选中 · {selectedDays.length + selectedDistricts.length + selectedModes.length + selectedLanguages.length}
            {keyword ? ` + 关键词「${keyword}」` : ''}
          </p>
          <button
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs font-medium text-brand-500 hover:text-brand-600 transition-colors"
          >
            <RotateCcw size={13} />
            重置筛选
          </button>
        </div>
      )}
    </div>
  );
}

function FilterRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof CalendarDays;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 flex-wrap">
      <div className="flex items-center gap-1.5 text-xs font-medium text-ink/40 w-14 shrink-0">
        <Icon size={14} />
        {label}
      </div>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${
        active
          ? 'bg-brand-500 text-white shadow-card scale-105'
          : 'bg-brand-50 text-ink/60 hover:bg-brand-100 hover:text-brand-500'
      }`}
    >
      {children}
    </button>
  );
}
