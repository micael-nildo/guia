import React, { useMemo, useState } from 'react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { ArrowRight, CalendarRange, Table2 } from 'lucide-react';
import {
  BOOK_PILLARS,
  BookPillarId,
  BudgetItem,
  computeCategoryBreakdown,
  computeDashboardMetrics,
  computePillarMetrics,
  computeTimelineCurve,
  formatBrl,
  formatShortBrDate,
  GanttTask,
  getPillarMeta,
  TASK_STATUS_LABELS,
} from '../../utils/planningLogic';

interface ExecutionDashboardProps {
  tasks: GanttTask[];
  budgetItems: BudgetItem[];
  darkMode: boolean;
  onOpenTab: (tab: 'gantt' | 'budget') => void;
}

const PIE_COLORS = ['#1E5F8A', '#0F766E', '#B45309', '#6D28D9', '#DC2626', '#475569'];

export const ExecutionDashboard: React.FC<ExecutionDashboardProps> = ({
  tasks,
  budgetItems,
  darkMode,
  onOpenTab,
}) => {
  const [selectedPillar, setSelectedPillar] = useState<'all' | BookPillarId>('all');

  const filteredTasks = useMemo(
    () => (selectedPillar === 'all' ? tasks : tasks.filter((t) => t.pillarId === selectedPillar)),
    [tasks, selectedPillar]
  );

  const filteredBudget = useMemo(
    () =>
      selectedPillar === 'all'
        ? budgetItems
        : budgetItems.filter((b) => b.pillarId === selectedPillar),
    [budgetItems, selectedPillar]
  );

  const metrics = useMemo(
    () => computeDashboardMetrics(filteredTasks, filteredBudget),
    [filteredTasks, filteredBudget]
  );

  const pillarMetrics = useMemo(
    () =>
      computePillarMetrics(filteredTasks, filteredBudget).filter(
        (p) => selectedPillar === 'all' || p.pillarId === selectedPillar
      ),
    [filteredTasks, filteredBudget, selectedPillar]
  );

  const categoryData = useMemo(
    () => computeCategoryBreakdown(filteredBudget),
    [filteredBudget]
  );

  const timelineCurve = useMemo(() => computeTimelineCurve(filteredTasks), [filteredTasks]);

  const upcomingTasks = useMemo(() => {
    return [...filteredTasks]
      .filter((t) => t.status !== 'concluida')
      .sort((a, b) => a.endDate.localeCompare(b.endDate))
      .slice(0, 5);
  }, [filteredTasks]);

  const axisColor = darkMode ? '#94A3B8' : '#475569';
  const gridColor = darkMode ? '#253349' : '#E5E1D8';
  const tooltipBg = darkMode ? '#111927' : '#FFFFFF';
  const tooltipBorder = darkMode ? '#334155' : '#DCD8CF';
  const tooltipText = darkMode ? '#F1F5F9' : '#12263A';

  return (
    <div className="space-y-8">
      {/* Pillar Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DCD8CF] pb-4 dark:border-[#253349]">
        <div className="flex flex-wrap items-center gap-1">
          <button
            type="button"
            onClick={() => setSelectedPillar('all')}
            className={`rounded-md px-2.5 py-1.5 text-[11px] font-medium whitespace-nowrap transition-colors ${
              selectedPillar === 'all'
                ? 'bg-[#12263A] text-white dark:bg-[#1E5F8A]'
                : 'bg-[#F4F2EC] text-[#4A5568] hover:text-[#12263A] dark:bg-[#162033] dark:text-[#CBD5E1] dark:hover:text-white'
            }`}
          >
            Todo o Livro ({tasks.length})
          </button>
          {BOOK_PILLARS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setSelectedPillar(p.id)}
              className={`rounded-md px-2 py-1.5 text-[11px] font-medium whitespace-nowrap transition-colors ${
                selectedPillar === p.id
                  ? 'bg-[#12263A] text-white dark:bg-[#1E5F8A]'
                  : 'bg-[#F4F2EC] text-[#4A5568] hover:text-[#12263A] dark:bg-[#162033] dark:text-[#CBD5E1] dark:hover:text-white'
              }`}
            >
              {p.shortLabel}
            </button>
          ))}
        </div>
      </div>

      {/* 4-Column Executive KPI Strip */}
      <section
        aria-label="Métricas principais de execução"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <div className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]">
          <p className="text-xs font-medium text-[#52606D] dark:text-[#94A3B8]">
            Avanço Médio de Execução
          </p>
          <p
            data-testid="kpi-avg-progress"
            className="mt-2 font-mono text-2xl font-semibold text-[#12263A] tabular-nums dark:text-[#F8FAFC]"
          >
            {metrics.avgProgressPct.toFixed(1)}%
          </p>
          <p className="mt-1.5 text-xs text-[#64748B] tabular-nums dark:text-[#94A3B8]">
            {metrics.completedTasks}/{metrics.totalTasks} concluídas · {metrics.inProgressTasks} em curso
          </p>
        </div>

        <div className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]">
          <p className="text-xs font-medium text-[#52606D] dark:text-[#94A3B8]">
            Orçamento Previsto Total
          </p>
          <p
            data-testid="kpi-planned-budget"
            className="mt-2 font-mono text-2xl font-semibold text-[#12263A] tabular-nums dark:text-[#F8FAFC]"
          >
            {formatBrl(metrics.totalPlannedBudget)}
          </p>
          <p className="mt-1.5 text-xs text-[#64748B] tabular-nums dark:text-[#94A3B8]">
            {filteredBudget.length} itens lançados na planilha
          </p>
        </div>

        <div className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]">
          <p className="text-xs font-medium text-[#52606D] dark:text-[#94A3B8]">
            Realizado vs. Saldo Disponível
          </p>
          <p
            data-testid="kpi-actual-budget"
            className="mt-2 font-mono text-2xl font-semibold text-[#1E5F8A] tabular-nums dark:text-[#60A5FA]"
          >
            {formatBrl(metrics.totalActualBudget)}
          </p>
          <p
            className={`mt-1.5 text-xs font-medium tabular-nums ${
              metrics.budgetBalance < 0
                ? 'text-[#A61C1C] dark:text-[#F87171]'
                : 'text-[#1B6B46] dark:text-[#34D399]'
            }`}
          >
            {metrics.budgetUtilizationPct.toFixed(1)}% executado · Saldo {formatBrl(metrics.budgetBalance)}
          </p>
        </div>

        <div className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]">
          <p className="text-xs font-medium text-[#52606D] dark:text-[#94A3B8]">
            Horizonte do Cronograma
          </p>
          <p
            data-testid="kpi-schedule-span"
            className="mt-2 font-mono text-2xl font-semibold text-[#12263A] tabular-nums dark:text-[#F8FAFC]"
          >
            {metrics.scheduleSpanDays} dias
          </p>
          <p className="mt-1.5 text-xs text-[#64748B] tabular-nums dark:text-[#94A3B8]">
            {metrics.earliestStart !== '—'
              ? `${formatShortBrDate(metrics.earliestStart)} → ${formatShortBrDate(metrics.latestEnd)}`
              : 'Sem atividades'}{' '}
            · {metrics.delayedTasks} em atraso
          </p>
        </div>
      </section>

      {/* Primary Charts Grid (2x2) */}
      <section className="grid gap-6 lg:grid-cols-2">
        {/* Chart 1: Execution Progress by Book Part */}
        <div
          data-testid="chart-pillar-progress"
          className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#12263A] dark:text-[#F8FAFC]">
                Progresso de Execução por Parte do Livro
              </h3>
              <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                Percentual médio concluído em cada capítulo, veículo e lote de mídia
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenTab('gantt')}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#1E5F8A] hover:underline whitespace-nowrap dark:text-[#60A5FA]"
            >
              Abrir Gantt
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-4 h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={pillarMetrics}
                layout="vertical"
                margin={{ top: 4, right: 20, left: 10, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} horizontal={false} />
                <XAxis
                  type="number"
                  domain={[0, 100]}
                  tick={{ fill: axisColor, fontSize: 11 }}
                  tickFormatter={(v) => `${v}%`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={122}
                  tick={{ fill: axisColor, fontSize: 11 }}
                />
                <Tooltip
                  formatter={(value) => [`${value ?? 0}%`, 'Conclusão']}
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: tooltipBorder,
                    color: tooltipText,
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="progress" name="Progresso (%)" radius={[0, 4, 4, 0]} barSize={16}>
                  {pillarMetrics.map((entry) => (
                    <Cell key={entry.pillarId} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 2: Planned vs Actual Budget by Pillar */}
        <div
          data-testid="chart-pillar-budget"
          className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]"
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#12263A] dark:text-[#F8FAFC]">
                Orçamento Previsto vs. Realizado por Pilar
              </h3>
              <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
                Comparativo financeiro em R$ atualizado conforme edições na tabela
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenTab('budget')}
              className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-[#1E5F8A] hover:underline whitespace-nowrap dark:text-[#60A5FA]"
            >
              Editar tabela
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
          <div className="mt-4 h-[290px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={pillarMetrics}
                margin={{ top: 8, right: 12, left: 6, bottom: 24 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis
                  dataKey="name"
                  tick={{ fill: axisColor, fontSize: 10 }}
                  angle={-24}
                  textAnchor="end"
                  interval={0}
                />
                <YAxis
                  tick={{ fill: axisColor, fontSize: 11 }}
                  tickFormatter={(v) => `R$${Math.round(v / 1000)}k`}
                />
                <Tooltip
                  formatter={(value) => formatBrl(Number(value ?? 0))}
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: tooltipBorder,
                    color: tooltipText,
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', paddingTop: '8px' }} />
                <Bar
                  dataKey="plannedBudget"
                  name="Previsto (R$)"
                  fill={darkMode ? '#475569' : '#94A3B8'}
                  radius={[4, 4, 0, 0]}
                />
                <Bar
                  dataKey="actualBudget"
                  name="Realizado (R$)"
                  fill={darkMode ? '#38BDF8' : '#1E5F8A'}
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 3: S-Curve Cumulative Schedule Progress */}
        <div
          data-testid="chart-s-curve"
          className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]"
        >
          <h3 className="font-serif text-lg font-semibold text-[#12263A] dark:text-[#F8FAFC]">
            Curva S — Avanço Acumulado no Tempo
          </h3>
          <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
            Linha de base planejada vs. progresso físico apurado a partir das datas do Gantt
          </p>
          <div className="mt-4 h-[270px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={timelineCurve}
                margin={{ top: 10, right: 16, left: 0, bottom: 4 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke={gridColor} vertical={false} />
                <XAxis dataKey="label" tick={{ fill: axisColor, fontSize: 11 }} />
                <YAxis
                  domain={[0, 100]}
                  tick={{ fill: axisColor, fontSize: 11 }}
                  tickFormatter={(v) => `${v}%`}
                />
                <Tooltip
                  formatter={(value) => `${value ?? 0}%`}
                  contentStyle={{
                    backgroundColor: tooltipBg,
                    borderColor: tooltipBorder,
                    color: tooltipText,
                    borderRadius: '8px',
                    fontSize: '12px',
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px' }} />
                <Area
                  type="monotone"
                  dataKey="plannedPct"
                  name="Planejado Acumulado (%)"
                  stroke="#94A3B8"
                  fill="#94A3B8"
                  fillOpacity={0.18}
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="actualPct"
                  name="Executado Acumulado (%)"
                  stroke={darkMode ? '#34D399' : '#1B6B46'}
                  fill={darkMode ? '#34D399' : '#1B6B46'}
                  fillOpacity={0.22}
                  strokeWidth={2.5}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Chart 4: Cost Breakdown by Category */}
        <div
          data-testid="chart-category-pie"
          className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]"
        >
          <h3 className="font-serif text-lg font-semibold text-[#12263A] dark:text-[#F8FAFC]">
            Distribuição do Orçamento por Categoria
          </h3>
          <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
            Participação percentual prevista entre Hardware/BOM, Manufatura, Ensaios e Infraestrutura
          </p>
          <div className="mt-4 grid items-center gap-4 sm:grid-cols-12">
            <div className="h-[240px] sm:col-span-6">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    dataKey="planned"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    innerRadius={52}
                    outerRadius={86}
                    paddingAngle={2}
                  >
                    {categoryData.map((entry, idx) => (
                      <Cell key={entry.category} fill={PIE_COLORS[idx % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatBrl(Number(value ?? 0))}
                    contentStyle={{
                      backgroundColor: tooltipBg,
                      borderColor: tooltipBorder,
                      color: tooltipText,
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <ul className="space-y-2.5 text-xs sm:col-span-6">
              {categoryData.map((cat, idx) => {
                const share =
                  metrics.totalPlannedBudget > 0
                    ? Math.round((cat.planned / metrics.totalPlannedBudget) * 100)
                    : 0;
                return (
                  <li key={cat.category} className="flex items-center justify-between gap-2">
                    <span className="flex items-center gap-2 truncate text-[#334155] dark:text-[#CBD5E1]">
                      <span
                        className="h-2.5 w-2.5 shrink-0 rounded-xs"
                        style={{ backgroundColor: PIE_COLORS[idx % PIE_COLORS.length] }}
                        aria-hidden="true"
                      />
                      <span className="truncate">{cat.category}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[#12263A] tabular-nums dark:text-[#F1F5F9]">
                      {formatBrl(cat.planned)} ({share}%)
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      {/* Bottom Actionable Strip: Next Critical Deliverables */}
      <section className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE7DF] pb-3.5 dark:border-[#253349]">
          <div>
            <h3 className="font-serif text-lg font-semibold text-[#12263A] dark:text-[#F8FAFC]">
              Próximas Entregas e Marcos em Aberto
            </h3>
            <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
              Ordenadas por data final no cronograma — ajuste prazos diretamente no Gantt
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenTab('gantt')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCD8CF] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#12263A] hover:bg-[#EAE7DF] whitespace-nowrap dark:border-[#334155] dark:bg-[#111927] dark:text-[#E6ECF2]"
            >
              <CalendarRange className="h-3.5 w-3.5" aria-hidden="true" />
              Gerenciar Gantt
            </button>
            <button
              type="button"
              onClick={() => onOpenTab('budget')}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#DCD8CF] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#12263A] hover:bg-[#EAE7DF] whitespace-nowrap dark:border-[#334155] dark:bg-[#111927] dark:text-[#E6ECF2]"
            >
              <Table2 className="h-3.5 w-3.5" aria-hidden="true" />
              Abrir Orçamento
            </button>
          </div>
        </div>

        {upcomingTasks.length === 0 ? (
          <p className="py-6 text-center text-sm text-[#64748B] dark:text-[#94A3B8]">
            Todas as atividades deste filtro estão concluídas.
          </p>
        ) : (
          <div className="mt-3 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#EAE7DF] text-[#52606D] dark:border-[#253349] dark:text-[#94A3B8]">
                  <th className="py-2.5 pr-4 font-semibold">Atividade</th>
                  <th className="py-2.5 pr-4 font-semibold">Parte do Livro</th>
                  <th className="py-2.5 pr-4 font-semibold">Janela</th>
                  <th className="py-2.5 pr-4 font-semibold">Status</th>
                  <th className="py-2.5 text-right font-semibold">Conclusão</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE7DF] dark:divide-[#253349]">
                {upcomingTasks.map((t) => {
                  const meta = getPillarMeta(t.pillarId);
                  return (
                    <tr key={t.id} className="hover:bg-[#FAF9F6] dark:hover:bg-[#111927]/60">
                      <td className="py-2.5 pr-4 font-medium text-[#12263A] dark:text-[#F1F5F9]">
                        {t.title}
                      </td>
                      <td className="py-2.5 pr-4 text-[#52606D] whitespace-nowrap dark:text-[#94A3B8]">
                        {meta.shortLabel}
                      </td>
                      <td className="py-2.5 pr-4 font-mono text-[#334155] whitespace-nowrap tabular-nums dark:text-[#CBD5E1]">
                        {formatShortBrDate(t.startDate)} → {formatShortBrDate(t.endDate)}
                      </td>
                      <td
                        className={`py-2.5 pr-4 font-medium whitespace-nowrap ${
                          t.status === 'atrasada'
                            ? 'text-[#A61C1C] dark:text-[#F87171]'
                            : t.status === 'em_andamento'
                              ? 'text-[#1E5F8A] dark:text-[#60A5FA]'
                              : 'text-[#64748B] dark:text-[#94A3B8]'
                        }`}
                      >
                        {TASK_STATUS_LABELS[t.status]}
                      </td>
                      <td className="py-2.5 text-right font-mono font-semibold text-[#12263A] tabular-nums dark:text-[#F1F5F9]">
                        {t.progress}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};
