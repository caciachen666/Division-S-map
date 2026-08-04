import { Mic, Crown, TrendingUp, Mail, MapPin, Phone, Map } from 'lucide-react';

const values = [
  { icon: Mic, title: '提升表达力', en: 'Expression', desc: '用结构化表达传递思想，让每一次开口都有力量。' },
  { icon: Crown, title: '增强领导力', en: 'Leadership', desc: '在真实项目中锤炼团队协作与决策能力。' },
  { icon: TrendingUp, title: '扩大影响力', en: 'Influence', desc: '从俱乐部走向更广阔舞台，让声音被更多人听见。' },
];

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-500 text-white">
      {/* Values band */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
          <div className="grid gap-10 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.en} className="text-center md:text-left">
                <div className="flex items-center gap-3 justify-center md:justify-start">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 ring-1 ring-gold-400/30">
                    <v.icon size={22} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold">{v.title}</p>
                    <p className="text-[10px] tracking-[0.2em] text-gold-400/80">{v.en.toUpperCase()}</p>
                  </div>
                </div>
                <p className="mt-4 text-sm text-white/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl bg-white/10 ring-1 ring-gold-400/30 flex items-center justify-center">
                <Map size={22} className="text-gold-400" />
              </div>
              <div>
                <p className="text-base font-semibold">Division S · S中区头马地图</p>
                <p className="text-[10px] tracking-[0.18em] text-white/50">DIVISION S TOASTMASTERS MAP</p>
              </div>
            </div>
            <p className="mt-5 text-sm text-white/60 leading-relaxed max-w-sm">
              Division S 隶属于 Toastmasters International 118大区，汇聚S中区多家优秀俱乐部，致力于为每一位会员提供表达、领导与成长的国际化平台。
            </p>
            <p className="mt-4 text-xs tracking-[0.25em] text-gold-400/80 font-medium">SERVE TO SUCCEED · 服务成就卓越</p>
          </div>

          {/* Quick links */}
          <div>
            <p className="text-sm font-semibold text-gold-400 mb-4">快速导航</p>
            <ul className="space-y-3 text-sm text-white/60">
              <li><a href="#top" className="hover:text-white transition-colors">首页</a></li>
              <li><a href="#clubs" className="hover:text-white transition-colors">俱乐部地图</a></li>
              <li><a href="#clubs" className="hover:text-white transition-colors">会议日历</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">关于我们</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-sm font-semibold text-gold-400 mb-4">联系我们</p>
            <ul className="space-y-3 text-sm text-white/60">
              <li className="flex items-start gap-2.5">
                <MapPin size={15} className="mt-0.5 text-gold-400 shrink-0" />
                <span>Division S · District 118 · S中区各俱乐部</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail size={15} className="mt-0.5 text-gold-400 shrink-0" />
                <span>division.s@toastmasters.cn</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone size={15} className="mt-0.5 text-gold-400 shrink-0" />
                <span>+86 138-0000-0000</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/40">
            © 2026 Division S · S中区头马地图. All rights reserved.
          </p>
          <p className="text-xs text-white/40">
            Powered by Toastmasters International · Where Leaders Are Made
          </p>
        </div>
      </div>
    </footer>
  );
}
