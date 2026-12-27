import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Building2,
  ExternalLink,
  FileText,
  Languages,
  Maximize2,
  MessageCircle,
  Navigation,
  Phone,
  ShieldCheck,
  Table2,
  X,
} from 'lucide-react';
import { GALLERY_ITEMS, PlotStatus, PROJECT_INFO } from '../data/layoutData';
import { LivePlot, LiveProjectSettings } from '../hooks/useTownshipData';
import { CameraAction } from './Masterplan3D';
import { InfoModalTab } from './InfoDrawerModal';
import { LayoutMapExperience } from './LayoutMapExperience';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface HomePageProps {
  lang: Language;
  onToggleLang: () => void;
  plots: LivePlot[];
  counts: { available: number; booked: number; sold: number; total: number };
  settings: LiveProjectSettings;
  isAdmin: boolean;
  isDark: boolean;
  onToggleDark: () => void;
  is3D: boolean;
  onToggle3D: () => void;
  showStatusColors: boolean;
  onToggleStatusColors: () => void;
  statusFilter: 'all' | PlotStatus;
  onChangeStatusFilter: (filter: 'all' | PlotStatus) => void;
  selectedPlotNumber: number | null;
  onSelectPlot: (plot: LivePlot) => void;
  onClearSelection: () => void;
  cameraAction: CameraAction | null;
  onTriggerCamera: (type: CameraAction['type'], plotNumber?: number) => void;
  onOpenInfoTab: (tab: InfoModalTab) => void;
  onOpenAdmin: () => void;
  onOpenLayoutPage: () => void;
}

