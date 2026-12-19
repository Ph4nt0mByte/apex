import { Building2, Mail, MapPin, Phone } from 'lucide-react';

export default function ContactSection() {
  return (
    <section id="contact" className="border-t border-white/10 bg-[#0B0F17] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:rounded-3xl sm:p-12">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
                Partner With Apex
              </p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Want to build your software with us?
              </h2>
              <p className="mt-4 text-base text-slate-300">
                Reach out to our team to discuss your product idea, custom enterprise platform, or
                request a live demonstration.
              </p>
            </div>

            <div className="space-y-4 rounded-2xl border border-white/10 bg-[#0B0F17]/80 p-6">
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 text-cyan-400" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-white">Apex</p>
                  <p className="text-xs text-slate-400">Software Engineering &amp; Digital Platforms</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <MapPin className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <span>Bishoftu &amp; Addis Ababa, Ethiopia</span>
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Mail className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <a
                  href="mailto:officeapex.ventures@gmail.com"
                  className="transition-colors hover:text-white"
                >
                  officeapex.ventures@gmail.com
                </a>
              </div>

              <div className="flex items-center gap-3 text-sm text-slate-300">
                <Phone className="h-5 w-5 text-cyan-400" aria-hidden="true" />
                <a href="tel:+251900663912" className="transition-colors hover:text-white">
                  +251 90 066 3912
                </a>
              </div>

              <div className="flex flex-wrap gap-2.5 pt-2">
                <a
                  href="mailto:officeapex.ventures@gmail.com"
                  className="inline-flex items-center justify-center rounded-full bg-[#F4F2ED] px-4 py-2 text-xs font-medium text-[#0B0F17] transition-colors hover:bg-white"
                >
                  Email Us
                </a>
                <a
                  href="tel:+251900663912"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-white/10"
                >
                  Call +251 90 066 3912
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
