import { useEffect, useState } from 'react';
import { Menu, X, Map } from 'lucide-react';

const navItems = [
  { label: '首页', href: '#top' },
  { label: '俱乐部地图', href: '#clubs' },
  { label: '会议日历', href: '#clubs' },
  { label: '加入头马', href: '#join' },
  { label: '关于我们', href: '#about' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-cream/85 backdrop-blur-xl shadow-[0_1px_0_rgba(0,65,101,0.08)]'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex h-20 items-center justify-between">
          {/* Logo + brand */}
          <a href="#top" className="flex items-center gap-3 group">
            <div className="h-11 w-11 rounded-xl bg-brand-500 flex items-center justify-center ring-1 ring-gold-400/40 group-hover:ring-gold-400 transition-all">
              <Map size={20} className="text-gold-400" />
            </div>
            <div className="leading-tight">
              <p className={`text-[15px] font-semibold tracking-wide ${scrolled ? 'text-brand-500' : 'text-white'}`}>
                Division S
              </p>
              <p className={`text-[10px] tracking-[0.18em] font-medium ${scrolled ? 'text-ink/50' : 'text-white/70'}`}>
                S中区头马地图
              </p>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-9">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className={`text-sm font-medium relative after:absolute after:bottom-[-6px] after:left-0 after:h-px after:bg-gold-400 after:transition-all after:duration-300 hover:after:w-full ${
                  scrolled ? 'text-ink/70 hover:text-brand-500' : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#clubs"
              className="ml-2 rounded-full bg-gold-400 px-5 py-2 text-sm font-semibold text-brand-500 hover:bg-gold-300 transition-colors"
            >
              探索俱乐部
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setOpen((v) => !v)}
            className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-brand-500' : 'text-white'}`}
            aria-label="菜单"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-cream/95 backdrop-blur-xl border-t border-brand-100 animate-fade-in">
          <nav className="px-6 py-4 flex flex-col gap-1">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-base font-medium text-ink/80 hover:text-brand-500 border-b border-brand-50"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#clubs"
              onClick={() => setOpen(false)}
              className="mt-3 rounded-full bg-gold-400 px-5 py-3 text-center text-sm font-semibold text-brand-500"
            >
              探索俱乐部
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
