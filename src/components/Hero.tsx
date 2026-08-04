import { ArrowDown, CalendarDays, Sparkles } from 'lucide-react';

export default function Hero() {
  return (
    <section id="top" className="relative min-h-[100svh] flex items-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/31129059/pexels-photo-31129059.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="演讲舞台"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-900/92 via-brand-800/80 to-brand-700/50" />
        <div className="absolute inset-0 bg-gradient-to-t from-cream/5 via-transparent to-brand-900/40" />
      </div>

      {/* Decorative gold accent */}
      <div className="absolute top-1/2 right-[8%] -translate-y-1/2 hidden lg:block">
        <div className="h-72 w-px bg-gradient-to-b from-transparent via-gold-400/60 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10 w-full pt-28 pb-20">
        <div className="max-w-3xl">
          <p className="animate-fade-in-up text-gold-400 text-sm tracking-[0.3em] font-medium mb-6">
            DIVISION S · DISTRICT 118 · TOASTMASTERS INTERNATIONAL
          </p>
          <h1
            className="animate-fade-in-up font-display text-white text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] text-balance"
            style={{ animationDelay: '0.1s' }}
          >
            S中区头马地图
            <br />
            <span className="text-gold-400 text-4xl md:text-5xl lg:text-6xl">Division S Toastmasters Map</span>
          </h1>
          <p
            className="animate-fade-in-up mt-8 text-white/80 text-xl md:text-2xl font-light tracking-wide"
            style={{ animationDelay: '0.2s' }}
          >
            <span className="text-gold-400 font-medium">Serve to succeed!</span>
            <span className="ml-3 text-white/60">服务成就卓越</span>
          </p>
          <p
            className="animate-fade-in-up mt-6 text-white/60 text-base md:text-lg leading-relaxed max-w-2xl"
            style={{ animationDelay: '0.3s' }}
          >
            探索S中区所有Toastmasters俱乐部，找到属于你的成长舞台。
          </p>

          {/* CTA */}
          <div
            className="animate-fade-in-up mt-12 flex flex-wrap items-center gap-5"
            style={{ animationDelay: '0.4s' }}
          >
            <a
              href="#clubs"
              className="group inline-flex items-center gap-2 rounded-full bg-gold-400 px-7 py-3.5 text-brand-500 font-semibold hover:bg-gold-300 transition-all"
            >
              <Sparkles size={18} />
              探索俱乐部
            </a>
            <a
              href="#clubs"
              className="group inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 backdrop-blur-md px-7 py-3.5 text-white font-semibold hover:bg-white/10 transition-all"
            >
              <CalendarDays size={18} />
              查看本周会议
              <ArrowDown size={18} className="group-hover:translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-cream to-transparent" />
    </section>
  );
}
