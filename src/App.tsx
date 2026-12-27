/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CameraAction } from './components/Masterplan3D';
import { LayoutMapExperience } from './components/LayoutMapExperience';
import { HomePage } from './components/HomePage';
import { PlotDetailModal } from './components/PlotDetailModal';
import { InfoDrawerModal, InfoModalTab } from './components/InfoDrawerModal';
import { AdminPortalModal } from './components/AdminPortalModal';
import { PlotStatus } from './data/layoutData';
import { LivePlot, useTownshipData } from './hooks/useTownshipData';
import { Language } from './i18n/translations';

type PageRoute = 'home' | 'layout';

function readRouteFromHash(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.replace(/^#\/?/, '').toLowerCase();
  return hash === 'layout' ? 'layout' : 'home';
}

function readSavedLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('datala_lang');
    if (saved === 'mr' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'en';
}

function TownshipApp() {
  const {
    user,
    isAdmin,
    plots,
    counts,
    settings,
    inquiries,
    loadingInquiries,
    updatePlot,
    updateProjectSettings,
    submitInquiry,
    loadInquiries,
    removeInquiry,
  } = useTownshipData();

  const [page, setPage] = useState<PageRoute>(() => readRouteFromHash());
  const [lang, setLang] = useState<Language>(() => readSavedLanguage());
  const [isDark, setIsDark] = useState(true);
  const [is3D, setIs3D] = useState(true);
  const [showStatusColors, setShowStatusColors] = useState(true);
  const [statusFilter, setStatusFilter] = useState<'all' | PlotStatus>('all');
  const [selectedPlotNumber, setSelectedPlotNumber] = useState<number | null>(null);
  const [infoTab, setInfoTab] = useState<InfoModalTab>(null);
  const [adminOpen, setAdminOpen] = useState(false);
  const [cameraAction, setCameraAction] = useState<CameraAction | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('datala_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'mr' : 'en'));
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setPage(readRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = useCallback((target: PageRoute) => {
    setPage(target);
    const nextHash = target === 'layout' ? '#/layout' : '#/';
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const selectedPlot: LivePlot | null = useMemo(() => {
    if (selectedPlotNumber === null) return null;
    return plots.find((p) => p.plotNumber === selectedPlotNumber) ?? null;
  }, [plots, selectedPlotNumber]);

  const triggerCamera = useCallback(
    (type: CameraAction['type'], plotNumber?: number) => {
      setCameraAction({
        type,
        plotNumber,
        nonce: Date.now() + Math.random(),
      });
    },
    []
  );

  const handleSelectPlot = useCallback((plot: LivePlot) => {
    setSelectedPlotNumber(plot.plotNumber);
  }, []);

  const handleLocatePlotFromSchedule = useCallback(
    (plotNumber: number) => {
      setInfoTab(null);
      setStatusFilter('all');
      setSelectedPlotNumber(plotNumber);
      if (page === 'home') {
        const el = document.getElementById('embedded-map');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      triggerCamera('focusPlot', plotNumber);
    },
    [page, triggerCamera]
  );

  return (
    <>
      {page === 'layout' ? (
        <LayoutMapExperience
          mode="fullscreen"
          lang={lang}
          onToggleLang={handleToggleLang}
          plots={plots}
          counts={counts}
          settings={settings}
          isAdmin={isAdmin}
          isDark={isDark}
          onToggleDark={() => setIsDark((d) => !d)}
          is3D={is3D}
          onToggle3D={() => setIs3D((v) => !v)}
          showStatusColors={showStatusColors}
          onToggleStatusColors={() => setShowStatusColors((v) => !v)}
          statusFilter={statusFilter}
          onChangeStatusFilter={setStatusFilter}
          selectedPlotNumber={selectedPlotNumber}
          onSelectPlot={handleSelectPlot}
          onClearSelection={() => setSelectedPlotNumber(null)}
          cameraAction={cameraAction}
          onTriggerCamera={triggerCamera}
          onOpenInfoTab={setInfoTab}
          onOpenAdmin={() => setAdminOpen(true)}
          onNavigateHome={() => navigateTo('home')}
        />
      ) : (
        <HomePage
          lang={lang}
          onToggleLang={handleToggleLang}
          plots={plots}
          counts={counts}
          settings={settings}
          isAdmin={isAdmin}
          isDark={isDark}
          onToggleDark={() => setIsDark((d) => !d)}
          is3D={is3D}
          onToggle3D={() => setIs3D((v) => !v)}
          showStatusColors={showStatusColors}
          onToggleStatusColors={() => setShowStatusColors((v) => !v)}
          statusFilter={statusFilter}
          onChangeStatusFilter={setStatusFilter}
          selectedPlotNumber={selectedPlotNumber}
          onSelectPlot={handleSelectPlot}
          onClearSelection={() => setSelectedPlotNumber(null)}
          cameraAction={cameraAction}
          onTriggerCamera={triggerCamera}
          onOpenInfoTab={setInfoTab}
          onOpenAdmin={() => setAdminOpen(true)}
          onOpenLayoutPage={() => navigateTo('layout')}
        />
      )}

      {/* Interactive Plot Blueprint & Inquiry Modal */}
      <PlotDetailModal
        lang={lang}
        plot={selectedPlot}
        settings={settings}
        onClose={() => setSelectedPlotNumber(null)}
        onSubmitInquiry={submitInquiry}
      />

      {/* Gallery, Location & 59-Plot Schedule Modal */}
      <InfoDrawerModal
        lang={lang}
        tab={infoTab}
        plots={plots}
        settings={settings}
        onClose={() => setInfoTab(null)}
        onSelectPlotNumber={handleLocatePlotFromSchedule}
      />

      {/* Live Firebase Inventory Admin Portal */}
      <AdminPortalModal
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        user={user}
        isAdmin={isAdmin}
        plots={plots}
        settings={settings}
        inquiries={inquiries}
        loadingInquiries={loadingInquiries}
        onUpdatePlot={updatePlot}
        onUpdateSettings={updateProjectSettings}
        onLoadInquiries={loadInquiries}
        onRemoveInquiry={removeInquiry}
      />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <TownshipApp />
    </ErrorBoundary>
  );
}
