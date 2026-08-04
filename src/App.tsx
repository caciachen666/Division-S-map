import { useMemo, useState } from 'react';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import FilterBar from '@/components/FilterBar';
import ClubCard from '@/components/ClubCard';
import ClubDetail from '@/components/ClubDetail';
import Footer from '@/components/Footer';
import { clubs, weekdays, districts, languages } from '@/data';
import type { Club, Weekday, District, MeetingMode, Language } from '@/types';

export default function App() {
  const [selectedDays, setSelectedDays] = useState<Weekday[]>([]);
  const [selectedDistricts, setSelectedDistricts] = useState<District[]>([]);
  const [selectedModes, setSelectedModes] = useState<MeetingMode[]>([]);
  const [selectedLanguages, setSelectedLanguages] = useState<Language[]>([]);
  const [keyword, setKeyword] = useState('');
  const [active, setActive] = useState<Club | null>(null);

  const toggle = <T,>(arr: T[], item: T, setter: (v: T[]) => void) => {
    setter(arr.includes(item) ? arr.filter((i) => i !== item) : [...arr, item]);
  };

  const handleReset = () => {
    setSelectedDays([]);
    setSelectedDistricts([]);
    setSelectedModes([]);
    setSelectedLanguages([]);
    setKeyword('');
  };

  const filtered = useMemo(() => {
    const kw = keyword.trim().toLowerCase();
    return clubs.filter((c) => {
      if (selectedDays.length > 0 && !selectedDays.includes(c.weekday)) return false;
      if (selectedDistricts.length > 0 && !selectedDistricts.includes(c.district)) return false;
      if (selectedModes.length > 0 && !selectedModes.includes(c.mode)) return false;
      if (selectedLanguages.length > 0 && !selectedLanguages.includes(c.language)) return false;
      if (kw) {
        const haystack = `${c.name} ${c.englishName} ${c.location} ${c.description} ${c.district}`.toLowerCase();
        if (!haystack.includes(kw)) return false;
      }
      return true;
    });
  }, [selectedDays, selectedDistricts, selectedModes, selectedLanguages, keyword]);

  const hasActive =
    selectedDays.length > 0 ||
    selectedDistricts.length > 0 ||
    selectedModes.length > 0 ||
    selectedLanguages.length > 0 ||
    keyword.trim() !== '';

  return (
    <div className="min-h-screen bg-cream">
      <Header />
      <Hero />

      {/* About section */}
      <section id="about" className="mx-auto max-w-7xl px-6 lg:px-10 py-20">
        <div className="grid gap-10 md:grid-cols-2 md:items-center">
          <div className="animate-fade-in-up">
            <p className="text-gold-500 text-sm tracking-[0.25em] font-medium mb-4">ABOUT DIVISION S</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-500 leading-tight">
              百年演讲教育品牌
              <br />
              扎根S中区
            </h2>
            <p className="mt-6 text-ink/70 leading-relaxed">
              Toastmasters International 创立于 1924 年，遍布全球 140 多个国家，拥有 30 万余会员。Division S 隶属于 118 大区，传承百年教育体系，以俱乐部为单位，通过备稿演讲、即兴表达与互相点评，帮助每一位会员在真实舞台上持续成长。
            </p>
            <div className="mt-8 flex gap-8">
              <Stat value="21" label="成员俱乐部" />
              <Stat value="500+" label="活跃会员" />
              <Stat value="5" label="小区" />
              <Stat value="100%" label="志愿运营" />
            </div>
          </div>
          <div className="relative animate-fade-in-up" style={{ animationDelay: '0.15s' }}>
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-card-hover">
              <img
                src="https://images.pexels.com/photos/8348468/pexels-photo-8348468.jpeg?auto=compress&cs=tinysrgb&w=1280"
                alt="头马会议"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden md:block rounded-2xl bg-white shadow-card-hover p-5 max-w-[220px]">
              <p className="font-display text-3xl font-bold text-gold-500">1924</p>
              <p className="mt-1 text-xs text-ink/50">Toastmasters International 创立年份，百年演讲教育传承</p>
            </div>
          </div>
        </div>
      </section>

      {/* Clubs section */}
      <section id="clubs" className="mx-auto max-w-7xl px-6 lg:px-10 py-12 scroll-mt-24">
        {/* Section header */}
        <div className="text-center mb-10">
          <p className="text-gold-500 text-sm tracking-[0.25em] font-medium mb-3">EXPLORE CLUBS</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-brand-500">S中区俱乐部导航</h2>
          <p className="mt-3 text-sm text-ink/50">所有俱乐部最新会议海报 · 点击海报查看详情并报名</p>
        </div>

        {/* Filter bar */}
        <FilterBar
          weekdays={weekdays}
          districts={districts}
          languages={languages}
          selectedDays={selectedDays}
          selectedDistricts={selectedDistricts}
          selectedModes={selectedModes}
          selectedLanguages={selectedLanguages}
          keyword={keyword}
          onToggleDay={(d) => setSelectedDays(selectedDays.includes(d) ? [] : [d])}
          onToggleDistrict={(d) => setSelectedDistricts(selectedDistricts.includes(d) ? [] : [d])}
          onToggleMode={(m) => toggle(selectedModes, m, setSelectedModes)}
          onToggleLanguage={(l) => toggle(selectedLanguages, l, setSelectedLanguages)}
          onKeywordChange={setKeyword}
          onReset={handleReset}
        />

        {/* Results header */}
        <div className="mt-10 mb-6 flex items-end justify-between">
          <div>
            <h3 className="font-display text-2xl font-bold text-brand-500">
              {hasActive ? '筛选结果' : '全部俱乐部'}
            </h3>
            <p className="mt-1 text-sm text-ink/50">
              共 {filtered.length} 家俱乐部 · 点击卡片查看详情并报名
            </p>
          </div>
        </div>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div key={`${selectedDays.join(',')}-${selectedDistricts.join(',')}-${selectedModes.join(',')}-${selectedLanguages.join(',')}-${keyword}`} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filtered.map((c, i) => (
              <ClubCard key={c.id} club={c} index={i} onClick={setActive} />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-ink/40 text-lg">未找到符合条件的俱乐部</p>
            <p className="mt-2 text-sm text-ink/30">请尝试调整筛选条件或重置筛选</p>
            <button
              onClick={handleReset}
              className="mt-6 rounded-full bg-brand-500 px-6 py-3 text-sm font-semibold text-white hover:bg-brand-600 transition-colors"
            >
              重置筛选
            </button>
          </div>
        )}
      </section>

      {/* Join CTA */}
      <section id="join" className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-10">
          <div className="rounded-3xl bg-brand-500 px-8 py-14 md:px-16 md:py-20 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-gold-400/10 -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-gold-400/10 translate-y-1/2 -translate-x-1/2" />
            <p className="relative text-gold-400 text-sm tracking-[0.25em] font-medium mb-4">JOIN DIVISION S</p>
            <h2 className="relative font-display text-3xl md:text-4xl font-bold text-white leading-tight">
              Serve to succeed!
              <br />
              <span className="text-gold-400">服务成就卓越</span>
            </h2>
            <p className="relative mt-5 text-white/70 text-base max-w-xl mx-auto">
              无论你是演讲新手还是资深会员，S中区都欢迎你的加入。找到适合你的俱乐部，开启成长之旅。
            </p>
            <a
              href="#clubs"
              className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-gold-400 px-8 py-4 text-brand-500 font-semibold hover:bg-gold-300 transition-colors"
            >
              探索俱乐部
              <svg width="18" height="18" viewBox="0 0 14 14" fill="none">
                <path d="M3 7h8M7.5 3.5L11 7l-3.5 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </section>

      <Footer />

      <ClubDetail club={active} onClose={() => setActive(null)} />
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-3xl font-bold text-gold-500">{value}</p>
      <p className="mt-1 text-xs text-ink/50">{label}</p>
    </div>
  );
}
