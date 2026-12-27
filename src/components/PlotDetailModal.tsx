import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Compass,
  MessageCircle,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { LivePlot, LiveProjectSettings } from '../hooks/useTownshipData';
import { PROJECT_INFO } from '../data/layoutData';
import {
  Language,
  translateFacing,
  translatePlotType,
  TRANSLATIONS,
} from '../i18n/translations';

interface PlotDetailModalProps {
  lang: Language;
  plot: LivePlot | null;
  settings: LiveProjectSettings;
  onClose: () => void;
  onSubmitInquiry: (
    buyerName: string,
    buyerPhone: string,
    plotNumber: number,
    message: string
  ) => Promise<void>;
}

function formatINR(amount: number, lang: Language): string {
  if (amount >= 10000000) {
    return `₹${(amount / 10000000).toFixed(2)} ${lang === 'mr' ? 'कोटी' : 'Cr'}`;
  }
  if (amount >= 100000) {
    return `₹${(amount / 100000).toFixed(2)} ${lang === 'mr' ? 'लाख' : 'Lakh'}`;
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

function FacingDirectionIcon({ facing }: { facing: string }) {
  const lower = facing.toLowerCase();
  if (lower.includes('north') && !lower.includes('corner')) return <ArrowUp className="w-3.5 h-3.5" />;
  if (lower.includes('south') && !lower.includes('corner')) return <ArrowDown className="w-3.5 h-3.5" />;
  if (lower.includes('east') && !lower.includes('corner')) return <ArrowRight className="w-3.5 h-3.5" />;
  if (lower.includes('west') && !lower.includes('corner')) return <ArrowLeft className="w-3.5 h-3.5" />;
  return <Compass className="w-3.5 h-3.5" />;
}

export function PlotDetailModal({
  lang,
  plot,
  settings,
  onClose,
  onSubmitInquiry,
}: PlotDetailModalProps) {
  const t = TRANSLATIONS[lang];
  const displayName =
    lang === 'mr' && settings.projectName === 'Datala Greens'
      ? t.projectNameDefault
      : settings.projectName;

  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  useEffect(() => {
    setShowCallbackForm(false);
    setSubmitted(false);
    setFormError('');
    if (plot) {
      setMessage(
        lang === 'mr'
          ? `भूखंड क्र. #${plot.plotNumber} (${plot.netAreaSqM.toFixed(2)} चौ.मी.) बद्दल माहिती व दरपत्रक हवे आहे.`
          : `Interested in Plot #${plot.plotNumber} (${plot.netAreaSqM.toFixed(2)} Sq.m). Please share payment schedule.`
      );
    }
  }, [plot, lang]);

  useEffect(() => {
    if (!plot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [plot, onClose]);

  if (!plot) return null;

  const statusColors = {
    available: {
      text: 'text-emerald-400',
      stroke: '#22c55e',
      fill: 'rgba(34, 197, 94, 0.12)',
      label: t.statusAvailable,
    },
    booked: {
      text: 'text-amber-400',
      stroke: '#f59e0b',
      fill: 'rgba(245, 158, 11, 0.12)',
      label: t.statusBooked,
    },
    sold: {
      text: 'text-rose-400',
      stroke: '#ef4444',
      fill: 'rgba(239, 68, 68, 0.12)',
      label: t.statusSold,
    },
  }[plot.status];

  const facingLabel = translateFacing(plot.facing, lang);
  const plotTypeLabel = translatePlotType(plot.plotType, lang);

  const totalPrice = Math.round(plot.areaSqFt * plot.ratePerSqFt);
  const waText = encodeURIComponent(
    lang === 'mr'
      ? `नमस्कार ${displayName}, मला ${t.khasraShort}, ${t.mouzaCity} येथील भूखंड क्र. #${plot.plotNumber} (${plot.netAreaSqM.toFixed(2)} चौ.मी. / ${plot.areaSqFt.toFixed(0)} चौ.फूट, ${plot.dimensions}) बद्दल बुकिंग माहिती हवी आहे.`
      : `Hello ${settings.projectName}, I am interested in Plot #${plot.plotNumber} (${plot.netAreaSqM.toFixed(2)} Sq.m / ${plot.areaSqFt.toFixed(0)} Sq.ft, ${plot.dimensions}, ${plot.facing}) at ${PROJECT_INFO.khasraNo}, Mouza Datala, Chandrapur. Please share booking details.`
  );
  const waHref = `https://wa.me/${settings.whatsappNumber}?text=${waText}`;
  const telHref = `tel:${settings.phoneNumber.replace(/\s+/g, '')}`;

  const maxDim = Math.max(plot.widthM, plot.depthM, 1);
  const boxW = Math.max(96, Math.round((plot.widthM / maxDim) * 190));
  const boxH = Math.max(66, Math.round((plot.depthM / maxDim) * 124));

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    setSubmitting(true);
    try {
      await onSubmitInquiry(buyerName, buyerPhone, plot.plotNumber, message);
      setSubmitted(true);
      setBuyerName('');
      setBuyerPhone('');
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Unable to submit request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 p-0 sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="plot-modal-title"
    >
      <div
        className="w-full sm:max-w-[440px] max-h-[92vh] overflow-y-auto rounded-t-2xl sm:rounded-2xl bg-[#0f1526] border border-slate-800/90 text-slate-100 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 pt-5 pb-4 bg-[#0f1526] border-b border-slate-800/70">
          <div>
            <div className="flex items-center gap-2 text-xs font-medium tracking-wide">
              <span className={statusColors.text}>{statusColors.label}</span>
              <span className="text-slate-600" aria-hidden="true">·</span>
              <span className="text-slate-400">{plotTypeLabel}</span>
              {plot.isCorner && (
                <>
                  <span className="text-slate-600" aria-hidden="true">·</span>
                  <span className="text-orange-400">{t.cornerPlot}</span>
                </>
              )}
            </div>
            <h2
              id="plot-modal-title"
              className="mt-1 font-display text-2xl sm:text-3xl font-bold tracking-tight text-white tabular-nums"
            >
              {t.plotHash}
              {plot.plotNumber}
            </h2>
            <p className="mt-0.5 text-xs text-slate-400">
              {displayName} · {t.mouzaCity}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close plot details"
            className="w-10 h-10 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white flex items-center justify-center transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-5 space-y-5">
          {/* Proportional Architectural Plot Blueprint Diagram */}
          <div className="rounded-xl bg-[#090d18] border border-slate-800/80 p-5 flex flex-col items-center justify-center">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate-400 tabular-nums [writing-mode:vertical-rl] rotate-180">
                {plot.depthM.toFixed(2)} m
              </span>
              <div
                style={{
                  width: `${boxW}px`,
                  height: `${boxH}px`,
                  borderColor: statusColors.stroke,
                  backgroundColor: statusColors.fill,
                }}
                className="rounded-md border-2 flex flex-col items-center justify-center px-2 text-center transition-colors"
              >
                <span className={`font-display text-2xl font-bold tabular-nums ${statusColors.text}`}>
                  {plot.plotNumber}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium text-slate-300">
                  <FacingDirectionIcon facing={plot.facing} />
                  {facingLabel}
                </span>
              </div>
            </div>
            <span className="mt-2 font-mono text-xs text-slate-400 tabular-nums">
              {plot.widthM.toFixed(2)} m · {plot.frontRoadWidthM}m {t.roadFrontage}
            </span>
          </div>

          {/* Specification Table */}
          <div className="divide-y divide-slate-800/80 text-sm">
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">{t.netPlotArea}</span>
              <span className="font-mono font-semibold text-indigo-300 tabular-nums">
                {plot.netAreaSqM.toFixed(3)} m²
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">{t.areaSqYards}</span>
              <span className="font-mono font-medium text-slate-100 tabular-nums">
                {plot.areaSqYd.toLocaleString('en-IN', { maximumFractionDigits: 1 })} Sq.Yrd
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">{t.areaSqFeet}</span>
              <span className="font-mono font-medium text-slate-100 tabular-nums">
                {plot.areaSqFt.toLocaleString('en-IN', { maximumFractionDigits: 1 })} Sq.Ft
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">{t.dimensions}</span>
              <span className="font-mono font-medium text-slate-100 tabular-nums">
                {plot.dimensions}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">{t.frontRoadWidth}</span>
              <span className="font-mono font-medium text-slate-100 tabular-nums">
                {plot.frontRoadWidthM}.00 m {t.wideRoad}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">{t.facing}</span>
              <span className="inline-flex items-center gap-1.5 font-medium text-slate-100">
                <FacingDirectionIcon facing={plot.facing} />
                {facingLabel}
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">{t.permissibleBua}</span>
              <span className="font-mono font-medium text-slate-200 tabular-nums">
                {plot.buaSqM.toFixed(2)} Sq.m
              </span>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">{t.estimatedValue}</span>
              <div className="text-right">
                <div className="font-mono font-semibold text-white tabular-nums">
                  {formatINR(totalPrice, lang)}
                </div>
                <div className="font-mono text-[11px] text-slate-400 tabular-nums">
                  ₹{plot.ratePerSqFt.toLocaleString('en-IN')} / Sq.Ft
                </div>
              </div>
            </div>
            <div className="py-2.5 flex items-center justify-between gap-4">
              <span className="text-xs font-medium text-slate-400">{t.liveStatus}</span>
              <span className={`font-semibold ${statusColors.text}`}>{statusColors.label}</span>
            </div>
          </div>

          {plot.notes && (
            <p className="text-xs text-slate-300 bg-slate-900/80 border border-slate-800 rounded-lg px-3.5 py-2.5 leading-relaxed">
              {plot.notes}
            </p>
          )}

          {/* Direct Booking CTAs */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-slate-950 font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              {t.whatsapp}
            </a>
            <a
              href={telHref}
              className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4 shrink-0" />
              {t.callNow}
            </a>
          </div>

          {/* Site Visit Callback Request */}
          <div className="pt-1 border-t border-slate-800/80">
            {!showCallbackForm ? (
              <button
                type="button"
                onClick={() => setShowCallbackForm(true)}
                className="w-full py-2.5 text-xs font-medium text-slate-300 hover:text-orange-400 transition-colors"
              >
                {t.scheduleVisitPrompt}
                {plot.plotNumber}
              </button>
            ) : submitted ? (
              <div className="flex items-center gap-2.5 text-emerald-400 text-sm py-2">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>{t.requestReceived}</span>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    placeholder={t.yourName}
                    value={buyerName}
                    onChange={(e) => setBuyerName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090d18] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500"
                  />
                  <input
                    type="tel"
                    required
                    minLength={8}
                    maxLength={20}
                    placeholder={t.phoneOrWhatsapp}
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg bg-[#090d18] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500"
                  />
                </div>
                <textarea
                  rows={2}
                  maxLength={400}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.optionalMessage}
                  className="w-full px-3 py-2 rounded-lg bg-[#090d18] border border-slate-700 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-orange-500 resize-none"
                />
                {formError && <p className="text-xs text-rose-400">{formError}</p>}
                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowCallbackForm(false)}
                    className="px-3 py-2 text-xs text-slate-400 hover:text-slate-200"
                  >
                    {t.cancel}
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white text-xs font-semibold transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {submitting ? t.sending : t.sendRequest}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