export function HomePage({
  lang,
  onToggleLang,
  plots,
  counts,
  settings,
  isAdmin,
  isDark,
  onToggleDark,
  is3D,
  onToggle3D,
  showStatusColors,
  onToggleStatusColors,
  statusFilter,
  onChangeStatusFilter,
  selectedPlotNumber,
  onSelectPlot,
  onClearSelection,
  cameraAction,
  onTriggerCamera,
  onOpenInfoTab,
  onOpenAdmin,
  onOpenLayoutPage,
}: HomePageProps) {
  const t = TRANSLATIONS[lang];
  const displayName =
    lang === 'mr' && settings.projectName === 'Datala Greens'
      ? t.projectNameDefault
      : settings.projectName;

  const [galleryCategory, setGalleryCategory] = useState<
    'All' | 'Masterplan' | 'Infrastructure' | 'Amenities'
  >('All');
  const [lightboxItem, setLightboxItem] = useState<(typeof GALLERY_ITEMS)[number] | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleGallery = useMemo(
    () =>
      galleryCategory === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === galleryCategory),
    [galleryCategory]
  );

  const { lat, lng } = PROJECT_INFO.coordinates;
  const gmapsLink = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
  const embedSrc = `https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed`;
  const telHref = `tel:${settings.phoneNumber.replace(/\s+/g, '')}`;
  const waVisitHref = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
    lang === 'mr'
      ? `नमस्कार ${displayName}, मला ${t.khasraShort}, ${t.mouzaCity} येथील भूखंडांची माहिती आणि साईट व्हिजिट बुक करायची आहे.`
      : `Hello ${settings.projectName}, I would like to schedule a site visit and get plot pricing for ${PROJECT_INFO.khasraNo}, ${PROJECT_INFO.mouza}, ${PROJECT_INFO.city}.`
  )}`;
  const waPinHref = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
    lang === 'mr'
      ? `नमस्कार ${displayName}, कृपया ${t.khasraShort}, ${t.mouzaCity} चे गुगल मॅप्स लोकेशन पिन पाठवा.`
      : `Hello ${settings.projectName}, please share the Google Maps location pin for ${PROJECT_INFO.khasraNo}, ${PROJECT_INFO.mouza}, ${PROJECT_INFO.city}.`
  )}`;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#04070f] text-slate-100">
      {/* Sticky Architectural Top Bar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#04070f]/95">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-6 px-4 py-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0"
          >
            {displayName}
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-300">
            <button
              type="button"
              onClick={() => scrollToSection('embedded-map')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.navInteractiveMap}
            </button>
            <button
              type="button"
              onClick={onOpenLayoutPage}
              className="text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap shrink-0"
            >
              {t.navLayoutPage}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('specs')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.navAreaStatement}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('gallery')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.navGallery}
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('location')}
              className="hover:text-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.navLocation}
            </button>
          </nav>

          {/* Zone 3: Language Switcher + Primary Action */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              title={t.langSwitchTitle}
              aria-label={t.langSwitchTitle}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                lang === 'mr'
                  ? 'border-amber-400/45 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                  : 'border-white/15 bg-[#0b1120] text-slate-200 hover:border-amber-400/50 hover:text-white'
              }`}
            >
              <Languages className="h-3.5 w-3.5 text-amber-400" />
              <span>{t.langSwitchLabel}</span>
            </button>

            <button
              type="button"
              onClick={onOpenLayoutPage}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 font-display text-xs font-bold tracking-wide text-white transition-colors hover:bg-emerald-500 whitespace-nowrap shrink-0"
            >
              <span>{t.open3DMap}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="top" className="mx-auto max-w-[1280px] px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left Hero Narrative */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-slate-400">
                <span className="text-emerald-400">{t.khasraShort}</span>
                <span aria-hidden="true">·</span>
                <span>{t.mouzaCity}</span>
                <span aria-hidden="true">·</span>
                <span>{PROJECT_INFO.proposalCode}</span>
              </div>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-white"
                style={{
                  fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)',
                  lineHeight: 1.1,
                  textWrap: 'balance',
                }}
              >
                {t.heroHeadline}
              </h1>

              <p className="mt-5 max-w-[60ch] text-base leading-relaxed text-slate-300">
                {t.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenLayoutPage}
                  className="inline-flex h-12 items-center gap-2 rounded-xl bg-emerald-600 px-6 font-display text-sm font-bold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap"
                >
                  <Maximize2 className="h-4 w-4" />
                  <span>{t.ctaFullScreenLayout}</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection('embedded-map')}
                  className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 bg-[#0b1120] px-5 font-display text-sm font-semibold text-slate-200 transition-colors hover:border-white/30 hover:text-white whitespace-nowrap"
                >
                  <span>{t.ctaExploreBelow}</span>
                  <ArrowDown className="h-4 w-4" />
                </button>

                <a
                  href={waVisitHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-400 hover:text-emerald-300 whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{t.ctaBookSiteVisit}</span>
                </a>
              </div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-5 text-xs text-slate-400">
              <span>{t.heroFootnote1}</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
              <span>{t.heroFootnote2}</span>
              <span className="mx-2 text-slate-600" aria-hidden="true">·</span>
              <span>{t.heroFootnote3}</span>
            </div>
          </div>

          {/* Right Hero Visual */}
          <div className="lg:col-span-6">
            <div className="relative h-[340px] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#0b1120] sm:h-[420px] lg:h-full lg:min-h-[440px]">
              {failedImages['hero'] ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0b1526] to-[#04070f] p-8 text-center">
                  <Building2 className="h-10 w-10 text-emerald-400" />
                  <p className="mt-3 font-display text-lg font-bold text-white">
                    {displayName}
                  </p>
                  <p className="mt-1 text-xs text-slate-400">{t.heroCardKicker}</p>
                </div>
              ) : (
                <img
                  src="/src/assets/images/gallery_aerial_township_1796895718540.jpg"
                  alt={`${displayName} aerial 3D masterplan`}
                  referrerPolicy="no-referrer"
                  onError={() => setFailedImages((p) => ({ ...p, hero: true }))}
                  className="h-full w-full object-cover"
                />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#04070f]/95 via-[#04070f]/55 to-transparent p-5">
                <p className="font-mono text-xs text-emerald-400">{t.heroCardKicker}</p>
                <p className="mt-1 font-display text-base font-semibold text-white">
                  {t.heroCardTitle}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Live Inventory & Spec Strip */}
        <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:grid-cols-4">
          <div className="bg-[#080d19] p-5">
            <p className="text-xs font-medium text-slate-400">{t.kpiLiveInventory}</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-emerald-400">
              {counts.available} {t.kpiAvailable}
            </p>
            <p className="mt-1 text-xs text-slate-400 tabular-nums">
              {counts.booked} {t.kpiBooked} · {counts.sold} {t.kpiSold} · {counts.total}{' '}
              {t.kpiTotal}
            </p>
          </div>
          <div className="bg-[#080d19] p-5">
            <p className="text-xs font-medium text-slate-400">{t.kpiTotalArea}</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-white">
              16,797.51 Sq.m
            </p>
            <p className="mt-1 text-xs text-slate-400 tabular-nums">{t.kpiTotalAreaSub}</p>
          </div>
          <div className="bg-[#080d19] p-5">
            <p className="text-xs font-medium text-slate-400">{t.kpiOpenSpace}</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-white">
              1,682.89 Sq.m
            </p>
            <p className="mt-1 text-xs text-slate-400">{t.kpiOpenSpaceSub}</p>
          </div>
          <div className="bg-[#080d19] p-5">
            <p className="text-xs font-medium text-slate-400">{t.kpiRoads}</p>
            <p className="mt-2 font-display text-2xl font-bold tabular-nums text-white">
              18.0m &amp; 9.0m
            </p>
            <p className="mt-1 text-xs text-slate-400">{t.kpiRoadsSub}</p>
          </div>
        </div>
      </section>

      {/* Embedded Interactive 3D Layout Map Section */}
      <section
        id="embedded-map"
        className="border-t border-white/10 bg-[#050912] py-14 sm:py-18"
      >
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-emerald-400">{t.embeddedKicker}</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t.embeddedTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-slate-400">{t.embeddedDesc}</p>
            </div>

            <button
              type="button"
              onClick={onOpenLayoutPage}
              className="inline-flex h-11 shrink-0 items-center gap-2 rounded-xl border border-emerald-500/40 bg-emerald-500/12 px-4 font-display text-xs font-bold text-emerald-300 transition-colors hover:bg-emerald-500/20 whitespace-nowrap self-start sm:self-auto"
            >
              <Maximize2 className="h-3.5 w-3.5" />
              <span>{t.openDedicatedLayoutPage}</span>
            </button>
          </div>

          <LayoutMapExperience
            mode="embedded"
            lang={lang}
            onToggleLang={onToggleLang}
            plots={plots}
            counts={counts}
            settings={settings}
            isAdmin={isAdmin}
            isDark={isDark}
            onToggleDark={onToggleDark}
            is3D={is3D}
            onToggle3D={onToggle3D}
            showStatusColors={showStatusColors}
            onToggleStatusColors={onToggleStatusColors}
            statusFilter={statusFilter}
            onChangeStatusFilter={onChangeStatusFilter}
            selectedPlotNumber={selectedPlotNumber}
            onSelectPlot={onSelectPlot}
            onClearSelection={onClearSelection}
            cameraAction={cameraAction}
            onTriggerCamera={onTriggerCamera}
            onOpenInfoTab={onOpenInfoTab}
            onOpenAdmin={onOpenAdmin}
            onOpenFullScreenPage={onOpenLayoutPage}
          />
        </div>
      </section>

      {/* Official Area Statement & Sanctioned Infrastructure */}
      <section id="specs" className="border-t border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: Official Area Statement Table */}
            <div className="lg:col-span-6">
              <p className="font-mono text-xs text-emerald-400">{t.areaKicker}</p>
              <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t.areaTitle}
              </h2>
              <p className="mt-2 text-sm text-slate-400">{t.areaDesc}</p>

              <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#080d19]">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-white/8">
                    {t.areaRows.map((row) => (
                      <tr key={row.label} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3.5 text-slate-300">{row.label}</td>
                        <td className="px-4 py-3.5 font-mono font-semibold text-white tabular-nums text-right">
                          {row.value}
                        </td>
                        <td className="hidden sm:table-cell px-4 py-3.5 text-xs text-slate-400 text-right tabular-nums">
                          {row.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenInfoTab('schedule')}
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-[#0b1120] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#131d33] whitespace-nowrap"
                >
                  <Table2 className="h-4 w-4 text-blue-400" />
                  <span>{t.viewAll59Plots}</span>
                </button>
                <a
                  href="/assets/aistudio/DATALA_LAYOUT_286-2-64-65_ON_LINE_b292b0a3.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/15 bg-[#0b1120] px-4 text-xs font-semibold text-slate-200 transition-colors hover:bg-[#131d33] whitespace-nowrap"
                >
                  <FileText className="h-4 w-4 text-amber-400" />
                  <span>{t.originalCadPdf}</span>
                </a>
              </div>
            </div>

            {/* Right: Numbered Editorial Infrastructure Highlights */}
            <div className="lg:col-span-6 lg:pt-8">
              <div className="divide-y divide-white/10 border-y border-white/10">
                {t.infraItems.map((item) => (
                  <div key={item.num} className="flex gap-5 py-6">
                    <span className="font-mono text-sm font-bold text-emerald-400 tabular-nums shrink-0 pt-0.5">
                      {item.num}.
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3D Architectural Render Gallery */}
      <section id="gallery" className="border-t border-white/10 bg-[#050912] py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs text-emerald-400">{t.galleryKicker}</p>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {t.galleryTitle}
              </h2>
            </div>

            {/* Interactive Category Filter Control */}
            <div className="inline-flex items-center gap-1 rounded-xl border border-white/10 bg-[#080d19] p-1 self-start sm:self-auto">
              {(['All', 'Masterplan', 'Infrastructure', 'Amenities'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryCategory(cat)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                    galleryCategory === cat
                      ? 'bg-emerald-600 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.galleryCategories[cat]}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-6">
            {visibleGallery.map((item, idx) => {
              const spanClass =
                visibleGallery.length >= 4 && idx < 2 ? 'md:col-span-3' : 'md:col-span-2';
              const localized =
                t.galleryItems[item.id as keyof typeof t.galleryItems] ?? {
                  title: item.title,
                  badge: item.badge,
                  description: item.description,
                };
              return (
                <article
                  key={item.id}
                  onClick={() => setLightboxItem(item)}
                  className={`group cursor-pointer overflow-hidden rounded-2xl border border-white/10 bg-[#080d19] transition-colors hover:border-emerald-500/40 ${spanClass}`}
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0c1425]">
                    {failedImages[item.id] ? (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                        <Building2 className="h-8 w-8 text-emerald-400" />
                        <p className="mt-2 font-display text-sm font-bold text-white">
                          {localized.title}
                        </p>
                      </div>
                    ) : (
                      <img
                        src={item.image}
                        alt={localized.title}
                        referrerPolicy="no-referrer"
                        onError={() => setFailedImages((p) => ({ ...p, [item.id]: true }))}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                    )}
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-slate-400">
                      <span className="text-emerald-400">
                        {t.galleryCategories[item.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{localized.badge}</span>
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-bold text-white">
                      {localized.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                      {localized.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Site Location & Connectivity */}
      <section id="location" className="border-t border-white/10 py-16 sm:py-20">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="font-mono text-xs text-emerald-400">
                  GPS {lat.toFixed(6)}, {lng.toFixed(6)}
                </p>
                <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {t.locationTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">{t.locationDesc}</p>

                <div className="mt-6 space-y-4 border-y border-white/10 py-5 text-sm">
                  <div>
                    <p className="text-xs text-slate-400">{t.siteSurveyLabel}</p>
                    <p className="mt-0.5 font-medium text-white">
                      {t.khasraShort}, {t.mouzaCity}, {t.state}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">{t.salesOfficeLabel}</p>
                    <p className="mt-0.5 font-medium text-white">{PROJECT_INFO.officeAddress}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">{t.bookingDeskLabel}</p>
                    <p className="mt-0.5 font-mono font-semibold text-emerald-400">
                      {settings.phoneNumber}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={gmapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl bg-emerald-600 px-5 font-display text-xs font-bold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap"
                >
                  <Navigation className="h-4 w-4" />
                  <span>{t.openGoogleMaps}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={waPinHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-[#0b1120] px-4 text-xs font-semibold text-slate-200 transition-colors hover:bg-[#131d33] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  <span>{t.whatsappPin}</span>
                </a>
                <a
                  href={telHref}
                  className="inline-flex h-11 items-center gap-2 rounded-xl border border-white/15 bg-[#0b1120] px-4 text-xs font-semibold text-slate-200 transition-colors hover:bg-[#131d33] whitespace-nowrap"
                >
                  <Phone className="h-4 w-4 text-blue-400" />
                  <span>{t.callNow}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="h-[360px] w-full overflow-hidden rounded-2xl border border-white/12 bg-[#080d19] lg:h-full lg:min-h-[420px]">
                <iframe
                  title={`${displayName} Location Map`}
                  src={embedSrc}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-white/10 bg-[#03060c] py-10">
        <div className="mx-auto flex max-w-[1280px] flex-col justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div>
            <p className="font-display text-base font-bold text-white">{displayName}</p>
            <p className="mt-1 text-xs text-slate-400">
              {t.khasraShort} · {t.mouzaCity}, {t.state}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-400">
            <button
              type="button"
              onClick={onOpenLayoutPage}
              className="text-emerald-400 hover:text-emerald-300 transition-colors whitespace-nowrap"
            >
              {t.footerLayoutPage}
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoTab('schedule')}
              className="hover:text-white transition-colors whitespace-nowrap"
            >
              {t.footerSchedule}
            </button>
            <a
              href={telHref}
              className="hover:text-white transition-colors whitespace-nowrap font-mono"
            >
              {settings.phoneNumber}
            </a>
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors whitespace-nowrap"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
              <span>{isAdmin ? t.footerAdminSignedIn : t.footerAdmin}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal for Gallery */}
      {lightboxItem && (() => {
        const localized =
          t.galleryItems[lightboxItem.id as keyof typeof t.galleryItems] ?? {
            title: lightboxItem.title,
            badge: lightboxItem.badge,
            description: lightboxItem.description,
          };
        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
            onClick={() => setLightboxItem(null)}
            role="dialog"
            aria-modal="true"
          >
            <div
              className="w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#080d19]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5">
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {localized.title}
                  </h3>
                  <p className="font-mono text-xs text-emerald-400">
                    {t.galleryCategories[lightboxItem.category]} · {localized.badge}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setLightboxItem(null)}
                  aria-label="Close image preview"
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/12 text-slate-300 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <img
                src={lightboxItem.image}
                alt={localized.title}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-full object-cover"
              />
              <div className="px-5 py-4 text-sm text-slate-300">{localized.description}</div>
            </div>
          </div>
        );
      })()}
    </div>
  );
}
