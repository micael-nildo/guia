export type BookPillarId =
  | 'cap1'
  | 'cap2'
  | 'cap3'
  | 'cap4'
  | 'v1_aeronave'
  | 'v2_formula'
  | 'v3_foguete'
  | 'v4_cubesat'
  | 'v5_moto'
  | 'midia';

export type TaskStatus = 'nao_iniciada' | 'em_andamento' | 'concluida' | 'atrasada';

export type BudgetCategory =
  | 'Hardware e BOM'
  | 'Materiais e Manufatura'
  | 'Infraestrutura'
  | 'Ferramentas e Software'
  | 'Testes e Certificação'
  | 'Mídia e Documentação';

export type BudgetStatus = 'planejado' | 'cotado' | 'aprovado' | 'pago';

export interface GanttTask {
  id: string;
  pillarId: BookPillarId;
  title: string;
  phase: string;
  assignee: string;
  startDate: string; // YYYY-MM-DD
  endDate: string; // YYYY-MM-DD
  progress: number; // 0..100
  status: TaskStatus;
  orderIndex: number;
  notes: string;
}

export interface BudgetItem {
  id: string;
  pillarId: BookPillarId;
  description: string;
  category: BudgetCategory;
  unit: string;
  quantity: number;
  unitCost: number;
  actualCost: number;
  status: BudgetStatus;
  supplier: string;
}

export interface PillarMeta {
  id: BookPillarId;
  shortLabel: string;
  fullLabel: string;
  color: string;
  group: 'livro' | 'veiculos' | 'midia';
}

export const BOOK_PILLARS: PillarMeta[] = [
  { id: 'cap1', shortLabel: 'Cap. 1 · Planej.', fullLabel: 'Cap. 1 — Planejamento e Rotina', color: '#1E5F8A', group: 'livro' },
  { id: 'cap2', shortLabel: 'Cap. 2 · Estudo', fullLabel: 'Cap. 2 — Estudo FSRS e Editais', color: '#2B7A78', group: 'livro' },
  { id: 'cap3', shortLabel: 'Cap. 3 · Empreend.', fullLabel: 'Cap. 3 — Empreender e Sede', color: '#B45309', group: 'livro' },
  { id: 'cap4', shortLabel: 'Cap. 4 · Artes', fullLabel: 'Cap. 4 — Produção Artística', color: '#6D28D9', group: 'livro' },
  { id: 'v1_aeronave', shortLabel: '5.1 Aeronave', fullLabel: '5.1 — Aeronave RC / VANT', color: '#0284C7', group: 'veiculos' },
  { id: 'v2_formula', shortLabel: '5.2 Formula', fullLabel: '5.2 — Formula 1 & Student', color: '#DC2626', group: 'veiculos' },
  { id: 'v3_foguete', shortLabel: '5.3 Foguete', fullLabel: '5.3 — Foguete Mojave Sphinx', color: '#EA580C', group: 'veiculos' },
  { id: 'v4_cubesat', shortLabel: '5.4 CubeSat', fullLabel: '5.4 — Satélite CubeSat 1U/3U', color: '#0F766E', group: 'veiculos' },
  { id: 'v5_moto', shortLabel: '5.5 Moto', fullLabel: '5.5 — Motocicleta Esportiva', color: '#475569', group: 'veiculos' },
  { id: 'midia', shortLabel: 'Mídia & Docs', fullLabel: 'Mídia (25 IMG · 27 VID) e Docs', color: '#1B6B46', group: 'midia' },
];

export const BUDGET_CATEGORIES: BudgetCategory[] = [
  'Hardware e BOM',
  'Materiais e Manufatura',
  'Infraestrutura',
  'Ferramentas e Software',
  'Testes e Certificação',
  'Mídia e Documentação',
];

export const TASK_STATUS_LABELS: Record<TaskStatus, string> = {
  nao_iniciada: 'Não iniciada',
  em_andamento: 'Em andamento',
  concluida: 'Concluída',
  atrasada: 'Atrasada',
};

export const BUDGET_STATUS_LABELS: Record<BudgetStatus, string> = {
  planejado: 'Planejado',
  cotado: 'Cotado',
  aprovado: 'Aprovado',
  pago: 'Pago',
};

const ISO_DATE_RE = /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/;
const DAY_MS = 86_400_000;

export function getPillarMeta(id: BookPillarId): PillarMeta {
  return BOOK_PILLARS.find((p) => p.id === id) ?? BOOK_PILLARS[0];
}

