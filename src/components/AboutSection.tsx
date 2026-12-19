const PILLARS = [
  {
    title: 'Works Without Internet',
    description:
      'Field teams keep taking orders, scanning stock, and registering records on 2G or offline—syncing automatically when signal returns.',
  },
  {
    title: 'Enterprise Data Privacy',
    description:
      'Each client, cooperative, or merchant operates in a strictly isolated workspace with role-based access and zero cross-organization leaks.',
  },
  {
    title: 'Ethiopian Payments & Hardware',
    description:
      'Live integrations with Chapa, telebirr, CBE Birr, M-Pesa, and USB-C thermal QR label printers.',
  },
  {
    title: 'Web, iOS, Android & Telegram',
    description:
      'Multilingual interfaces in English, Amharic (አማርኛ), Afaan Oromoo, and regional languages—deployed across web, iPhone, Android, and Telegram Mini Apps.',
  },
];

export default function AboutSection() {
  return (
    <section id="about" className="border-t border-white/10 bg-[#0B0F17] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
              About Apex
            </p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:mt-3 sm:text-4xl">
              Built for real-world operations across Ethiopia
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:mt-4 sm:text-base">
              Apex is an Ethiopian software engineering company operating live production platforms
              across Bishoftu, Addis Ababa, Adama, and Dukem. We design, build, and run resilient
              web platforms, iOS &amp; Android apps, Telegram Mini Apps, custom ERPs, and QR
              traceability systems engineered for real-world operations.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:col-span-7">
            {PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-4 transition-colors hover:border-white/20 sm:rounded-2xl sm:p-6"
              >
                <h3 className="text-sm font-semibold text-white sm:text-base">{pillar.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400 sm:mt-2 sm:text-sm">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Who We Build For */}
        <div className="mt-8 border-t border-white/10 pt-6 sm:mt-12 sm:pt-8">
          <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
            Who We Build For
          </p>
          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {[
              'Enterprises & NGOs',
              'Financial & Trading Platforms',
              'Hospitality & Retail Chains',
              'Higher-Education & Institutions',
              'Logistics & Supply Chains',
              'Startups & SaaS Founders',
            ].map((sector) => (
              <div
                key={sector}
                className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-xs font-medium text-slate-200 sm:text-sm"
              >
                {sector}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
