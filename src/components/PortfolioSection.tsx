import { useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';

interface ProjectItem {
  title: string;
  status: string;
  description: string;
  previewImages?: string[];
  liveUrl?: string;
  isNda?: boolean;
}

const LIVE_PROJECTS: ProjectItem[] = [
  {
    title: 'Cibet Delivery Platform',
    status: 'Live Production (Web, Play Store, App Store & Telegram)',
    liveUrl: 'https://cibetdelivery.com',
    previewImages: [
      '/previews/cibet.jpg',
      '/previews/cibet-app-1.jpg',
      '/previews/cibet-app-2.jpg',
      '/previews/cibet-app-3.jpg',
      '/previews/cibet-app-4.jpg',
    ],
    description:
      'Multi-channel delivery, dispatch, and merchant coordination platform serving Bishoftu, Babogeya, and Dukem with Chapa payments and multilingual localization.',
  },
  {
    title: 'On-Demand Delivery & Dispatch Logistics Platform',
    status: 'Private Enterprise Build · NDA',
    previewImages: ['/previews/delivery-admin.jpg'],
    isNda: true,
    description:
      'Full-scale logistics and delivery ecosystem with dedicated mobile apps and operations dashboards for real-time dispatch routing, rider coordination, merchant order management, and automated settlement tracking.',
  },
  {
    title: 'Digital Trading & Financial Portfolio Platform',
    status: 'Private Enterprise Build · NDA',
    previewImages: [
      '/previews/trading-dashboard.jpg',
      '/previews/trading-spot.jpg',
      '/previews/trading-admin.jpg',
    ],
    isNda: true,
    description:
      'High-reliability trading and portfolio dashboard engineered for real-time market monitoring, multi-asset balance tracking, order execution workflows, and secure account management.',
  },
  {
    title: 'Aura Invitations — Event & Digital Invitation Platform',
    status: 'Live Production',
    previewImages: [
      '/previews/aura-invitations.jpg',
      '/previews/aura-tpl-1.jpg',
      '/previews/aura-tpl-2.jpg',
      '/previews/aura-tpl-3.jpg',
      '/previews/aura-tpl-4.jpg',
      '/previews/aura-tpl-5.jpg',
    ],
    description:
      'Animated digital event invitation and RSVP management platform featuring custom client portals, interactive schedules, directions, music, and live guest attendance tracking.',
  },
  {
    title: 'Multi-Tenant QR Menu & Merchant Operations SaaS',
    status: 'Live Production',
    previewImages: ['/previews/qrmenu.png'],
    description:
      'Multi-organization digital menu and merchant management platform with strict tenant data isolation, customizable storefront themes, and automated QR generation.',
  },
  {
    title: 'ClothTrack Inventory & QR Traceability System',
    status: 'Live Production',
    previewImages: ['/previews/clothtrack.png'],
    description:
      'Granular item-level inventory tracking featuring product image uploads, scan-based status updates, and direct USB-C thermal QR barcode sticker printing.',
  },
  {
    title: 'Restaurant & Supply Operations ERP',
    status: 'Live Production',
    previewImages: ['/previews/erp.png'],
    description:
      'End-to-end operational ERP for hospitality and food-service operations managing inventory stock movements, kitchen-tablet order routing, and daily reconciliation.',
  },
  {
    title: 'Carmel Kitchen — Hospitality Web Platform',
    status: 'Live Production',
    liveUrl: 'https://caramelkitchenet.com',
    previewImages: ['/previews/carmel.jpg'],
    description:
      'Custom-domain commercial website for Carmel Kitchen in Bishoftu featuring mobile-first performance, digital menu, gallery, and Cibet online ordering integration.',
  },
  {
    title: 'Sodran Donut — Merchant Web Platform',
    status: 'Live Production',
    liveUrl: 'https://sodrandonut.com',
    previewImages: ['/previews/sodran.jpg'],
    description:
      'Custom-domain brand and ordering website for Sodran Donut featuring interactive menu browsing and direct Cibet delivery integration.',
  },
];

const STAGING_PROJECTS: ProjectItem[] = [
  {
    title: 'Progress Jobs Portal',
    status: 'Completed Production Build (Awaiting Client Domain Cutover)',
    previewImages: [
      '/previews/progress-home.jpg',
      '/previews/progress-admin.jpg',
      '/previews/progress-employer.jpg',
      '/previews/progress-candidate.jpg',
    ],
    description:
      'Structured recruitment, candidate-to-organization matching, and application pipeline portal with multi-role dashboards and verified profile workflows.',
  },
  {
    title: 'Higher-Education Institutional SIMS',
    status: 'Enterprise Staging / Final Deployment Phase',
    previewImages: [
      '/previews/sims.jpg',
      '/previews/sims-finance.jpg',
      '/previews/sims-student.jpg',
      '/previews/sims-dept.jpg',
    ],
    description:
      'Comprehensive institutional records platform handling verified user identities, enrollment management, longitudinal tracking, and multi-tier reporting.',
  },
  {
    title: 'Peer & Technical Advisory Matching Platform',
    status: 'Completed Pre-Launch Build',
    previewImages: ['/previews/advisory.jpg'],
    description:
      'Role-based scheduling, session matching, and verified directory platform connecting learners and users with mentors and teaching assistants.',
  },
];

function PreviewCarousel({
  title,
  images,
  onOpenModal,
}: {
  title: string;
  images: string[];
  onOpenModal: (index: number) => void;
}) {
  return (
    <div className="group relative aspect-video w-full overflow-hidden border-b border-white/10 bg-black/40">
      <button
        type="button"
        onClick={() => onOpenModal(0)}
        className="h-full w-full text-left"
        aria-label={`Preview ${title}`}
      >
        <img
          src={images[0]}
          alt={`${title} preview`}
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </button>

      <button
        type="button"
        onClick={() => onOpenModal(0)}
        className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#0B0F17]/80 px-2.5 py-1 text-xs font-medium text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100"
      >
        <Expand className="h-3.5 w-3.5" aria-hidden="true" />
        Preview
      </button>
    </div>
  );
}

export default function PortfolioSection() {
  const [activePreview, setActivePreview] = useState<{
    title: string;
    images: string[];
    index: number;
  } | null>(null);

  return (
    <section id="portfolio" className="border-t border-white/10 bg-[#0B0F17] py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">
            Project Portfolio
          </p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:mt-3 sm:text-4xl">
            Live systems &amp; enterprise builds
          </h2>
          <p className="mt-2 text-sm text-slate-400 sm:mt-3 sm:text-base">
            Production platforms operating today alongside completed enterprise deployments.
          </p>
        </div>

        {/* Live Production Platforms */}
        <h3 className="mt-8 text-xs font-semibold tracking-wider text-slate-300 uppercase sm:mt-12 sm:text-sm">
          Live Production Platforms
        </h3>
        <div className="mt-3 grid gap-4 sm:mt-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
          {LIVE_PROJECTS.map((project) => (
            <div
              key={project.title}
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-white/20"
            >
              {project.previewImages && (
                <PreviewCarousel
                  title={project.title}
                  images={project.previewImages}
                  onOpenModal={(index) =>
                    setActivePreview({
                      title: project.title,
                      images: project.previewImages!,
                      index,
                    })
                  }
                />
              )}

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${
                      project.isNda
                        ? 'border-white/15 bg-white/5 text-slate-300'
                        : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300'
                    }`}
                  >
                    {!project.isNda && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                    {project.status}
                  </span>
                  <h4 className="mt-4 text-lg font-semibold text-white">{project.title}</h4>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>
                </div>

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-5 inline-flex w-fit items-center gap-1.5 rounded-full border border-cyan-400/30 bg-cyan-500/15 px-3.5 py-1.5 text-xs font-medium text-cyan-300 transition-colors hover:bg-cyan-500/25"
                  >
                    <span>Visit live site</span>
                    <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Completed & Enterprise Staging */}
        <h3 className="mt-14 text-sm font-semibold tracking-wider text-slate-300 uppercase">
          Completed &amp; Enterprise Staging Systems
        </h3>
        <div className="mt-4 grid gap-6 md:grid-cols-3">
          {STAGING_PROJECTS.map((project) => (
            <div
              key={project.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] transition-colors hover:border-white/20"
            >
              {project.previewImages && (
                <PreviewCarousel
                  title={project.title}
                  images={project.previewImages}
                  onOpenModal={(index) =>
                    setActivePreview({
                      title: project.title,
                      images: project.previewImages!,
                      index,
                    })
                  }
                />
              )}
              <div className="p-6">
                <span className="inline-block rounded-full border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                  {project.status}
                </span>
                <h4 className="mt-4 text-lg font-semibold text-white">{project.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {project.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Preview Lightbox Modal */}
      {activePreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setActivePreview(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activePreview.title} preview`}
        >
          <div
            className="relative w-full max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="max-h-[90vh] overflow-hidden rounded-2xl border border-white/15 bg-[#0B0F17] shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
                <p className="text-sm font-medium text-white">
                  {activePreview.title}
                  {activePreview.images.length > 1 && (
                    <span className="ml-2 text-xs text-slate-400">
                      ({activePreview.index + 1} / {activePreview.images.length})
                    </span>
                  )}
                </p>
                <button
                  type="button"
                  onClick={() => setActivePreview(null)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                  aria-label="Close preview"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="bg-black">
                <img
                  src={activePreview.images[activePreview.index]}
                  alt={activePreview.title}
                  className="max-h-[80vh] w-full object-contain"
                />
              </div>
            </div>

            {activePreview.images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActivePreview((prev) =>
                      prev
                        ? {
                            ...prev,
                            index: (prev.index - 1 + prev.images.length) % prev.images.length,
                          }
                        : null,
                    )
                  }
                  className="absolute top-1/2 left-2 -translate-y-1/2 rounded-full border border-white/20 bg-[#0B0F17]/90 p-2.5 text-white shadow-lg backdrop-blur-md hover:bg-white/15 sm:-left-14"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setActivePreview((prev) =>
                      prev
                        ? {
                            ...prev,
                            index: (prev.index + 1) % prev.images.length,
                          }
                        : null,
                    )
                  }
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full border border-white/20 bg-[#0B0F17]/90 p-2.5 text-white shadow-lg backdrop-blur-md hover:bg-white/15 sm:-right-14"
                  aria-label="Next image"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
