/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Menu, Moon, Sun, X, Printer } from 'lucide-react';
import { CHAPTERS_1_TO_4 } from './data/chaptersData';
import { VEHICLES_DATA, VehicleId } from './data/vehiclesData';
import { listAttachments, StoredAttachment } from './utils/attachmentStore';
import { OverviewView, RouteId } from './components/OverviewView';
import { ChapterView } from './components/ChapterView';
import { EngineeringChapterView } from './components/EngineeringChapterView';
import { MediaHubView, TemplatesAndAppendixView } from './components/MediaAndTemplatesView';
import {
  ExecutionPlatformView,
  ExecutionSubTab,
} from './components/planning/ExecutionPlatformView';
import { usePlanningStore } from './hooks/usePlanningStore';

const STORAGE_CHECKS = 'atlas_tecnico_checklists_v1';
const STORAGE_MEDIA = 'atlas_tecnico_media_done_v1';
const STORAGE_THEME = 'atlas_tecnico_theme_v1';

export default function App() {
  const [route, setRoute] = useState<RouteId>('execution');
  const [executionTab, setExecutionTab] = useState<ExecutionSubTab>('dashboard');
  const [activeVehicle, setActiveVehicle] = useState<VehicleId>('aeronave');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const planningStore = usePlanningStore();
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME) === 'dark';
    } catch {
      return false;
    }
  });

  const [completedChecks, setCompletedChecks] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_CHECKS) || '{}');
    } catch {
      return {};
    }
  });

  const [mediaDone, setMediaDone] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_MEDIA) || '{}');
    } catch {
      return {};
    }
  });

  const [allAttachments, setAllAttachments] = useState<StoredAttachment[]>([]);

  const refreshAttachments = useCallback(async () => {
    const list = await listAttachments();
    setAllAttachments(list);
  }, []);

  useEffect(() => {
    refreshAttachments();
  }, [refreshAttachments]);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) root.classList.add('dark');
    else root.classList.remove('dark');
    try {
      localStorage.setItem(STORAGE_THEME, darkMode ? 'dark' : 'light');
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const handleToggleCheck = (key: string) => {
    setCompletedChecks((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      try {
        localStorage.setItem(STORAGE_CHECKS, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleToggleMediaDone = (code: string) => {
    setMediaDone((prev) => {
      const next = { ...prev, [code]: !prev[code] };
      try {
        localStorage.setItem(STORAGE_MEDIA, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const navigate = (nextRoute: RouteId, vehicle?: VehicleId, execTab?: ExecutionSubTab) => {
    setRoute(nextRoute);
    if (vehicle) setActiveVehicle(vehicle);
    if (execTab) setExecutionTab(execTab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const totalChecklistCount = useMemo(
    () => CHAPTERS_1_TO_4.reduce((acc, c) => acc + c.checklist.length, 0),
    []
  );
  const completedChecklistCount = useMemo(
    () => Object.values(completedChecks).filter(Boolean).length,
    [completedChecks]
  );

  const activeChapterObj = useMemo(
    () => CHAPTERS_1_TO_4.find((c) => c.id === route),
    [route]
  );

  const nextChapterMeta = useMemo((): { route: RouteId; label: string } => {
    if (route === 'cap1') return { route: 'cap2', label: 'Capítulo 2 — Estudo FSRS' };
    if (route === 'cap2') return { route: 'cap3', label: 'Capítulo 3 — Empreender' };
    if (route === 'cap3') return { route: 'cap4', label: 'Capítulo 4 — Artes Gratuitas' };
    return { route: 'cap5', label: 'Capítulo 5 — Engenharia de 5 Veículos' };
  }, [route]);

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between gap-6">
      <div className="space-y-6">
        <div>
          <p className="px-2 text-[11px] font-semibold tracking-wider text-[#64748B] dark:text-[#94A3B8]">
            Planejamento &amp; Execução
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {(
              [
                { tab: 'dashboard', label: 'Painel Interativo' },
                { tab: 'gantt', label: 'Cronograma Gantt' },
                { tab: 'budget', label: 'Orçamento Editável' },
              ] as { tab: ExecutionSubTab; label: string }[]
            ).map((item) => {
              const active = route === 'execution' && executionTab === item.tab;
              return (
                <li key={item.tab}>
                  <button
                    type="button"
                    onClick={() => navigate('execution', undefined, item.tab)}
                    className={`w-full rounded-md px-2.5 py-2 text-left font-medium transition-colors ${
                      active
                        ? 'bg-[#12263A] text-white dark:bg-[#1E5F8A]'
                        : 'text-[#334155] hover:bg-[#EAE7DF] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B]'
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div className="border-t border-[#DCD8CF] pt-4 dark:border-[#253349]">
          <p className="px-2 text-[11px] font-semibold tracking-wider text-[#64748B] dark:text-[#94A3B8]">
            Sumário da Obra
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              <button
                type="button"
                onClick={() => navigate('overview')}
                className={`w-full rounded-md px-2.5 py-2 text-left font-medium transition-colors ${
                  route === 'overview'
                    ? 'bg-[#12263A] text-white dark:bg-[#1E5F8A]'
                    : 'text-[#334155] hover:bg-[#EAE7DF] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B]'
                }`}
              >
                Prefácio e Mapa Geral
              </button>
            </li>
            {CHAPTERS_1_TO_4.map((ch) => (
              <li key={ch.id}>
                <button
                  type="button"
                  onClick={() => navigate(ch.id)}
                  className={`w-full rounded-md px-2.5 py-2 text-left font-medium transition-colors ${
                    route === ch.id
                      ? 'bg-[#12263A] text-white dark:bg-[#1E5F8A]'
                      : 'text-[#334155] hover:bg-[#EAE7DF] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B]'
                  }`}
                >
                  {ch.number.replace('Capítulo ', '')}. {ch.shortTitle}
                </button>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={() => navigate('cap5')}
                className={`w-full rounded-md px-2.5 py-2 text-left font-medium transition-colors ${
                  route === 'cap5'
                    ? 'bg-[#12263A] text-white dark:bg-[#1E5F8A]'
                    : 'text-[#334155] hover:bg-[#EAE7DF] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B]'
                }`}
              >
                05. Engenharia (5 Veículos)
              </button>
              <ul className="mt-1 space-y-0.5 pl-4 text-xs">
                {VEHICLES_DATA.map((v) => (
                  <li key={v.id}>
                    <button
                      type="button"
                      onClick={() => navigate('cap5', v.id)}
                      className={`w-full rounded-md px-2.5 py-1.5 text-left transition-colors ${
                        route === 'cap5' && activeVehicle === v.id
                          ? 'font-semibold text-[#1E5F8A] dark:text-[#60A5FA]'
                          : 'text-[#52606D] hover:text-[#12263A] dark:text-[#94A3B8] dark:hover:text-white'
                      }`}
                    >
                      {v.code} {v.shortName}
                    </button>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>

        <div className="border-t border-[#DCD8CF] pt-4 dark:border-[#253349]">
          <p className="px-2 text-[11px] font-semibold tracking-wider text-[#64748B] uppercase dark:text-[#94A3B8]">
            Recursos & Anexos
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            <li>
              <button
                type="button"
                onClick={() => navigate('media')}
                className={`w-full rounded-md px-2.5 py-2 text-left font-medium transition-colors ${
                  route === 'media'
                    ? 'bg-[#12263A] text-white dark:bg-[#1E5F8A]'
                    : 'text-[#334155] hover:bg-[#EAE7DF] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B]'
                }`}
              >
                Mídia, 3D e Vídeos ({allAttachments.length})
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('templates')}
                className={`w-full rounded-md px-2.5 py-2 text-left font-medium transition-colors ${
                  route === 'templates'
                    ? 'bg-[#12263A] text-white dark:bg-[#1E5F8A]'
                    : 'text-[#334155] hover:bg-[#EAE7DF] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B]'
                }`}
              >
                Templates, Normas e Glossário
              </button>
            </li>
          </ul>
        </div>
      </div>

      {/* Workspace Appearance Toggle inside Sidebar (keeps Top Bar strictly 3-zone) */}
      <div className="border-t border-[#DCD8CF] pt-4 dark:border-[#253349]">
        <button
          type="button"
          onClick={() => setDarkMode((d) => !d)}
          className="inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#DCD8CF] bg-[#FFFFFF] px-3 py-2 text-xs font-medium text-[#12263A] transition-colors hover:bg-[#F4F2EC] dark:border-[#334155] dark:bg-[#162033] dark:text-[#E6ECF2] dark:hover:bg-[#1E293B]"
        >
          {darkMode ? (
            <>
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              Modo Claro Editorial
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              Modo Escuro Técnico
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8F7F4] text-[#1C2127] dark:bg-[#0E1520] dark:text-[#E6ECF2]">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 border-b border-[#DCD8CF] bg-[#F8F7F4] dark:border-[#253349] dark:bg-[#0E1520]">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-8 px-4 py-3.5 sm:px-6">
          {/* Zone 1: Single text wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Fechar sumário' : 'Abrir sumário'}
              className="rounded-md p-1.5 text-[#12263A] hover:bg-[#EAE7DF] dark:text-[#E6ECF2] dark:hover:bg-[#1E293B] lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
            <button
              type="button"
              onClick={() => navigate('overview')}
              className="font-serif text-lg font-bold tracking-tight text-[#12263A] whitespace-nowrap shrink-0 dark:text-[#F8FAFC]"
            >
              Atlas Técnico
            </button>
          </div>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav
            aria-label="Navegação principal"
            className="hidden items-center gap-6 text-sm font-medium text-[#4A5568] dark:text-[#CBD5E1] md:flex"
          >
            {[
              { id: 'execution' as RouteId, label: 'Execução' },
              { id: 'overview' as RouteId, label: 'Visão Geral' },
              { id: 'cap1' as RouteId, label: 'Capítulos' },
              { id: 'cap5' as RouteId, label: 'Engenharia 5V' },
              { id: 'media' as RouteId, label: 'Mídia e 3D' },
            ].map((link) => {
              const isSelected =
                route === link.id ||
                (link.id === 'cap1' && ['cap1', 'cap2', 'cap3', 'cap4'].includes(route));
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigate(link.id)}
                  className={`whitespace-nowrap shrink-0 pb-0.5 transition-colors hover:text-[#12263A] dark:hover:text-white ${
                    isSelected
                      ? 'border-b-2 border-[#1E5F8A] text-[#12263A] dark:border-[#60A5FA] dark:text-white'
                      : ''
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary CTA */}
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 rounded-lg bg-[#12263A] px-4 py-2 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#1E5F8A] dark:bg-[#1E5F8A] dark:hover:bg-[#2574A9]"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Exportar PDF
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        >
          <aside
            className="h-full w-72 overflow-y-auto bg-[#F8F7F4] p-5 dark:bg-[#0E1520]"
            onClick={(e) => e.stopPropagation()}
          >
            {renderSidebarContent()}
          </aside>
        </div>
      )}

      {/* Main 1440px Editorial Shell */}
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 lg:grid-cols-[264px_1fr]">
        {/* Persistent Left Editorial Index Rail */}
        <aside className="hidden border-r border-[#DCD8CF] px-4 py-6 dark:border-[#253349] lg:sticky lg:top-[57px] lg:block lg:h-[calc(100vh-57px)] lg:overflow-y-auto">
          {renderSidebarContent()}
        </aside>

        {/* Primary Content Stage */}
        <main className="min-w-0 px-5 py-8 sm:px-8 lg:px-10 lg:py-9">
          <div className={`mx-auto ${route === 'execution' ? 'max-w-[1160px]' : 'max-w-[1040px]'}`}>
            {route === 'execution' && (
              <ExecutionPlatformView
                activeTab={executionTab}
                onTabChange={setExecutionTab}
                store={planningStore}
                darkMode={darkMode}
              />
            )}

            {route === 'overview' && (
              <OverviewView
                onNavigate={navigate}
                totalAttachments={allAttachments.length}
                completedChecklistCount={completedChecklistCount}
                totalChecklistCount={totalChecklistCount}
              />
            )}

            {activeChapterObj && (
              <ChapterView
                chapter={activeChapterObj}
                completedChecks={completedChecks}
                onToggleCheck={handleToggleCheck}
                onAttachmentsChange={refreshAttachments}
                onNextChapter={() => navigate(nextChapterMeta.route)}
                nextLabel={nextChapterMeta.label}
              />
            )}

            {route === 'cap5' && (
              <EngineeringChapterView
                activeVehicleId={activeVehicle}
                onSelectVehicle={(id) => {
                  setActiveVehicle(id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onAttachmentsChange={refreshAttachments}
                onGoToMedia={() => navigate('media')}
              />
            )}

            {route === 'media' && (
              <MediaHubView
                allAttachments={allAttachments}
                mediaDone={mediaDone}
                onToggleMediaDone={handleToggleMediaDone}
                onRefreshAttachments={refreshAttachments}
              />
            )}

            {route === 'templates' && <TemplatesAndAppendixView />}

            {/* Quiet Editorial Footer */}
            <footer className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-[#DCD8CF] pt-6 text-xs text-[#64748B] dark:border-[#253349] dark:text-[#94A3B8]">
              <span>Atlas Técnico — Edição Técnica Interativa 2026 · Brasil</span>
              <span>Planejamento · Estudo FSRS · Empreender · Artes · Engenharia Veicular</span>
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
