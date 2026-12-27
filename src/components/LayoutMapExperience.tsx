import React, { useCallback, useState } from 'react';
import {
  ArrowLeft,
  Compass,
  Image as ImageIcon,
  Languages,
  MapPin,
  Maximize2,
  Minus,
  Moon,
  Phone,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  Sun,
  Table2,
} from 'lucide-react';
import { CameraAction, Masterplan3D } from './Masterplan3D';
import { PlotStatus } from '../data/layoutData';
import { LivePlot, LiveProjectSettings } from '../hooks/useTownshipData';
import { InfoModalTab } from './InfoDrawerModal';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface LayoutMapExperienceProps {
  mode: 'fullscreen' | 'embedded';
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
  onNavigateHome?: () => void;
  onOpenFullScreenPage?: () => void;
}

export function LayoutMapExperience({
  mode,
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
  onNavigateHome,
  onOpenFullScreenPage,
}: LayoutMapExperienceProps) {
  const t = TRANSLATIONS[lang];
  const displayName =
    lang === 'mr' && settings.projectName === 'Datala Greens'
      ? t.projectNameDefault
      : settings.projectName;

  const [searchInput, setSearchInput] = useState('');
  const [searchError, setSearchError] = useState('');
  const [zoomPct, setZoomPct] = useState(100);
  const [azimuthDeg, setAzimuthDeg] = useState(0);

  const handleSearchSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const cleaned = searchInput.trim().replace(/^#/, '');
      if (!cleaned) {
        setSearchError('');
        return;
      }
      const num = Number(cleaned);
      if (!Number.isInteger(num) || num < 1 || num > plots.length) {
        setSearchError(t.searchInvalid);
        return;
      }
      setSearchError('');
      onChangeStatusFilter('all');
      const target = plots.find((p) => p.plotNumber === num);
      if (target) onSelectPlot(target);
      onTriggerCamera('focusPlot', num);
    },
    [searchInput, plots, t.searchInvalid, onChangeStatusFilter, onSelectPlot, onTriggerCamera]
  );

  const handleResetView = useCallback(() => {
    onChangeStatusFilter('all');
    onClearSelection();
    setSearchInput('');
    setSearchError('');
    onTriggerCamera('reset');
  }, [onChangeStatusFilter, onClearSelection, onTriggerCamera]);

  const toggleStatusFilter = useCallback(
    (status: PlotStatus) => {
      if (!showStatusColors) onToggleStatusColors();
      onChangeStatusFilter(statusFilter === status ? 'all' : status);
    },
    [showStatusColors, onToggleStatusColors, onChangeStatusFilter, statusFilter]
  );

  const telHref = `tel:${settings.phoneNumber.replace(/\s+/g, '')}`;
  const isFullscreen = mode === 'fullscreen';

  const shellBg = isDark ? 'bg-[#04070f] text-white' : 'bg-slate-100 text-slate-900';
  const headerBg = isDark ? 'bg-[#060a14] border-white/10' : 'bg-white border-slate-200';
  const iconBtnClass = isDark
    ? 'border-white/12 bg-[#0d1424] text-slate-200 hover:bg-[#152036] hover:text-white'
    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 hover:text-slate-950';
  const hudCardClass = isDark
    ? 'bg-[#060a14]/95 border-white/14 text-white shadow-2xl shadow-black/70'
    : 'bg-white/95 border-slate-200/90 text-slate-900 shadow-lg shadow-slate-900/10';
  const hudBtnClass = isDark
    ? 'bg-[#060a14]/95 border-white/16 text-slate-100 hover:bg-[#111a2e] active:scale-95 shadow-xl shadow-black/60'
    : 'bg-white/95 border-slate-200 text-slate-800 hover:bg-slate-50 active:scale-95 shadow-md shadow-slate-900/10';

  return (
    <div
      className={
        isFullscreen
          ? `flex h-screen w-screen flex-col overflow-hidden ${shellBg}`
          : `flex h-[640px] sm:h-[740px] w-full flex-col overflow-hidden rounded-2xl border ${
              isDark ? 'border-white/12' : 'border-slate-300'
            } ${shellBg}`
      }
    >
      {/* Top Bar */}
      <div className={`shrink-0 border-b ${headerBg} z-20`}>
        <div className="flex items-center justify-between gap-2 px-3 py-2 sm:px-5 sm:py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            {isFullscreen && onNavigateHome && (
              <button
                type="button"
                onClick={onNavigateHome}
                aria-label={t.home}
                className={`flex h-9 shrink-0 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${iconBtnClass}`}
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>{t.home}</span>
              </button>
            )}

            <div className="flex h-9 w-9 shrink-0 flex-col items-center justify-center rounded-xl border border-emerald-400/40 bg-gradient-to-br from-emerald-500/25 via-slate-900 to-black text-center shadow-inner">
              <span className="font-display text-[11px] font-bold leading-none tracking-tight text-white">
                DG
              </span>
              <span className="mt-0.5 font-mono text-[8px] font-bold leading-none tracking-wider text-emerald-400">
                3D
              </span>
            </div>

            <div className="min-w-0">
              {isFullscreen ? (
                <h1 className="truncate font-display text-base font-bold leading-tight tracking-tight sm:text-lg">
                  {displayName}
                </h1>
              ) : (
                <h3 className="truncate font-display text-sm font-bold leading-tight tracking-tight sm:text-base">
                  {displayName} — {t.masterplanSubtitle}
                </h3>
              )}
              <p
                className={`truncate font-mono text-[10px] font-semibold uppercase tracking-[0.12em] ${
                  isDark ? 'text-emerald-400/85' : 'text-emerald-700'
                }`}
              >
                {t.khasraShort} • {t.mouzaCity}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {!isFullscreen && onOpenFullScreenPage && (
              <button
                type="button"
                onClick={onOpenFullScreenPage}
                className="flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-3 font-display text-xs font-bold text-white transition-colors hover:bg-emerald-500 whitespace-nowrap"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t.fullScreenPage}</span>
              </button>
            )}

            {/* Marathi / English Language Switch Button */}
            <button
              type="button"
              onClick={onToggleLang}
              title={t.langSwitchTitle}
              aria-label={t.langSwitchTitle}
              className={`flex h-9 shrink-0 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-bold transition-colors whitespace-nowrap ${
                lang === 'mr'
                  ? 'border-amber-400/40 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25'
                  : iconBtnClass
              }`}
            >
              <Languages className="h-3.5 w-3.5 text-amber-400" />
              <span>{t.langSwitchLabel}</span>
            </button>

            <button
              type="button"
              onClick={onToggleDark}
              title={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label={isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${iconBtnClass}`}
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-amber-400" />
              ) : (
                <Moon className="h-4 w-4 text-slate-700" />
              )}
            </button>

            {isFullscreen && (
              <a
                href={telHref}
                title={`Call ${settings.phoneNumber}`}
                aria-label={`Call ${settings.phoneNumber}`}
                className={`flex h-9 w-9 items-center justify-center rounded-xl border transition-colors ${iconBtnClass}`}
              >
                <Phone className="h-4 w-4 text-emerald-500" />
              </a>
            )}

            <button
              type="button"
              onClick={() => onOpenInfoTab('schedule')}
              title={t.modalScheduleTitle}
              aria-label={t.modalScheduleTitle}
              className={`flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${iconBtnClass}`}
            >
              <Table2 className="h-4 w-4 text-blue-400" />
              <span className="hidden sm:inline">{t.plotSchedule}</span>
            </button>

            {isFullscreen && (
              <button
                type="button"
                onClick={onOpenAdmin}
                title={isAdmin ? t.adminLive : t.admin}
                aria-label={t.admin}
                className={`flex h-9 items-center gap-1.5 rounded-xl border px-2.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  isAdmin
                    ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25'
                    : iconBtnClass
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                <span className="hidden md:inline">{isAdmin ? t.adminLive : t.admin}</span>
              </button>
            )}
          </div>
        </div>

        {/* Numeric Plot Search Bar */}
        <div className="px-3 pb-2.5 sm:px-5">
          <form onSubmit={handleSearchSubmit} className="mx-auto flex max-w-2xl items-center gap-2">
            <div className="relative flex-1">
              <Search
                className={`pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 ${
                  isDark ? 'text-slate-400' : 'text-slate-500'
                }`}
              />
              <input
                type="text"
                inputMode="numeric"
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  if (searchError) setSearchError('');
                }}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className={`h-9 w-full rounded-xl border pl-9 pr-3 font-medium text-sm outline-none transition-colors ${
                  isDark
                    ? 'border-white/14 bg-[#0b1120] text-white placeholder:text-slate-400 focus:border-emerald-500/80'
                    : 'border-slate-300 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:border-emerald-600'
                }`}
              />
            </div>
            <button
              type="submit"
              className="h-9 shrink-0 rounded-xl bg-emerald-600 px-4 font-display text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-emerald-500 active:scale-95 whitespace-nowrap"
            >
              {t.locate}
            </button>
          </form>
          {searchError && (
            <p className="mx-auto mt-1 max-w-2xl text-xs font-medium text-rose-400">
              {searchError}
            </p>
          )}
        </div>
      </div>

      {/* Live 3D WebGL Viewport + Floating HUD */}
      <div className="relative flex-1 overflow-hidden">
        <Masterplan3D
          plots={plots}
          selectedPlotNumber={selectedPlotNumber}
          onSelectPlot={onSelectPlot}
          showStatusColors={showStatusColors}
          statusFilter={statusFilter}
          is3D={is3D}
          isDark={isDark}
          cameraAction={cameraAction}
          onZoomChange={setZoomPct}
          onAzimuthChange={setAzimuthDeg}
        />

        {/* HUD: Top-Left Compass + 3D/2D Toggle */}
        <div className="pointer-events-none absolute left-3 top-3 z-10 flex flex-col gap-2 sm:left-4 sm:top-4">
          <button
            type="button"
            onClick={() => onTriggerCamera('resetNorth')}
            title="Align Camera North"
            aria-label="Reset orientation to North"
            className={`pointer-events-auto relative flex h-11 w-11 items-center justify-center rounded-full border transition-all ${hudBtnClass}`}
          >
            <div
              className="flex flex-col items-center justify-center transition-transform duration-150"
              style={{ transform: `rotate(${-azimuthDeg}deg)` }}
            >
              <span className="text-[9px] font-black leading-none text-rose-500">N</span>
              <Compass className="mt-0.5 h-4 w-4 opacity-85" />
            </div>
          </button>

          <button
            type="button"
            onClick={onToggle3D}
            title={is3D ? 'Switch to 2D Top-Down Plan' : 'Switch to 3D Perspective View'}
            aria-label={is3D ? 'Switch to 2D view' : 'Switch to 3D view'}
            className={`pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full border text-xs font-extrabold tracking-tight transition-all active:scale-95 ${
              is3D
                ? 'border-blue-400/50 bg-blue-600 text-white shadow-lg shadow-blue-950/50 hover:bg-blue-500'
                : `${hudBtnClass} font-bold`
            }`}
          >
            {is3D ? '3D' : '2D'}
          </button>
        </div>

        {/* HUD: Top-Right Emblem Badge */}
        <div className="pointer-events-none absolute right-3 top-3 z-10 sm:right-4 sm:top-4">
          <div
            className={`flex h-11 w-11 flex-col items-center justify-center rounded-full border ${hudCardClass}`}
          >
            <span
              className={`font-display text-[11px] font-bold leading-none ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
            >
              DG
            </span>
            <span className="mt-0.5 font-mono text-[8px] font-bold leading-none tracking-wider text-emerald-500">
              3D
            </span>
          </div>
        </div>

        {/* HUD: Bottom-Left Status Card */}
        <div className="pointer-events-none absolute bottom-3 left-3 z-10 sm:bottom-4 sm:left-4">
          <div
            className={`pointer-events-auto w-[156px] rounded-2xl border p-2.5 sm:w-[176px] sm:p-3 ${hudCardClass}`}
          >
            <div className="flex items-center justify-between border-b border-current/12 pb-2">
              <span
                className={`font-display text-[10px] font-bold uppercase tracking-[0.12em] ${
                  isDark ? 'text-slate-300' : 'text-slate-600'
                }`}
              >
                {t.plotStatus}
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={showStatusColors}
                aria-label="Toggle status color overlay"
                onClick={onToggleStatusColors}
                className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${
                  showStatusColors
                    ? 'bg-emerald-500'
                    : isDark
                    ? 'bg-slate-700'
                    : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${
                    showStatusColors ? 'translate-x-[18px]' : 'translate-x-1'
                  }`}
                />
              </button>
            </div>

            <div className="mt-2 space-y-1 text-xs">
              {(
                [
                  {
                    key: 'available',
                    label: t.statusAvailable,
                    color: 'bg-emerald-500',
                    count: counts.available,
                  },
                  {
                    key: 'booked',
                    label: t.statusBooked,
                    color: 'bg-amber-500',
                    count: counts.booked,
                  },
                  {
                    key: 'sold',
                    label: t.statusSold,
                    color: 'bg-rose-500',
                    count: counts.sold,
                  },
                ] as const
              ).map((item) => {
                const active = statusFilter === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => toggleStatusFilter(item.key)}
                    className={`flex w-full items-center justify-between rounded-lg px-1.5 py-1 text-left transition-colors ${
                      active
                        ? isDark
                          ? 'bg-white/12 font-semibold'
                          : 'bg-slate-200/80 font-semibold'
                        : isDark
                        ? 'hover:bg-white/6'
                        : 'hover:bg-slate-100'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span className={`h-2.5 w-2.5 rounded-sm ${item.color}`} />
                      <span className="text-[11px] sm:text-xs">{item.label}</span>
                    </span>
                    <span className="text-[11px] font-bold tabular-nums sm:text-xs">
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-2 flex items-center justify-between border-t border-current/10 pt-2 text-[11px] font-bold">
              <span className="opacity-70">{t.totalLabel}</span>
              <span className="tabular-nums text-amber-400">{counts.total}</span>
            </div>

            {statusFilter !== 'all' && (
              <button
                type="button"
                onClick={() => onChangeStatusFilter('all')}
                className="mt-1.5 w-full rounded-md bg-blue-500/15 py-1 text-[10px] font-semibold text-blue-400 hover:bg-blue-500/25"
              >
                {t.showAllPlots}
              </button>
            )}
          </div>
        </div>

        {/* HUD: Bottom-Center GALLERY & LOCATION Actions */}
        <div className="pointer-events-none absolute bottom-3 left-1/2 z-10 -translate-x-1/2 sm:bottom-4">
          <div className="pointer-events-auto flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenInfoTab('gallery')}
              className={`flex h-10 items-center gap-2 rounded-2xl border px-3.5 text-xs font-bold uppercase tracking-wider transition-all sm:px-4 whitespace-nowrap ${hudBtnClass}`}
            >
              <ImageIcon className="h-4 w-4 text-amber-400" />
              <span>{t.galleryBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoTab('location')}
              className={`flex h-10 items-center gap-2 rounded-2xl border px-3.5 text-xs font-bold uppercase tracking-wider transition-all sm:px-4 whitespace-nowrap ${hudBtnClass}`}
            >
              <MapPin className="h-4 w-4 text-rose-400" />
              <span>{t.locationBtn}</span>
            </button>
          </div>
        </div>

        {/* HUD: Bottom-Right Zoom & Reset Controls */}
        <div className="pointer-events-none absolute bottom-3 right-3 z-10 flex flex-col items-center gap-1.5 sm:bottom-4 sm:right-4">
          <button
            type="button"
            onClick={() => onTriggerCamera('zoomIn')}
            title="Zoom In"
            aria-label="Zoom In"
            className={`pointer-events-auto flex h-9 w-9 items-center justify-center rounded-xl border transition-all ${hudBtnClass}`}
          >
            <Plus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => onTriggerCamera('zoomOut')}
            title="Zoom Out"
            aria-label="Zoom Out"
            className={`pointer-events-auto flex h-9 w-9 items-center justify-center rounded-xl border transition-all ${hudBtnClass}`}
          >
            <Minus className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleResetView}
            title="Reset Camera & Filters"
            aria-label="Reset camera view"
            className={`pointer-events-auto flex h-9 w-9 flex-col items-center justify-center rounded-xl border text-[9px] font-extrabold tracking-tight transition-all ${hudBtnClass}`}
          >
            <RotateCcw className="h-3 w-3" />
            <span className="leading-none">RST</span>
          </button>
          <div
            className={`pointer-events-auto rounded-lg border px-2 py-0.5 text-[10px] font-bold tabular-nums ${hudCardClass}`}
          >
            {zoomPct}%
          </div>
        </div>
      </div>
    </div>
  );
}
