const STACK_GROUPS = [
  {
    title: 'Frontend & Mobile',
    items: [
      'React & Next.js',
      'TypeScript & Tailwind CSS',
      'Progressive Web Apps (PWAs)',
      'IndexedDB Offline Storage',
      'Android & iOS Mobile Deployment',
    ],
  },
  {
    title: 'Backend & Databases',
    items: [
      'Node.js & NestJS',
      'Python / Flask',
      'PostgreSQL (Row-Level Security)',
      'OpenAPI / REST APIs',
      'CSV / Excel / JSON Batch Ingestion',
    ],
  },
  {
    title: 'Infrastructure & Security',
    items: [
      'Linux VPS, Nginx & PM2',
      'Certbot SSL & Cloudflare',
      'Docker Containerization',
      'RBAC & Append-Only Audit Logs',
      'Compliance-Ready In-Country Hosting',
    ],
  },
];

export default function CapabilitiesSection() {
  return (
    <section id="capabilities" className="border-t border-white/10 bg-[#0B0F17] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            Technical Stack &amp; Infrastructure
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:mt-3 sm:text-4xl">
            Production-grade engineering stack
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:rounded-2xl sm:p-6"
            >
              <h3 className="text-lg font-semibold text-white">{group.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Security & Compliance Highlight */}
        <div className="mt-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05] p-5 sm:mt-8 sm:p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-xs font-semibold tracking-wider text-emerald-400 uppercase">
                Security, Compliance &amp; Hosting
              </p>
              <p className="mt-1 text-sm text-slate-200">
                Engineered for Ethiopia Personal Data Protection Proclamation No. 1321/2024
                in-country residency, strict RBAC tenant isolation, and append-only audit logging.
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
              99.9% Uptime Architecture
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