export function isValidIsoDateString(value: string): boolean {
  if (!ISO_DATE_RE.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const dt = new Date(Date.UTC(y, m - 1, d));
  return (
    dt.getUTCFullYear() === y &&
    dt.getUTCMonth() === m - 1 &&
    dt.getUTCDate() === d
  );
}

export function parseIsoDate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

export function formatIsoDate(date: Date): string {
  const y = date.getUTCFullYear();
  const m = String(date.getUTCMonth() + 1).padStart(2, '0');
  const d = String(date.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatShortBrDate(iso: string): string {
  if (!isValidIsoDateString(iso)) return iso;
  const [y, m, d] = iso.split('-');
  return `${d}/${m}/${y.slice(2)}`;
}

export function diffDays(startIso: string, endIso: string): number {
  const s = parseIsoDate(startIso).getTime();
  const e = parseIsoDate(endIso).getTime();
  return Math.round((e - s) / DAY_MS);
}

export function addDays(iso: string, deltaDays: number): string {
  const t = parseIsoDate(iso).getTime() + Math.round(deltaDays) * DAY_MS;
  return formatIsoDate(new Date(t));
}

export function shiftTaskDates(
  startIso: string,
  endIso: string,
  deltaDays: number
): { startDate: string; endDate: string } {
  const duration = Math.max(0, diffDays(startIso, endIso));
  const nextStart = addDays(startIso, deltaDays);
  const nextEnd = addDays(nextStart, duration);
  return { startDate: nextStart, endDate: nextEnd };
}

export function resizeTaskStart(
  startIso: string,
  endIso: string,
  deltaDays: number
): { startDate: string; endDate: string } {
  const candidate = addDays(startIso, deltaDays);
  if (diffDays(candidate, endIso) < 0) {
    return { startDate: endIso, endDate: endIso };
  }
  return { startDate: candidate, endDate: endIso };
}

export function resizeTaskEnd(
  startIso: string,
  endIso: string,
  deltaDays: number
): { startDate: string; endDate: string } {
  const candidate = addDays(endIso, deltaDays);
  if (diffDays(startIso, candidate) < 0) {
    return { startDate: startIso, endDate: startIso };
  }
  return { startDate: startIso, endDate: candidate };
}

export function computeTimelineBounds(
  tasks: GanttTask[],
  padBeforeDays = 7,
  padAfterDays = 14
): { minDate: string; maxDate: string; totalDays: number } {
  if (tasks.length === 0) {
    const start = '2026-01-01';
    const end = '2026-06-30';
    return { minDate: start, maxDate: end, totalDays: diffDays(start, end) + 1 };
  }
  let minIso = tasks[0].startDate;
  let maxIso = tasks[0].endDate;
  for (const t of tasks) {
    if (t.startDate < minIso) minIso = t.startDate;
    if (t.endDate > maxIso) maxIso = t.endDate;
  }
  const minDate = addDays(minIso, -padBeforeDays);
  const maxDate = addDays(maxIso, padAfterDays);
  const totalDays = Math.max(30, diffDays(minDate, maxDate) + 1);
  return { minDate, maxDate, totalDays };
}

export function calcPlannedTotal(item: Pick<BudgetItem, 'quantity' | 'unitCost'>): number {
  const qty = Number.isFinite(item.quantity) ? Math.max(0, item.quantity) : 0;
  const cost = Number.isFinite(item.unitCost) ? Math.max(0, item.unitCost) : 0;
  return Math.round(qty * cost * 100) / 100;
}

export function calcBudgetVariance(planned: number, actual: number): {
  balance: number;
  variancePct: number;
  overBudget: boolean;
} {
  const balance = Math.round((planned - actual) * 100) / 100;
  const variancePct = planned > 0 ? Math.round(((actual - planned) / planned) * 1000) / 10 : 0;
  return {
    balance,
    variancePct,
    overBudget: actual > planned,
  };
}

export interface DashboardMetrics {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  delayedTasks: number;
  avgProgressPct: number;
  totalPlannedBudget: number;
  totalActualBudget: number;
  budgetBalance: number;
  budgetUtilizationPct: number;
  scheduleSpanDays: number;
  earliestStart: string;
  latestEnd: string;
}

export function computeDashboardMetrics(
  tasks: GanttTask[],
  budgetItems: BudgetItem[]
): DashboardMetrics {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.status === 'concluida' || t.progress >= 100).length;
  const delayedTasks = tasks.filter((t) => t.status === 'atrasada').length;
  const inProgressTasks = tasks.filter((t) => t.status === 'em_andamento').length;
  const avgProgressPct =
    totalTasks > 0
      ? Math.round((tasks.reduce((sum, t) => sum + Math.min(100, Math.max(0, t.progress)), 0) / totalTasks) * 10) / 10
      : 0;

  let totalPlannedBudget = 0;
  let totalActualBudget = 0;
  for (const b of budgetItems) {
    totalPlannedBudget += calcPlannedTotal(b);
    totalActualBudget += Number.isFinite(b.actualCost) ? Math.max(0, b.actualCost) : 0;
  }
  totalPlannedBudget = Math.round(totalPlannedBudget * 100) / 100;
  totalActualBudget = Math.round(totalActualBudget * 100) / 100;
  const budgetBalance = Math.round((totalPlannedBudget - totalActualBudget) * 100) / 100;
  const budgetUtilizationPct =
    totalPlannedBudget > 0 ? Math.round((totalActualBudget / totalPlannedBudget) * 1000) / 10 : 0;

  let earliestStart = '—';
  let latestEnd = '—';
  let scheduleSpanDays = 0;
  if (tasks.length > 0) {
    earliestStart = tasks.reduce((min, t) => (t.startDate < min ? t.startDate : min), tasks[0].startDate);
    latestEnd = tasks.reduce((max, t) => (t.endDate > max ? t.endDate : max), tasks[0].endDate);
    scheduleSpanDays = Math.max(1, diffDays(earliestStart, latestEnd) + 1);
  }

  return {
    totalTasks,
    completedTasks,
    inProgressTasks,
    delayedTasks,
    avgProgressPct,
    totalPlannedBudget,
    totalActualBudget,
    budgetBalance,
    budgetUtilizationPct,
    scheduleSpanDays,
    earliestStart,
    latestEnd,
  };
}

export interface PillarChartDatum {
  pillarId: BookPillarId;
  name: string;
  progress: number;
  taskCount: number;
  plannedBudget: number;
  actualBudget: number;
  color: string;
}

export function computePillarMetrics(
  tasks: GanttTask[],
  budgetItems: BudgetItem[]
): PillarChartDatum[] {
  return BOOK_PILLARS.map((p) => {
    const pTasks = tasks.filter((t) => t.pillarId === p.id);
    const pBudget = budgetItems.filter((b) => b.pillarId === p.id);
    const progress =
      pTasks.length > 0
        ? Math.round(pTasks.reduce((s, t) => s + t.progress, 0) / pTasks.length)
        : 0;
    const plannedBudget = Math.round(pBudget.reduce((s, b) => s + calcPlannedTotal(b), 0));
    const actualBudget = Math.round(pBudget.reduce((s, b) => s + Math.max(0, b.actualCost), 0));
    return {
      pillarId: p.id,
      name: p.shortLabel,
      progress,
      taskCount: pTasks.length,
      plannedBudget,
      actualBudget,
      color: p.color,
    };
  });
}

export interface CategoryChartDatum {
  category: BudgetCategory;
  planned: number;
  actual: number;
  count: number;
}

export function computeCategoryBreakdown(budgetItems: BudgetItem[]): CategoryChartDatum[] {
  return BUDGET_CATEGORIES.map((cat) => {
    const rows = budgetItems.filter((b) => b.category === cat);
    return {
      category: cat,
      planned: Math.round(rows.reduce((s, r) => s + calcPlannedTotal(r), 0)),
      actual: Math.round(rows.reduce((s, r) => s + Math.max(0, r.actualCost), 0)),
      count: rows.length,
    };
  }).filter((row) => row.planned > 0 || row.actual > 0);
}

export interface TimelineCurvePoint {
  monthKey: string;
  label: string;
  plannedPct: number;
  actualPct: number;
  activeTasks: number;
}

const MONTH_SHORT_PT = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export function computeTimelineCurve(tasks: GanttTask[]): TimelineCurvePoint[] {
  if (tasks.length === 0) return [];
  let minIso = tasks[0].startDate;
  let maxIso = tasks[0].endDate;
  for (const t of tasks) {
    if (t.startDate < minIso) minIso = t.startDate;
    if (t.endDate > maxIso) maxIso = t.endDate;
  }
  const startDt = parseIsoDate(minIso);
  const endDt = parseIsoDate(maxIso);
  let y = startDt.getUTCFullYear();
  let m = startDt.getUTCMonth();
  const endY = endDt.getUTCFullYear();
  const endM = endDt.getUTCMonth();

  const points: TimelineCurvePoint[] = [];
  let safety = 0;
  while ((y < endY || (y === endY && m <= endM)) && safety < 24) {
    safety += 1;
    const monthStart = new Date(Date.UTC(y, m, 1));
    const monthEnd = new Date(Date.UTC(y, m + 1, 0));
    const monthStartIso = formatIsoDate(monthStart);
    const monthEndIso = formatIsoDate(monthEnd);

    let plannedAccum = 0;
    let actualAccum = 0;
    let activeTasks = 0;

    for (const t of tasks) {
      const dur = Math.max(1, diffDays(t.startDate, t.endDate) + 1);
      if (t.startDate <= monthEndIso && t.endDate >= monthStartIso) {
        activeTasks += 1;
      }
      let plannedFrac = 0;
      if (t.endDate <= monthEndIso) {
        plannedFrac = 1;
      } else if (t.startDate <= monthEndIso) {
        plannedFrac = Math.min(1, Math.max(0, (diffDays(t.startDate, monthEndIso) + 1) / dur));
      }
      plannedAccum += plannedFrac;
      actualAccum += plannedFrac * (Math.min(100, Math.max(0, t.progress)) / 100);
    }

    points.push({
      monthKey: `${y}-${String(m + 1).padStart(2, '0')}`,
      label: `${MONTH_SHORT_PT[m]}/${String(y).slice(2)}`,
      plannedPct: Math.round((plannedAccum / tasks.length) * 100),
      actualPct: Math.round((actualAccum / tasks.length) * 100),
      activeTasks,
    });

    m += 1;
    if (m > 11) {
      m = 0;
      y += 1;
    }
  }
  return points;
}

export function validateTaskInput(input: {
  title: string;
  phase: string;
  assignee: string;
  startDate: string;
  endDate: string;
  progress: number;
}): string | null {
  if (input.title.trim().length < 2 || input.title.trim().length > 140) {
    return 'Informe um título entre 2 e 140 caracteres.';
  }
  if (input.phase.trim().length < 1 || input.phase.trim().length > 60) {
    return 'Informe a fase ou marco da atividade (até 60 caracteres).';
  }
  if (input.assignee.trim().length < 1 || input.assignee.trim().length > 60) {
    return 'Informe o responsável pela tarefa (até 60 caracteres).';
  }
  if (!isValidIsoDateString(input.startDate) || !isValidIsoDateString(input.endDate)) {
    return 'Datas inicial e final devem estar no formato válido AAAA-MM-DD.';
  }
  if (input.endDate < input.startDate) {
    return 'A data final não pode ser anterior à data inicial.';
  }
  if (!Number.isFinite(input.progress) || input.progress < 0 || input.progress > 100) {
    return 'O progresso deve estar entre 0% e 100%.';
  }
  return null;
}

export function validateBudgetInput(input: {
  description: string;
  unit: string;
  quantity: number;
  unitCost: number;
  actualCost: number;
}): string | null {
  if (input.description.trim().length < 2 || input.description.trim().length > 140) {
    return 'Informe uma descrição entre 2 e 140 caracteres.';
  }
  if (input.unit.trim().length < 1 || input.unit.trim().length > 24) {
    return 'Informe a unidade (ex.: un, kit, m, mês).';
  }
  if (!Number.isFinite(input.quantity) || input.quantity < 0 || input.quantity > 1_000_000) {
    return 'A quantidade deve ser um número igual ou maior que zero.';
  }
  if (!Number.isFinite(input.unitCost) || input.unitCost < 0 || input.unitCost > 100_000_000) {
    return 'O custo unitário deve ser igual ou maior que zero.';
  }
  if (!Number.isFinite(input.actualCost) || input.actualCost < 0 || input.actualCost > 100_000_000) {
    return 'O valor realizado deve ser igual ou maior que zero.';
  }
  return null;
}

export function formatBrl(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 2,
  }).format(Number.isFinite(value) ? value : 0);
}

