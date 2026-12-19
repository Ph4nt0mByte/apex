import { ArrowUpRight, MapPin } from 'lucide-react';

interface StatusBadge {
  label: string;
  dotColor: string;
  positionClass: string;
}

const STATUS_BADGES: StatusBadge[] = [
  {
    label: 'Offline-First Sync',
    dotColor: 'bg-emerald-400',
    positionClass: 'top-[16%] left-[10%] hidden sm:flex',
  },
  {
    label: 'Multi-Tenant RLS',
    dotColor: 'bg-cyan-400',
    positionClass: 'top-[22%] right-[12%] hidden sm:flex',
  },
  {
    label: 'Multilingual UI',
    dotColor: 'bg-indigo-400',
    positionClass: 'top-[30%] left-[44%] hidden md:flex',
  },
  {
    label: 'Chapa & telebirr Ready',
    dotColor: 'bg-violet-400',
    positionClass: 'bottom-[34%] right-[16%] hidden md:flex',
  },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-0 flex-col justify-end overflow-hidden bg-[#0B0F17] text-white lg:min-h-[calc(100vh-4rem)]"
    >
      {/* Ambient radial glows */}
      <div
        className="pointer-events-none absolute -top-32 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-indigo-600/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/4 right-1/5 h-[440px] w-[440px] rounded-full bg-cyan-500/15 blur-[120px]"
        aria-hidden="true"
      />

      {/* Abstract Data / Node Canvas SVG */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <svg
          className="h-full w-full opacity-25 sm:opacity-80"
          viewBox="0 0 1440 800"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <linearGradient id="nodeLine1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#A855F7" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="nodeLine2" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.1" />
              <stop offset="50%" stopColor="#818CF8" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#34D399" stopOpacity="0.15" />
            </linearGradient>
            <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
            </radialGradient>
          </defs>

          <path
            d="M 140 220 C 380 120, 540 340, 760 250 C 980 160, 1140 310, 1340 190"
            stroke="url(#nodeLine1)"
            strokeWidth="1.5"
          />
          <path
            d="M 90 460 C 320 350, 520 510, 760 390 C 990 275, 1180 430, 1380 340"
            stroke="url(#nodeLine2)"
            strokeWidth="1.5"
          />
          <path
            d="M 280 140 C 460 280, 640 160, 880 310 C 1060 420, 1210 260, 1320 380"
            stroke="url(#nodeLine1)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {[
            { cx: 140, cy: 220, r: 4 },
            { cx: 430, cy: 215, r: 5 },
            { cx: 760, cy: 250, r: 6 },
            { cx: 1080, cy: 245, r: 4.5 },
            { cx: 1340, cy: 190, r: 4 },
            { cx: 340, cy: 425, r: 4.5 },
            { cx: 760, cy: 390, r: 5.5 },
            { cx: 1120, cy: 365, r: 4 },
          ].map((node, idx) => (
            <g key={idx}>
              <circle cx={node.cx} cy={node.cy} r={node.r * 5} fill="url(#nodeGlow)" />
              <circle cx={node.cx} cy={node.cy} r={node.r} fill="#E0F2FE" />
            </g>
          ))}
        </svg>

        {STATUS_BADGES.map((badge) => (
          <div
            key={badge.label}
            className={`absolute items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200 shadow-lg backdrop-blur-md ${badge.positionClass}`}
          >
            <span className={`h-2 w-2 rounded-full ${badge.dotColor}`} />
            <span>{badge.label}</span>
          </div>
        ))}
      </div>

      {/* Bottom Hero Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-6 px-4 pt-10 pb-10 sm:px-6 sm:pt-20 sm:pb-14 lg:flex-row lg:items-end lg:gap-8 lg:px-8 lg:pt-32 lg:pb-20">
        <div className="max-w-3xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs text-slate-300 backdrop-blur-md sm:mb-4">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
            <span>Bishoftu &amp; Addis Ababa, Ethiopia</span>
          </div>
          <h1 className="text-[28px] leading-[1.15] font-semibold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
            Digital Infrastructure, Multi-Tenant SaaS &amp; Enterprise Software Engineering
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-slate-300 sm:mt-4 sm:text-lg">
            Resilient web, mobile, and offline-first enterprise systems engineered for real-world
            operational and connectivity conditions across Ethiopia.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <a
            href="#portfolio"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:bg-white/15 sm:px-5 sm:py-3 sm:text-sm"
          >
            <span>Explore Live Systems</span>
            <ArrowUpRight className="h-4 w-4 text-slate-300" aria-hidden="true" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full bg-[#F4F2ED] px-5 py-2.5 text-xs font-medium text-[#0B0F17] transition-colors hover:bg-white sm:px-6 sm:py-3 sm:text-sm"
          >
            Start a Project
          </a>
        </div>
      </div>

      {/* Compact Proof Strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#0B0F17]/60 backdrop-blur-md">
        <div className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3 px-4 py-4 text-xs sm:grid-cols-4 sm:px-6 lg:px-8">
          <div>
            <span className="font-semibold text-white">10+ Production Systems</span>
            <p className="text-slate-400">Live across Ethiopia</p>
          </div>
          <div>
            <span className="font-semibold text-white">Web · iOS · Android · Telegram</span>
            <p className="text-slate-400">Full-stack delivery</p>
          </div>
          <div>
            <span className="font-semibold text-white">Offline-First &amp; Multi-Tenant</span>
            <p className="text-slate-400">Built for 2G/3G &amp; scale</p>
          </div>
          <div>
            <span className="font-semibold text-white">In-Country Hosting</span>
            <p className="text-slate-400">Proclamation 1321/2024 ready</p>
          </div>
        </div>
      </div>
    </section>
  );
}
