import React, { useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  Check,
  Inbox,
  KeyRound,
  LogOut,
  RefreshCw,
  Save,
  Search,
  Settings,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { signInAdminWithGoogle, signOutAdmin } from '../firebase';
import { PlotStatus } from '../data/layoutData';
import {
  LivePlot,
  LiveProjectSettings,
  SiteInquiryItem,
} from '../hooks/useTownshipData';

interface AdminPortalModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  isAdmin: boolean;
  plots: LivePlot[];
  settings: LiveProjectSettings;
  inquiries: SiteInquiryItem[];
  loadingInquiries: boolean;
  onUpdatePlot: (
    plotNumber: number,
    status: PlotStatus,
    ratePerSqFt: number,
    notes: string
  ) => Promise<void>;
  onUpdateSettings: (next: LiveProjectSettings) => Promise<void>;
  onLoadInquiries: () => Promise<void>;
  onRemoveInquiry: (id: string) => Promise<void>;
}

export function AdminPortalModal({
  open,
  onClose,
  user,
  isAdmin,
  plots,
  settings,
  inquiries,
  loadingInquiries,
  onUpdatePlot,
  onUpdateSettings,
  onLoadInquiries,
  onRemoveInquiry,
}: AdminPortalModalProps) {
  const [tab, setTab] = useState<'inventory' | 'inquiries' | 'settings'>('inventory');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | PlotStatus>('all');
  const [savingPlot, setSavingPlot] = useState<number | null>(null);
  const [rateDrafts, setRateDrafts] = useState<Record<number, string>>({});
  const [toast, setToast] = useState('');
  const [authError, setAuthError] = useState('');
  const [signingIn, setSigningIn] = useState(false);

  // Project settings form
  const [projectName, setProjectName] = useState(settings.projectName);
  const [whatsappNumber, setWhatsappNumber] = useState(settings.whatsappNumber);
  const [phoneNumber, setPhoneNumber] = useState(settings.phoneNumber);
  const [savingSettings, setSavingSettings] = useState(false);

  useEffect(() => {
    setProjectName(settings.projectName);
    setWhatsappNumber(settings.whatsappNumber);
    setPhoneNumber(settings.phoneNumber);
  }, [settings]);

  useEffect(() => {
    if (open && isAdmin && tab === 'inquiries') {
      void onLoadInquiries();
    }
  }, [open, isAdmin, tab, onLoadInquiries]);

  if (!open) return null;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2600);
  };

  const handleLogin = async () => {
    if (signingIn) return;
    setAuthError('');
    setSigningIn(true);
    try {
      await signInAdminWithGoogle();
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Google sign-in failed.';
      if (
        msg.includes('popup-closed-by-user') ||
        msg.includes('cancelled-popup-request') ||
        msg.includes('Pending promise was never set')
      ) {
        setAuthError('Sign-in popup was closed before completing. Please click Continue with Google again.');
      } else if (msg.includes('popup-blocked')) {
        setAuthError('Browser blocked the sign-in popup. Please allow popups for this site and try again.');
      } else {
        setAuthError(msg);
      }
    } finally {
      setSigningIn(false);
    }
  };

  const handleQuickStatusChange = async (plot: LivePlot, nextStatus: PlotStatus) => {
    setSavingPlot(plot.plotNumber);
    try {
      const rateVal = Number(rateDrafts[plot.plotNumber] ?? plot.ratePerSqFt) || plot.ratePerSqFt;
      await onUpdatePlot(plot.plotNumber, nextStatus, rateVal, plot.notes);
      showToast(`Plot #${plot.plotNumber} updated to ${nextStatus.toUpperCase()}`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Update failed.');
    } finally {
      setSavingPlot(null);
    }
  };

  const handleSaveRate = async (plot: LivePlot) => {
    const raw = rateDrafts[plot.plotNumber];
    if (raw === undefined) return;
    const rateVal = Number(raw);
    if (Number.isNaN(rateVal) || rateVal < 100 || rateVal > 50000) {
      showToast('Rate must be between ₹100 and ₹50,000 / Sq.Ft');
      return;
    }
    setSavingPlot(plot.plotNumber);
    try {
      await onUpdatePlot(plot.plotNumber, plot.status, rateVal, plot.notes);
      showToast(`Plot #${plot.plotNumber} rate saved (₹${rateVal}/Sq.Ft)`);
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Failed to save rate.');
    } finally {
      setSavingPlot(null);
    }
  };

  const handleSettingsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      await onUpdateSettings({ projectName, whatsappNumber, phoneNumber });
      showToast('Project contact settings saved live.');
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to save settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const filteredPlots = plots.filter((p) => {
    const matchStatus = statusFilter === 'all' || p.status === statusFilter;
    const matchSearch =
      !search.trim() || String(p.plotNumber).includes(search.trim().replace(/\D/g, ''));
    return matchStatus && matchSearch;
  });

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-3 sm:p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-2xl bg-[#0f1526] border border-slate-800 text-slate-100 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-800 bg-[#0b101d]">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-orange-400 shrink-0" />
            <div>
              <h2 id="admin-modal-title" className="font-display text-lg font-bold text-white">
                Developer Live Inventory Console
              </h2>
              <p className="text-xs text-slate-400">
                Changes sync instantly to all customer links in real time
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={() => void signOutAdmin()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close admin panel"
              className="w-9 h-9 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Auth Gate */}
        {!user || !isAdmin ? (
          <div className="p-8 sm:p-12 flex flex-col items-center text-center space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-orange-500/15 border border-orange-500/30 flex items-center justify-center text-orange-400">
              <KeyRound className="w-7 h-7" />
            </div>
            <h3 className="font-display text-xl font-bold text-white">
              Admin Sign-In Required
            </h3>
            <p className="max-w-md text-sm text-slate-400 leading-relaxed">
              Sign in with your authorized Google account to update live plot statuses (Available,
              Booked, Sold), adjust Sq.Ft pricing, and view buyer site-visit requests.
            </p>
            {user && !isAdmin && (
              <p className="text-xs text-rose-400 bg-rose-500/10 border border-rose-500/30 rounded-lg px-3.5 py-2">
                Signed in as {user.email}, which does not have admin access to this layout.
              </p>
            )}
            {authError && <p className="text-xs text-rose-400">{authError}</p>}
            <button
              type="button"
              disabled={signingIn}
              onClick={handleLogin}
              className="px-6 py-3 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-60 disabled:cursor-not-allowed text-white text-sm font-semibold transition-colors"
            >
              {signingIn ? 'Opening Google Sign-In...' : 'Continue with Google'}
            </button>
          </div>
        ) : (
          <>
            {/* Admin Tabs */}
            <div className="flex items-center justify-between gap-4 px-6 py-3 border-b border-slate-800 bg-[#12192d]">
              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#0b101d] border border-slate-800">
                <button
                  type="button"
                  onClick={() => setTab('inventory')}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    tab === 'inventory'
                      ? 'bg-orange-500 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  59 Plots Inventory
                </button>
                <button
                  type="button"
                  onClick={() => setTab('inquiries')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    tab === 'inquiries'
                      ? 'bg-orange-500 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Inbox className="w-3.5 h-3.5" />
                  Buyer Inquiries
                </button>
                <button
                  type="button"
                  onClick={() => setTab('settings')}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    tab === 'settings'
                      ? 'bg-orange-500 text-white'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Settings className="w-3.5 h-3.5" />
                  Contact Settings
                </button>
              </div>

              {toast && (
                <div className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-400">
                  <Check className="w-4 h-4" />
                  {toast}
                </div>
              )}
            </div>

            {/* Tab 1: Plot Inventory */}
            {tab === 'inventory' && (
              <div className="flex-1 flex flex-col overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-3.5 border-b border-slate-800/80">
                  <div className="flex items-center gap-2 bg-[#090d18] border border-slate-800 rounded-xl px-3 py-2 w-60">
                    <Search className="w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Filter plot #..."
                      className="w-full bg-transparent text-xs text-white placeholder:text-slate-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex items-center gap-1">
                    {(['all', 'available', 'booked', 'sold'] as const).map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setStatusFilter(s)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-colors ${
                          statusFilter === s
                            ? 'bg-slate-700 text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 overflow-y-auto px-6 py-3 divide-y divide-slate-800/70">
                  {filteredPlots.map((plot) => {
                    const isSaving = savingPlot === plot.plotNumber;
                    return (
                      <div
                        key={plot.id}
                        className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="font-display font-bold text-white tabular-nums">
                              Plot #{plot.plotNumber}
                            </span>
                            <span className="text-xs font-mono text-slate-400 tabular-nums">
                              {plot.netAreaSqM.toFixed(1)} Sq.m · {plot.areaSqFt.toFixed(0)} Sq.ft
                            </span>
                            <span className="text-xs text-slate-500">· {plot.frontRoadWidthM}m Rd</span>
                          </div>
                          <p className="text-[11px] text-slate-500">
                            {plot.dimensions} · {plot.facing} · {plot.plotType}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2.5">
                          {/* Rate Editor */}
                          <div className="flex items-center gap-1 bg-[#090d18] border border-slate-800 rounded-lg px-2 py-1">
                            <span className="text-[11px] text-slate-500">₹</span>
                            <input
                              type="number"
                              min={100}
                              max={50000}
                              value={rateDrafts[plot.plotNumber] ?? String(plot.ratePerSqFt)}
                              onChange={(e) =>
                                setRateDrafts((prev) => ({
                                  ...prev,
                                  [plot.plotNumber]: e.target.value,
                                }))
                              }
                              aria-label={`Rate per sq ft for plot ${plot.plotNumber}`}
                              className="w-16 bg-transparent font-mono text-xs text-white focus:outline-none tabular-nums"
                            />
                            <button
                              type="button"
                              disabled={isSaving}
                              onClick={() => void handleSaveRate(plot)}
                              title="Save rate"
                              className="p-1 text-slate-400 hover:text-orange-400 transition-colors"
                            >
                              <Save className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* One-Click Status Switcher */}
                          <div className="flex items-center gap-1 p-0.5 rounded-lg bg-[#090d18] border border-slate-800">
                            {(
                              [
                                { k: 'available', label: 'Avail', activeCls: 'bg-emerald-600 text-white' },
                                { k: 'booked', label: 'Booked', activeCls: 'bg-amber-600 text-white' },
                                { k: 'sold', label: 'Sold', activeCls: 'bg-rose-600 text-white' },
                              ] as const
                            ).map((btn) => (
                              <button
                                key={btn.k}
                                type="button"
                                disabled={isSaving}
                                onClick={() => void handleQuickStatusChange(plot, btn.k)}
                                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                                  plot.status === btn.k
                                    ? btn.activeCls
                                    : 'text-slate-400 hover:text-white'
                                }`}
                              >
                                {btn.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Tab 2: Buyer Inquiries */}
            {tab === 'inquiries' && (
              <div className="flex-1 overflow-y-auto p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-xs text-slate-400">
                    Private callback requests submitted from plot detail modals.
                  </p>
                  <button
                    type="button"
                    onClick={() => void onLoadInquiries()}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs text-slate-200"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${loadingInquiries ? 'animate-spin' : ''}`} />
                    Refresh
                  </button>
                </div>

                {loadingInquiries ? (
                  <p className="text-sm text-slate-400 py-8 text-center">Loading buyer inquiries...</p>
                ) : inquiries.length === 0 ? (
                  <div className="rounded-xl border border-slate-800 bg-[#090d18] p-8 text-center">
                    <p className="text-sm text-slate-300 font-medium">No inquiries yet</p>
                    <p className="mt-1 text-xs text-slate-500">
                      Buyer callback requests submitted on any plot will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {inquiries.map((inq) => (
                      <div
                        key={inq.id}
                        className="rounded-xl bg-[#090d18] border border-slate-800 p-4 flex items-start justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2 text-sm">
                            <span className="font-semibold text-white">{inq.buyerName}</span>
                            <span className="text-slate-600">·</span>
                            <span className="font-mono text-xs text-orange-400">
                              Plot #{inq.plotNumber}
                            </span>
                            <span className="text-slate-600">·</span>
                            <span className="text-xs text-slate-500">{inq.createdAtLabel}</span>
                          </div>
                          <p className="font-mono text-xs text-emerald-400">{inq.buyerPhone}</p>
                          {inq.message && (
                            <p className="text-xs text-slate-300 leading-relaxed pt-1">
                              {inq.message}
                            </p>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => void onRemoveInquiry(inq.id)}
                          aria-label="Delete inquiry"
                          className="p-2 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Tab 3: Contact Settings */}
            {tab === 'settings' && (
              <form onSubmit={handleSettingsSubmit} className="p-6 space-y-5 max-w-lg">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Project Display Name
                  </label>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={80}
                    value={projectName}
                    onChange={(e) => setProjectName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090d18] border border-slate-700 text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    WhatsApp Number (digits with country code, e.g. 918208286141)
                  </label>
                  <input
                    type="text"
                    required
                    pattern="[0-9]{10,15}"
                    value={whatsappNumber}
                    onChange={(e) => setWhatsappNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090d18] border border-slate-700 font-mono text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Sales Phone Number
                  </label>
                  <input
                    type="text"
                    required
                    minLength={8}
                    maxLength={24}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#090d18] border border-slate-700 font-mono text-sm text-white focus:outline-none focus:border-orange-500"
                  />
                </div>
                <button
                  type="submit"
                  disabled={savingSettings}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white text-sm font-semibold transition-colors"
                >
                  <Save className="w-4 h-4" />
                  {savingSettings ? 'Saving...' : 'Save Contact Settings'}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
}