function escapeCsvCell(val: string | number): string {
  const s = String(val ?? '');
  if (s.includes(',') || s.includes('"') || s.includes('\n')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

export function tasksToCsv(tasks: GanttTask[]): string {
  const header = 'ID,Parte_do_Livro,Fase,Atividade,Responsavel,Data_Inicial,Data_Final,Duracao_Dias,Progresso_Pct,Status,Notas';
  const rows = tasks.map((t) =>
    [
      t.id,
      getPillarMeta(t.pillarId).fullLabel,
      t.phase,
      t.title,
      t.assignee,
      t.startDate,
      t.endDate,
      diffDays(t.startDate, t.endDate) + 1,
      t.progress,
      TASK_STATUS_LABELS[t.status],
      t.notes,
    ]
      .map(escapeCsvCell)
      .join(',')
  );
  return [header, ...rows].join('\n');
}

export function budgetToCsv(items: BudgetItem[]): string {
  const header = 'ID,Parte_do_Livro,Categoria,Descricao,Fornecedor,Unidade,Quantidade,Custo_Unitario_BRL,Total_Previsto_BRL,Realizado_BRL,Saldo_BRL,Status';
  const rows = items.map((b) => {
    const planned = calcPlannedTotal(b);
    const balance = Math.round((planned - b.actualCost) * 100) / 100;
    return [
      b.id,
      getPillarMeta(b.pillarId).fullLabel,
      b.category,
      b.description,
      b.supplier,
      b.unit,
      b.quantity,
      b.unitCost.toFixed(2),
      planned.toFixed(2),
      b.actualCost.toFixed(2),
      balance.toFixed(2),
      BUDGET_STATUS_LABELS[b.status],
    ]
      .map(escapeCsvCell)
      .join(',');
  });
  return [header, ...rows].join('\n');
}
