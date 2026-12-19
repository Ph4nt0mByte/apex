import {
  Bot,
  CandlestickChart,
  CreditCard,
  Database,
  Globe,
  GraduationCap,
  Layers,
  LayoutTemplate,
  ScanBarcode,
  Server,
  Smartphone,
  Truck,
} from 'lucide-react';

const SERVICES = [
  {
    icon: Smartphone,
    title: 'Custom Web & Mobile App Development',
    description:
      'Full-stack web applications, Progressive Web Apps (PWAs), cross-platform iOS/Android mobile apps, and Telegram mini-apps/bots.',
  },
  {
    icon: Database,
    title: 'Enterprise Resource Planning (ERP) & Operations',
    description:
      'End-to-end inventory tracking, order/kitchen routing, supplier management, and daily financial reconciliation tools.',
  },
  {
    icon: Layers,
    title: 'Multi-Tenant SaaS Platforms',
    description:
      'Cloud systems built with strict row-level tenant isolation, role-based access control (RBAC), and customizable merchant workspaces.',
  },
  {
    icon: ScanBarcode,
    title: 'POS, Inventory & Barcode Systems',
    description:
      'Retail checkout, real-time stock alerts, item-level tracking, and thermal label/receipt printing.',
  },
  {
    icon: LayoutTemplate,
    title: 'Website Redesign & Modernization',
    description:
      'Transforming outdated, slow websites into fast, mobile-first digital platforms.',
  },
  {
    icon: Bot,
    title: 'Custom APIs, Bots & Workflow Automation',
    description:
      'Connecting existing tools, Telegram bots, SMS/email alerts, and automated data pipelines.',
  },
  {
    icon: Server,
    title: 'Cloud Hosting, Security & DevOps',
    description:
      'In-country VPS, SSL, Cloudflare, automated backups, and 99.9% uptime management.',
  },
  {
    icon: CreditCard,
    title: 'Local Payment & API Integrations',
    description:
      'Seamless integration with Chapa, telebirr, CBE Birr, M-Pesa, bank transfers, and documented REST/CSV/JSON data pipelines.',
  },
  {
    icon: Globe,
    title: 'Localization & Low-Bandwidth Engineering',
    description:
      'Multi-language interfaces (English, Amharic / አማርኛ, Afaan Oromoo) and offline-capable data sync tuned for 2G/3G networks.',
  },
  {
    icon: CandlestickChart,
    title: 'Financial, Trading & Settlement Platforms',
    description:
      'High-reliability trading engines, multi-asset portfolio dashboards, KYC/compliance desks, and automated financial settlement workflows.',
  },
  {
    icon: Truck,
    title: 'Real-Time Logistics & Dispatch Systems',
    description:
      'Live fleet mapping, automated rider/driver routing, courier package tracking, and multi-channel order coordination.',
  },
  {
    icon: GraduationCap,
    title: 'Institutional & Recruitment Platforms',
    description:
      'Enterprise Student Information Management Systems (SIMS), curriculum & grading workflows, and structured job/advisory matching portals.',
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="border-t border-white/10 bg-[#0B0F17] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            Core Services
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:mt-3 sm:text-4xl">
            End-to-end software engineering
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:mt-3 sm:text-base">
            From customer-facing mobile apps to multi-tenant cloud infrastructure and hardware
            integrations.
          </p>
        </div>

        <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 transition-colors hover:border-white/20 hover:bg-white/[0.05]"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-cyan-400">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h3 className="text-sm font-medium text-white">{service.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
