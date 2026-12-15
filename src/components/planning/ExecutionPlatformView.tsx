import React from 'react';
import {
  BarChart3,
  CalendarRange,
  Cloud,
  CloudUpload,
  LogOut,
  RotateCcw,
  Table2,
} from 'lucide-react';
import { PlanningStore } from '../../hooks/usePlanningStore';
import { ExecutionDashboard } from './ExecutionDashboard';
import { GanttScheduleView } from './GanttScheduleView';
import { EditableBudgetTable } from './EditableBudgetTable';

export type ExecutionSubTab = 'dashboard' | 'gantt' | 'budget';

interface ExecutionPlatformViewProps {
  activeTab: ExecutionSubTab;
  onTabChange: (tab: ExecutionSubTab) => void;
  store: PlanningStore;
  darkMode: boolean;
}

class ExecutionErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; message: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return { hasError: true, message: error.message || 'Erro inesperado no painel de execução.' };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="rounded-xl border border-[#A61C1C]/40 bg-[#FDF2F2] p-6 text-sm text-[#12263A] dark:bg-[#2A1418] dark:text-[#F8FAFC]">
          <p className="font-semibold text-[#A61C1C] dark:text-[#F87171]">
            Ocorreu um erro ao sincronizar os dados de execução.
          </p>
          <p className="mt-1 text-xs text-[#52606D] dark:text-[#CBD5E1]">{this.state.message}</p>
          <button
            type="button"
            onClick={() => this.setState({ hasError: false, message: '' })}
            className="mt-3 rounded-md bg-[#12263A] px-3 py-1.5 text-xs font-medium text-white"
          >
            Tentar novamente
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export const ExecutionPlatformView: React.FC<ExecutionPlatformViewProps> = ({
  activeTab,
  onTabChange,
  store,
  darkMode,
}) => {
  const showCloudSeedPrompt =
    Boolean(store.user) &&
    !store.cloudLoading &&
    store.tasks.length === 0 &&
    store.budgetItems.length === 0;

  return (
    <ExecutionErrorBoundary>
      <div className="space-y-7">
        {/* Header & Cloud Sync Action */}
        <header className="flex flex-col justify-between gap-4 border-b border-[#DCD8CF] pb-6 dark:border-[#253349] lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
              Plataforma de Planejamento e Execução · 5 Pilares &amp; 5 Veículos
            </p>
            <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12263A] dark:text-[#F8FAFC] sm:text-4xl">
              Gestão Executiva do Livro: Painel, Gantt e Orçamento
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
              Planeje prazos arrastando barras no cronograma Gantt, controle custos diretamente na
              planilha editável de orçamento e acompanhe métricas e gráficos atualizados em tempo real.
            </p>
          </div>

          {/* Account & Cloud Sync Controls */}
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {store.user ? (
              <>
                <span className="text-xs text-[#52606D] dark:text-[#94A3B8]">
                  Nuvem ativa · {store.user.displayName || store.user.email}
                </span>
                <button
                  type="button"
                  onClick={() => void store.signOutUser()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#DCD8CF] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#12263A] hover:bg-[#F4F2EC] whitespace-nowrap dark:border-[#334155] dark:bg-[#162033] dark:text-[#E6ECF2]"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                  Sair
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={store.resetLocalDefaults}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#DCD8CF] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#4A5568] hover:text-[#12263A] whitespace-nowrap dark:border-[#334155] dark:bg-[#162033] dark:text-[#CBD5E1]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Restaurar plano base
                </button>
                <button
                  type="button"
                  onClick={() => void store.signInWithGoogle()}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#12263A] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#12263A] hover:bg-[#12263A] hover:text-white whitespace-nowrap transition-colors dark:border-[#60A5FA] dark:bg-[#162033] dark:text-[#60A5FA] dark:hover:bg-[#1E5F8A] dark:hover:text-white"
                >
                  <Cloud className="h-3.5 w-3.5" aria-hidden="true" />
                  Sincronizar com Google
                </button>
              </>
            )}
          </div>
        </header>

        {store.syncError && (
          <div
            role="alert"
            className="rounded-lg border border-[#A61C1C]/35 bg-[#FDF2F2] px-4 py-3 text-xs font-medium text-[#A61C1C] dark:bg-[#2A1418] dark:text-[#F87171]"
          >
            {store.syncError}
          </div>
        )}

        {showCloudSeedPrompt && (
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]">
            <div>
              <p className="text-sm font-semibold text-[#12263A] dark:text-[#F8FAFC]">
                Sua conta na nuvem está pronta, mas ainda não possui atividades salvas.
              </p>
              <p className="mt-1 text-xs text-[#52606D] dark:text-[#94A3B8]">
                Carregue o cronograma completo dos 5 capítulos + 5 veículos e a planilha inicial de
                orçamento para o seu Firestore com um clique.
              </p>
            </div>
            <button
              type="button"
              onClick={() => void store.seedCloudDefaults()}
              className="inline-flex items-center gap-2 rounded-md bg-[#12263A] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E5F8A] whitespace-nowrap dark:bg-[#1E5F8A]"
            >
              <CloudUpload className="h-4 w-4" aria-hidden="true" />
              Enviar plano base para a nuvem
            </button>
          </div>
        )}

        {/* Segmented Sub-Navigation */}
        <div
          role="tablist"
          aria-label="Módulos da plataforma de planejamento"
          className="inline-flex flex-wrap gap-1.5 rounded-lg bg-[#EAE7DF]/80 p-1 dark:bg-[#162033]"
        >
          {(
            [
              { id: 'dashboard', label: 'Painel Interativo', icon: BarChart3 },
              { id: 'gantt', label: 'Cronograma Gantt', icon: CalendarRange },
              { id: 'budget', label: 'Orçamento Editável', icon: Table2 },
            ] as { id: ExecutionSubTab; label: string; icon: React.ComponentType<{ className?: string }> }[]
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onTabChange(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors sm:gap-2 sm:px-4 sm:py-2 ${
                  active
                    ? 'bg-[#FFFFFF] text-[#12263A] shadow-xs dark:bg-[#1E5F8A] dark:text-white'
                    : 'text-[#4A5568] hover:text-[#12263A] dark:text-[#CBD5E1] dark:hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Loading skeleton when fetching Firestore */}
        {store.cloudLoading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((n) => (
              <div
                key={n}
                className="h-28 animate-pulse rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]"
              />
            ))}
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <ExecutionDashboard
                tasks={store.tasks}
                budgetItems={store.budgetItems}
                darkMode={darkMode}
                onOpenTab={(t) => onTabChange(t)}
              />
            )}

            {activeTab === 'gantt' && (
              <GanttScheduleView
                tasks={store.tasks}
                onAddTask={store.addTask}
                onUpdateTask={store.updateTask}
                onDeleteTask={store.deleteTask}
                onReorderTasks={store.reorderTasks}
              />
            )}

            {activeTab === 'budget' && (
              <EditableBudgetTable
                items={store.budgetItems}
                onAddItem={store.addBudgetItem}
                onUpdateItem={store.updateBudgetItem}
                onDeleteItem={store.deleteBudgetItem}
              />
            )}
          </>
        )}
      </div>
    </ExecutionErrorBoundary>
  );
};
