import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  MapPin,
  Maximize2,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Table2,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, PlotStatus, PROJECT_INFO } from '../data/layoutData';
import { LivePlot, LiveProjectSettings } from '../hooks/useTownshipData';
import { Language, translateFacing, TRANSLATIONS } from '../i18n/translations';

export type InfoModalTab = 'gallery' | 'location' | 'schedule' | null;

interface InfoDrawerModalProps {
  lang: Language;
  tab: InfoModalTab;
  plots: LivePlot[];
  settings: LiveProjectSettings;
  onClose: () => void;
  onSelectPlotNumber: (plotNumber: number) => void;
}

export function InfoDrawerModal({
  lang,
  tab,
  plots,
  settings,
  onClose,
  onSelectPlotNumber,
}: InfoDrawerModalProps) {
  const t = TRANSLATIONS[lang];
  const displayName =
    lang === 'mr' && settings.projectName === 'Datala Greens'
      ? t.projectNameDefault
      : settings.projectName;

  const [galleryCategory, setGalleryCategory] = useState<
    'All' | 'Masterplan' | 'Infrastructure' | 'Amenities'
  >('All');
  const [lightboxImage, setLightboxImage] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);
  const [scheduleSearch, setScheduleSearch] = useState('');
  const [scheduleStatus, setScheduleStatus] = useState<'all' | PlotStatus>('all');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleGallery = useMemo(
    () =>
      galleryCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === galleryCategory),
    [galleryCategory]
  );

  const visibleSchedule = useMemo(() => {
    const q = scheduleSearch.trim().replace(/\D/g, '');
    return plots.filter((p) => {
      const okStatus = scheduleStatus === 'all' || p.status === scheduleStatus;
      const okSearch = !q || String(p.plotNumber).includes(q);
      return okStatus && okSearch;
    });
  }, [plots, scheduleSearch, scheduleStatus]);

  if (!tab) return null;

  const { lat, lng } = PROJECT_INFO.coordinates;
  const gmapsLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  const embedSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
  const waPinHref = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
    lang === 'mr'
      ? `नमस्कार ${displayName}, कृपया ${t.khasraShort}, ${t.mouzaCity} साठी गुगल मॅप्स पिन व साईट व्हिजिट तपशील पाठवा.`
      : `Hello! Please share the Google Maps pin and site visit details for ${settings.projectName} (${PROJECT_INFO.khasraNo}, ${PROJECT_INFO.mouza}, ${PROJECT_INFO.city}).`
  )}`;
  const telHref = `tel:${settings.phoneNumber.replace(/\s+/g, '')}`;

  const statusText = (s: 'all' | PlotStatus) => {
    if (s === 'all') return t.statusAll;
    if (s === 'available') return t.statusAvailable;
    if (s === 'booked') return t.statusBooked;
    return t.statusSold;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-2 sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-white/12 bg-[#0d1322] text-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            {tab === 'gallery' && <ImageIcon className="h-5 w-5 text-amber-400 shrink-0" />}
            {tab === 'location' && <MapPin className="h-5 w-5 text-rose-400 shrink-0" />}
            {tab === 'schedule' && <Table2 className="h-5 w-5 text-blue-400 shrink-0" />}
            <div>
              <h2 className="font-display text-lg font-bold tracking-tight">
                {tab === 'gallery' && t.modalGalleryTitle}
                {tab === 'location' && t.modalLocationTitle}
                {tab === 'schedule' && t.modalScheduleTitle}
              </h2>
              <p className="text-xs text-slate-400">
                {t.khasraShort}, {t.mouzaCity}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:bg-white/15 hover:text-white shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5">
          {/* GALLERY TAB */}
          {tab === 'gallery' && (
            <div>
              <div className="mb-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {(['All', 'Masterplan', 'Infrastructure', 'Amenities'] as const).map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGalleryCategory(cat)}
                    className={`shrink-0 rounded-xl px-4 py-1.5 text-xs font-semibold transition whitespace-nowrap ${
                      galleryCategory === cat
                        ? 'bg-emerald-600 text-white'
                        : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                    }`}
                  >
                    {t.galleryCategories[cat]}
                  </button>
                ))}
              </div>

              <div className="grid gap-4">
                {visibleGallery.map((item) => {
                  const localized =
                    t.galleryItems[item.id as keyof typeof t.galleryItems] ?? {
                      title: item.title,
                      badge: item.badge,
                      description: item.description,
                    };
                  return (
                    <div
                      key={item.id}
                      onClick={() => setLightboxImage(item)}
                      className="group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#080c17] transition hover:border-emerald-500/40"
                    >
                      <div className="relative aspect-[16/9] overflow-hidden bg-slate-900">
                        {!failedImages[item.id] ? (
                          <img
                            src={item.image}
                            alt={localized.title}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                            }
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full w-full items-center justify-center bg-slate-900 text-sm text-slate-400">
                            {localized.title}
                          </div>
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
                        <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-lg bg-black/55 text-white opacity-0 transition group-hover:opacity-100">
                          <Maximize2 className="h-4 w-4" />
                        </div>
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs">
                          <span className="font-semibold text-amber-300">{localized.badge}</span>
                          <span className="text-slate-300">
                            {t.galleryCategories[item.category]}
                          </span>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-display text-base font-bold text-white">
                          {localized.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-300">
                          {localized.description}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-3 text-[11px] text-slate-300">
                          {item.specs.map((spec) => (
                            <span key={spec} className="inline-flex items-center gap-1">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                              {spec}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* LOCATION TAB */}
          {tab === 'location' && (
            <div className="space-y-4">
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#080c17]">
                <iframe
                  title={`${displayName} Site Map`}
                  src={embedSrc}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-56 w-full border-0"
                />
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 px-4 py-3 text-xs">
                  <span className="font-mono text-slate-300 tabular-nums">
                    GPS: {lat.toFixed(6)}° N, {lng.toFixed(6)}° E
                  </span>
                  <a
                    href={gmapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-blue-400 hover:text-blue-300"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    {t.openGoogleMaps}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-[#080c17] p-4">
                <div className="text-xs font-semibold text-amber-400">
                  {t.sanctionedStatement}
                </div>
                <h3 className="mt-1 font-display text-base font-bold">
                  {t.khasraShort} — {t.mouzaCity}
                </h3>
                <div className="mt-3 grid grid-cols-2 gap-3 text-xs sm:grid-cols-4">
                  <div className="rounded-xl bg-white/5 p-3">
                    <div className="text-slate-400">{t.totalLand}</div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-white tabular-nums">
                      16,797.51 m²
                    </div>
                    <div className="text-[11px] text-slate-400">1.68 Ha</div>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3">
                    <div className="text-slate-400">{t.plotableArea}</div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-emerald-400 tabular-nums">
                      11,981.95 m²
                    </div>
                    <div className="text-[11px] text-slate-400">59</div>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3">
                    <div className="text-slate-400">{t.openSpace}</div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-emerald-300 tabular-nums">
                      1,682.89 m²
                    </div>
                    <div className="text-[11px] text-slate-400">46.3 × 34.4 m</div>
                  </div>
                  <div className="rounded-xl bg-white/5 p-3">
                    <div className="text-slate-400">{t.internalRoads}</div>
                    <div className="mt-0.5 font-mono text-sm font-bold text-white tabular-nums">
                      3,132.67 m²
                    </div>
                    <div className="text-[11px] text-slate-400">18m &amp; 9m</div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-300 space-y-1.5">
                <div className="text-sm font-semibold text-white mb-2">
                  {t.surroundingBoundaries}
                </div>
                <p>
                  <strong className="text-white">{t.westLabel}:</strong> 18.000m Wide Main Approach Road
                </p>
                <p>
                  <strong className="text-white">{t.northLabel}:</strong> KH. NO. 281 &amp; KH. NO. 285
                </p>
                <p>
                  <strong className="text-white">{t.eastLabel}:</strong> Sanctioned Layout of KH. NO. 286/2 Pt.
                </p>
                <p>
                  <strong className="text-white">{t.southLabel}:</strong> KH. NO. 287 &amp; 9.00m Connecting Road
                </p>
                <p className="pt-1 text-slate-400">
                  <strong className="text-slate-200">{t.officeLabel}:</strong> {PROJECT_INFO.officeAddress}
                </p>
              </div>

              <a
                href="/assets/aistudio/DATALA_LAYOUT_286-2-64-65_ON_LINE_b292b0a3.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/5 px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:bg-white/10"
              >
                <FileText className="h-4 w-4 text-amber-400" />
                {t.viewOriginalPdf}
              </a>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={waPinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  {t.requestSitePin}
                </a>
                <a
                  href={telHref}
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-blue-500"
                >
                  <Phone className="h-4 w-4" />
                  {t.callSiteOffice}
                </a>
              </div>
            </div>
          )}

          {/* SCHEDULE OF PLOT AREAS TAB */}
          {tab === 'schedule' && (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#080c17] px-3 py-2 w-52">
                  <Search className="h-3.5 w-3.5 text-slate-400" />
                  <input
                    type="text"
                    inputMode="numeric"
                    value={scheduleSearch}
                    onChange={(e) => setScheduleSearch(e.target.value)}
                    placeholder={t.filterPlotPlaceholder}
                    className="w-full bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none"
                  />
                </div>
                <div className="flex items-center gap-1">
                  {(['all', 'available', 'booked', 'sold'] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setScheduleStatus(st)}
                      className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                        scheduleStatus === st
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {statusText(st)}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-[11px] text-slate-400">{t.scheduleHint}</p>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-white/10 text-[11px] text-slate-400">
                      <th className="py-2 pr-2 font-semibold">{t.colPlot}</th>
                      <th className="py-2 pr-2 font-semibold">{t.colAreaSqM}</th>
                      <th className="py-2 pr-2 font-semibold">{t.colAreaSqFt}</th>
                      <th className="py-2 pr-2 font-semibold">{t.colDimensions}</th>
                      <th className="py-2 pr-2 font-semibold">{t.colRoad}</th>
                      <th className="py-2 pr-2 font-semibold">{t.colFacing}</th>
                      <th className="py-2 font-semibold">{t.colStatus}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/8">
                    {visibleSchedule.map((p) => (
                      <tr
                        key={p.id}
                        onClick={() => {
                          onSelectPlotNumber(p.plotNumber);
                          onClose();
                        }}
                        className="cursor-pointer transition hover:bg-white/8"
                      >
                        <td className="py-2.5 pr-2 font-bold text-white tabular-nums">
                          #{p.plotNumber}
                        </td>
                        <td className="py-2.5 pr-2 font-mono text-indigo-300 tabular-nums">
                          {p.netAreaSqM.toFixed(2)}
                        </td>
                        <td className="py-2.5 pr-2 font-mono text-slate-300 tabular-nums">
                          {p.areaSqFt.toFixed(1)}
                        </td>
                        <td className="py-2.5 pr-2 font-mono text-slate-300 tabular-nums">
                          {p.dimensions}
                        </td>
                        <td className="py-2.5 pr-2 font-mono text-slate-300 tabular-nums">
                          {p.frontRoadWidthM}m
                        </td>
                        <td className="py-2.5 pr-2 text-slate-300">
                          {translateFacing(p.facing, lang)}
                        </td>
                        <td className="py-2.5">
                          <span
                            className={`text-[11px] font-bold ${
                              p.status === 'available'
                                ? 'text-emerald-400'
                                : p.status === 'booked'
                                ? 'text-amber-400'
                                : 'text-rose-400'
                            }`}
                          >
                            {statusText(p.status)}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Fullscreen Image Lightbox */}
      {lightboxImage && (() => {
        const localized =
          t.galleryItems[lightboxImage.id as keyof typeof t.galleryItems] ?? {
            title: lightboxImage.title,
            badge: lightboxImage.badge,
            description: lightboxImage.description,
          };
        return (
          <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/92 p-4"
            onClick={() => setLightboxImage(null)}
          >
            <div
              className="max-w-4xl w-full overflow-hidden rounded-2xl border border-white/15 bg-[#0d1322]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
                <div>
                  <h3 className="font-display text-sm font-bold text-white">
                    {localized.title}
                  </h3>
                  <p className="text-xs text-slate-400">{localized.badge}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxImage(null)}
                  aria-label="Close fullscreen photo"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={lightboxImage.image}
                alt={localized.title}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] w-full bg-black object-contain"
              />
            </div>
          </div>
        );
      })()}
    </div>
  );
}
