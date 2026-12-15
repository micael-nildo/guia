import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Download,
  GripVertical,
  Plus,
  Search,
  Trash2,
} from 'lucide-react';
import {
  BOOK_PILLARS,
  BookPillarId,
  computeTimelineBounds,
  diffDays,
  formatShortBrDate,
  GanttTask,
  getPillarMeta,
  parseIsoDate,
  resizeTaskEnd,
  resizeTaskStart,
  shiftTaskDates,
  TASK_STATUS_LABELS,
  TaskStatus,
  tasksToCsv,
  validateTaskInput,
} from '../../utils/planningLogic';
import { downloadTextFile } from '../../utils/attachmentStore';

interface GanttScheduleViewProps {
  tasks: GanttTask[];
  onAddTask: (task: Omit<GanttTask, 'id' | 'orderIndex'>) => Promise<void>;
  onUpdateTask: (id: string, patch: Partial<Omit<GanttTask, 'id'>>) => Promise<void>;
  onDeleteTask: (id: string) => Promise<void>;
  onReorderTasks: (orderedIds: string[]) => Promise<void>;
}

type ZoomLevel = 'week' | 'month' | 'quarter';
type DragMode = 'move' | 'resize-start' | 'resize-end';

interface ActiveDrag {
  taskId: string;
  mode: DragMode;
  originClientX: number;
  origStart: string;
  origEnd: string;
  previewStart: string;
  previewEnd: string;
}

const ZOOM_PX_PER_DAY: Record<ZoomLevel, number> = {
  week: 16,
  month: 9,
  quarter: 5,
};

const MONTH_PT = ['Jan', 'Fev', 'Mar', 'Abr', 'Mai', 'Jun', 'Jul', 'Ago', 'Set', 'Out', 'Nov', 'Dez'];

export const GanttScheduleView: React.FC<GanttScheduleViewProps> = ({
  tasks,
  onAddTask,
  onUpdateTask,
  onDeleteTask,
  onReorderTasks,
}) => {
  const [zoom, setZoom] = useState<ZoomLevel>('month');
  const [filterPillar, setFilterPillar] = useState<'all' | BookPillarId>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | TaskStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Add Task Form State
  const [newPillar, setNewPillar] = useState<BookPillarId>('cap1');
  const [newTitle, setNewTitle] = useState('');
  const [newPhase, setNewPhase] = useState('Fase 1 · Planejamento');
  const [newAssignee, setNewAssignee] = useState('Equipe Técnica');
  const [newStart, setNewStart] = useState('2026-03-01');
  const [newEnd, setNewEnd] = useState('2026-03-21');
  const [newProgress, setNewProgress] = useState(0);
  const [newStatus, setNewStatus] = useState<TaskStatus>('nao_iniciada');
  const [newNotes, setNewNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  // Dragging state for timeline bars & row reordering
  const [activeDrag, setActiveDrag] = useState<ActiveDrag | null>(null);
  const [dragRowId, setDragRowId] = useState<string | null>(null);
  const dragRef = useRef<ActiveDrag | null>(null);

  const pxPerDay = ZOOM_PX_PER_DAY[zoom];

  const visibleTasks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return tasks.filter((t) => {
      if (filterPillar !== 'all' && t.pillarId !== filterPillar) return false;
      if (filterStatus !== 'all' && t.status !== filterStatus) return false;
      if (
        q &&
        !t.title.toLowerCase().includes(q) &&
        !t.phase.toLowerCase().includes(q) &&
        !t.assignee.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tasks, filterPillar, filterStatus, searchQuery]);

  const timelineBounds = useMemo(() => computeTimelineBounds(tasks, 10, 21), [tasks]);
  const timelineWidthPx = timelineBounds.totalDays * pxPerDay;

  const monthSegments = useMemo(() => {
    const segs: { key: string; label: string; leftPx: number; widthPx: number }[] = [];
    const startDt = parseIsoDate(timelineBounds.minDate);
    const endDt = parseIsoDate(timelineBounds.maxDate);
    let y = startDt.getUTCFullYear();
    let m = startDt.getUTCMonth();
    const endY = endDt.getUTCFullYear();
    const endM = endDt.getUTCMonth();

    let guard = 0;
    while ((y < endY || (y === endY && m <= endM)) && guard < 30) {
      guard += 1;
      const firstOfMonth = new Date(Date.UTC(y, m, 1));
      const lastOfMonth = new Date(Date.UTC(y, m + 1, 0));
      const segStart = firstOfMonth < startDt ? startDt : firstOfMonth;
      const segEnd = lastOfMonth > endDt ? endDt : lastOfMonth;
      const startOffsetDays = Math.round((segStart.getTime() - startDt.getTime()) / 86_400_000);
      const spanDays = Math.max(1, Math.round((segEnd.getTime() - segStart.getTime()) / 86_400_000) + 1);

      segs.push({
        key: `${y}-${m}`,
        label: `${MONTH_PT[m]} ${y}`,
        leftPx: startOffsetDays * pxPerDay,
        widthPx: spanDays * pxPerDay,
      });

      m += 1;
      if (m > 11) {
        m = 0;
        y += 1;
      }
    }
    return segs;
  }, [timelineBounds, pxPerDay]);

  const beginBarDrag = (
    e: React.PointerEvent<HTMLElement>,
    task: GanttTask,
    mode: DragMode
  ) => {
    e.stopPropagation();
    e.preventDefault();
    const target = e.currentTarget;
    target.setPointerCapture?.(e.pointerId);

    const state: ActiveDrag = {
      taskId: task.id,
      mode,
      originClientX: e.clientX,
      origStart: task.startDate,
      origEnd: task.endDate,
      previewStart: task.startDate,
      previewEnd: task.endDate,
    };
    dragRef.current = state;
    setActiveDrag(state);

    const onMove = (ev: PointerEvent) => {
      const cur = dragRef.current;
      if (!cur) return;
      const deltaPx = ev.clientX - cur.originClientX;
      const deltaDays = Math.round(deltaPx / pxPerDay);
      let next = { startDate: cur.origStart, endDate: cur.origEnd };
      if (cur.mode === 'move') {
        next = shiftTaskDates(cur.origStart, cur.origEnd, deltaDays);
      } else if (cur.mode === 'resize-start') {
        next = resizeTaskStart(cur.origStart, cur.origEnd, deltaDays);
      } else {
        next = resizeTaskEnd(cur.origStart, cur.origEnd, deltaDays);
      }
      if (next.startDate !== cur.previewStart || next.endDate !== cur.previewEnd) {
        const updated: ActiveDrag = {
          ...cur,
          previewStart: next.startDate,
          previewEnd: next.endDate,
        };
        dragRef.current = updated;
        setActiveDrag(updated);
      }
    };

    const onUp = () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      const finished = dragRef.current;
      dragRef.current = null;
      setActiveDrag(null);
      if (
        finished &&
        (finished.previewStart !== finished.origStart || finished.previewEnd !== finished.origEnd)
      ) {
        void onUpdateTask(finished.taskId, {
          startDate: finished.previewStart,
          endDate: finished.previewEnd,
        });
      }
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    window.addEventListener('pointercancel', onUp);
  };

  const handleRowDrop = (targetId: string) => {
    if (!dragRowId || dragRowId === targetId) {
      setDragRowId(null);
      return;
    }
    const ids = tasks.map((t) => t.id);
    const fromIdx = ids.indexOf(dragRowId);
    const toIdx = ids.indexOf(targetId);
    if (fromIdx === -1 || toIdx === -1) {
      setDragRowId(null);
      return;
    }
    const next = [...ids];
    const [moved] = next.splice(fromIdx, 1);
    next.splice(toIdx, 0, moved);
    setDragRowId(null);
    void onReorderTasks(next);
  };

  const handleMoveRowStep = (taskId: string, direction: -1 | 1) => {
    const ids = tasks.map((t) => t.id);
    const idx = ids.indexOf(taskId);
    const nextIdx = idx + direction;
    if (idx === -1 || nextIdx < 0 || nextIdx >= ids.length) return;
    const next = [...ids];
    [next[idx], next[nextIdx]] = [next[nextIdx], next[idx]];
    void onReorderTasks(next);
  };

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault();
    const err = validateTaskInput({
      title: newTitle,
      phase: newPhase,
      assignee: newAssignee,
      startDate: newStart,
      endDate: newEnd,
      progress: newProgress,
    });
    if (err) {
      setFormError(err);
      return;
    }
    setFormError(null);
    await onAddTask({
      pillarId: newPillar,
      title: newTitle.trim(),
      phase: newPhase.trim(),
      assignee: newAssignee.trim(),
      startDate: newStart,
      endDate: newEnd,
      progress: newProgress,
      status: newStatus,
      notes: newNotes.trim(),
    });
    setNewTitle('');
    setNewNotes('');
    setShowAddForm(false);
  };

  const handleDateChange = (task: GanttTask, field: 'startDate' | 'endDate', val: string) => {
    if (!val) return;
    if (field === 'startDate') {
      const nextEnd = val > task.endDate ? val : task.endDate;
      void onUpdateTask(task.id, { startDate: val, endDate: nextEnd });
    } else {
      const nextStart = val < task.startDate ? val : task.startDate;
      void onUpdateTask(task.id, { startDate: nextStart, endDate: val });
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar: Filters, Zoom, Add, Export */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-4 dark:border-[#253349] dark:bg-[#162033]">
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar atividade..."
              aria-label="Buscar atividade no cronograma"
              className="w-48 rounded-md border border-[#DCD8CF] bg-[#FAF9F6] py-1.5 pr-3 pl-8 text-xs text-[#12263A] focus:border-[#1E5F8A] focus:outline-none dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <select
            aria-label="Filtrar por parte do livro"
            value={filterPillar}
            onChange={(e) => setFilterPillar(e.target.value as 'all' | BookPillarId)}
            className="rounded-md border border-[#DCD8CF] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#12263A] focus:border-[#1E5F8A] focus:outline-none dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
          >
            <option value="all">Todas as partes do livro</option>
            {BOOK_PILLARS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.fullLabel}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por status da tarefa"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as 'all' | TaskStatus)}
            className="rounded-md border border-[#DCD8CF] bg-[#FAF9F6] px-2.5 py-1.5 text-xs text-[#12263A] focus:border-[#1E5F8A] focus:outline-none dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
          >
            <option value="all">Todos os status</option>
            {(Object.keys(TASK_STATUS_LABELS) as TaskStatus[]).map((st) => (
              <option key={st} value={st}>
                {TASK_STATUS_LABELS[st]}
              </option>
            ))}
          </select>

          {/* Zoom segmented control */}
          <div
            role="group"
            aria-label="Escala do cronograma"
            className="inline-flex rounded-md bg-[#F4F2EC] p-0.5 dark:bg-[#0E1520]"
          >
            {(
              [
                { id: 'week', label: 'Semana' },
                { id: 'month', label: 'Mês' },
                { id: 'quarter', label: 'Trimestre' },
              ] as { id: ZoomLevel; label: string }[]
            ).map((z) => (
              <button
                key={z.id}
                type="button"
                onClick={() => setZoom(z.id)}
                className={`rounded px-2.5 py-1 text-xs font-medium whitespace-nowrap transition-colors ${
                  zoom === z.id
                    ? 'bg-[#FFFFFF] text-[#12263A] shadow-xs dark:bg-[#1E293B] dark:text-white'
                    : 'text-[#52606D] hover:text-[#12263A] dark:text-[#94A3B8]'
                }`}
              >
                {z.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              downloadTextFile('cronograma_gantt_atlas_tecnico.csv', tasksToCsv(visibleTasks), 'text/csv;charset=utf-8')
            }
            className="inline-flex items-center gap-1.5 rounded-md border border-[#DCD8CF] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#12263A] hover:bg-[#EAE7DF] whitespace-nowrap dark:border-[#334155] dark:bg-[#111927] dark:text-[#E6ECF2]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Exportar CSV
          </button>
          <button
            type="button"
            onClick={() => {
              setShowAddForm((v) => !v);
              setFormError(null);
            }}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#12263A] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1E5F8A] whitespace-nowrap dark:bg-[#1E5F8A] dark:hover:bg-[#2574A9]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {showAddForm ? 'Fechar formulário' : 'Nova atividade'}
          </button>
        </div>
      </div>

      {/* New Task Composer */}
      {showAddForm && (
        <form
          onSubmit={handleCreateTask}
          className="grid gap-3 rounded-xl border border-[#DCD8CF] bg-[#FAF9F6] p-5 dark:border-[#253349] dark:bg-[#111927] sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="sm:col-span-2">
            <label htmlFor="gantt-new-title" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Título da atividade
            </label>
            <input
              id="gantt-new-title"
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="Ex.: Ensaio de carga na asa 6g e registro de vídeo"
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-3 py-1.5 text-xs text-[#12263A] focus:border-[#1E5F8A] focus:outline-none dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <div>
            <label htmlFor="gantt-new-pillar" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Parte do Livro
            </label>
            <select
              id="gantt-new-pillar"
              value={newPillar}
              onChange={(e) => setNewPillar(e.target.value as BookPillarId)}
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-2.5 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            >
              {BOOK_PILLARS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.fullLabel}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="gantt-new-assignee" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Responsável / Equipe
            </label>
            <input
              id="gantt-new-assignee"
              type="text"
              value={newAssignee}
              onChange={(e) => setNewAssignee(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-3 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <div>
            <label htmlFor="gantt-new-start" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Data inicial
            </label>
            <input
              id="gantt-new-start"
              type="date"
              value={newStart}
              onChange={(e) => setNewStart(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-3 py-1.5 font-mono text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <div>
            <label htmlFor="gantt-new-end" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Data final
            </label>
            <input
              id="gantt-new-end"
              type="date"
              value={newEnd}
              onChange={(e) => setNewEnd(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-3 py-1.5 font-mono text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <div>
            <label htmlFor="gantt-new-phase" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Fase / Marco
            </label>
            <input
              id="gantt-new-phase"
              type="text"
              value={newPhase}
              onChange={(e) => setNewPhase(e.target.value)}
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-3 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <div className="flex items-end gap-2">
            <div className="flex-1">
              <label htmlFor="gantt-new-status" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                Status
              </label>
              <select
                id="gantt-new-status"
                value={newStatus}
                onChange={(e) => setNewStatus(e.target.value as TaskStatus)}
                className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-2 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
              >
                {(Object.keys(TASK_STATUS_LABELS) as TaskStatus[]).map((st) => (
                  <option key={st} value={st}>
                    {TASK_STATUS_LABELS[st]}
                  </option>
                ))}
              </select>
            </div>
            <div className="w-20">
              <label htmlFor="gantt-new-prog" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                %
              </label>
              <input
                id="gantt-new-prog"
                type="number"
                min={0}
                max={100}
                value={newProgress}
                onChange={(e) => setNewProgress(Number(e.target.value))}
                className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-2 py-1.5 font-mono text-xs text-[#12263A] tabular-nums dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 sm:col-span-2 lg:col-span-4">
            <p className="text-xs text-[#52606D] dark:text-[#94A3B8]">
              {formError ? (
                <span role="alert" className="font-medium text-[#A61C1C] dark:text-[#F87171]">
                  {formError}
                </span>
              ) : (
                'Arraste as barras ou bordas diretamente no gráfico Gantt abaixo para recalcular datas.'
              )}
            </p>
            <button
              type="submit"
              className="rounded-md bg-[#12263A] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E5F8A] dark:bg-[#1E5F8A]"
            >
              Salvar atividade no Gantt
            </button>
          </div>
        </form>
      )}

      {/* Interactive Split Gantt Board */}
      <div className="overflow-hidden rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE7DF] bg-[#FAF9F6] px-4 py-2.5 text-xs text-[#52606D] dark:border-[#253349] dark:bg-[#111927] dark:text-[#94A3B8]">
          <span>
            Arraste o corpo da barra para mover datas · Arraste as extremidades esquerda/direita para redimensionar a duração · Arraste as linhas para reordenar
          </span>
          <span className="font-mono tabular-nums">
            {visibleTasks.length} {visibleTasks.length === 1 ? 'atividade' : 'atividades'}
          </span>
        </div>

        {visibleTasks.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-[#12263A] dark:text-[#F1F5F9]">
              Nenhuma atividade encontrada para os filtros atuais.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilterPillar('all');
                setFilterStatus('all');
                setSearchQuery('');
              }}
              className="mt-3 rounded-md border border-[#DCD8CF] px-3 py-1.5 text-xs font-medium text-[#12263A] hover:bg-[#F4F2EC] dark:border-[#334155] dark:text-[#E6ECF2]"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <div className="min-w-[1040px]">
              {/* Header Row */}
              <div className="flex border-b border-[#DCD8CF] bg-[#FAF9F6] text-[11px] font-semibold text-[#4A5568] dark:border-[#253349] dark:bg-[#111927] dark:text-[#94A3B8]">
                <div className="sticky left-0 z-10 flex w-[532px] shrink-0 items-center gap-2 border-r border-[#DCD8CF] bg-[#FAF9F6] px-3 py-2.5 dark:border-[#253349] dark:bg-[#111927]">
                  <span className="w-8">Ord.</span>
                  <span className="flex-1">Atividade &amp; Parte do Livro</span>
                  <span className="w-[108px] text-center">Início</span>
                  <span className="w-[108px] text-center">Fim</span>
                  <span className="w-14 text-center">%</span>
                  <span className="w-6" />
                </div>
                <div
                  className="relative h-9 shrink-0"
                  style={{ width: `${timelineWidthPx}px` }}
                >
                  {monthSegments.map((seg) => (
                    <div
                      key={seg.key}
                      style={{ left: `${seg.leftPx}px`, width: `${seg.widthPx}px` }}
                      className="absolute top-0 bottom-0 flex items-center border-r border-[#EAE7DF] px-2 font-mono text-[11px] font-medium text-[#4A5568] dark:border-[#253349] dark:text-[#94A3B8]"
                    >
                      <span className="truncate">{seg.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Task Rows */}
              <div className="divide-y divide-[#EAE7DF] dark:divide-[#253349]">
                {visibleTasks.map((task, idx) => {
                  const meta = getPillarMeta(task.pillarId);
                  const isDraggingThis = activeDrag?.taskId === task.id;
                  const shownStart = isDraggingThis ? activeDrag.previewStart : task.startDate;
                  const shownEnd = isDraggingThis ? activeDrag.previewEnd : task.endDate;
                  const offsetDays = diffDays(timelineBounds.minDate, shownStart);
                  const spanDays = Math.max(1, diffDays(shownStart, shownEnd) + 1);
                  const barLeft = offsetDays * pxPerDay;
                  const barWidth = Math.max(24, spanDays * pxPerDay);

                  return (
                    <div
                      key={task.id}
                      data-testid={`gantt-row-${task.id}`}
                      draggable
                      onDragStart={() => setDragRowId(task.id)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => handleRowDrop(task.id)}
                      className={`flex items-center text-xs transition-colors ${
                        dragRowId === task.id
                          ? 'bg-[#EAE7DF]/60 dark:bg-[#1E293B]/60'
                          : 'hover:bg-[#FAF9F6] dark:hover:bg-[#111927]/50'
                      }`}
                    >
                      {/* Left Sticky Task Metadata & Date Controls */}
                      <div className="sticky left-0 z-10 flex w-[532px] shrink-0 items-center gap-2 border-r border-[#DCD8CF] bg-[#FFFFFF] px-3 py-2 dark:border-[#253349] dark:bg-[#162033]">
                        <div className="flex w-8 shrink-0 flex-col items-center">
                          <GripVertical
                            className="h-3.5 w-3.5 cursor-grab text-[#94A3B8]"
                            aria-hidden="true"
                          />
                          <div className="flex gap-0.5">
                            <button
                              type="button"
                              onClick={() => handleMoveRowStep(task.id, -1)}
                              disabled={idx === 0}
                              aria-label={`Mover '${task.title}' para cima`}
                              className="text-[#64748B] hover:text-[#12263A] disabled:opacity-30 dark:hover:text-white"
                            >
                              <ArrowUp className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleMoveRowStep(task.id, 1)}
                              disabled={idx === visibleTasks.length - 1}
                              aria-label={`Mover '${task.title}' para baixo`}
                              className="text-[#64748B] hover:text-[#12263A] disabled:opacity-30 dark:hover:text-white"
                            >
                              <ArrowDown className="h-3 w-3" />
                            </button>
                          </div>
                        </div>

                        <div className="min-w-0 flex-1">
                          <p
                            className="truncate font-medium text-[#12263A] dark:text-[#F1F5F9]"
                            title={task.title}
                          >
                            {task.title}
                          </p>
                          <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#64748B] dark:text-[#94A3B8]">
                            <span
                              className="inline-block h-2 w-2 shrink-0 rounded-xs"
                              style={{ backgroundColor: meta.color }}
                              aria-hidden="true"
                            />
                            <span className="truncate">{meta.shortLabel}</span>
                            <span aria-hidden="true">·</span>
                            <select
                              aria-label={`Status de ${task.title}`}
                              value={task.status}
                              onChange={(e) => {
                                const nextStatus = e.target.value as TaskStatus;
                                const nextProgress =
                                  nextStatus === 'concluida'
                                    ? 100
                                    : nextStatus === 'nao_iniciada'
                                      ? 0
                                      : task.progress;
                                void onUpdateTask(task.id, {
                                  status: nextStatus,
                                  progress: nextProgress,
                                });
                              }}
                              className="bg-transparent text-[11px] font-medium text-[#334155] focus:outline-none dark:text-[#CBD5E1]"
                            >
                              {(Object.keys(TASK_STATUS_LABELS) as TaskStatus[]).map((st) => (
                                <option
                                  key={st}
                                  value={st}
                                  className="bg-white text-[#12263A] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
                                >
                                  {TASK_STATUS_LABELS[st]}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <input
                          type="date"
                          aria-label={`Data inicial de ${task.title}`}
                          value={shownStart}
                          onChange={(e) => handleDateChange(task, 'startDate', e.target.value)}
                          className="w-[108px] shrink-0 rounded border border-[#EAE7DF] bg-[#FAF9F6] px-1.5 py-1 font-mono text-[11px] text-[#12263A] tabular-nums dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#E6ECF2]"
                        />

                        <input
                          type="date"
                          aria-label={`Data final de ${task.title}`}
                          value={shownEnd}
                          onChange={(e) => handleDateChange(task, 'endDate', e.target.value)}
                          className="w-[108px] shrink-0 rounded border border-[#EAE7DF] bg-[#FAF9F6] px-1.5 py-1 font-mono text-[11px] text-[#12263A] tabular-nums dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#E6ECF2]"
                        />

                        <div className="flex w-14 shrink-0 items-center justify-center">
                          <input
                            type="number"
                            min={0}
                            max={100}
                            aria-label={`Progresso de ${task.title}`}
                            value={task.progress}
                            onChange={(e) => {
                              const p = Math.min(100, Math.max(0, Number(e.target.value) || 0));
                              const nextStatus: TaskStatus =
                                p === 100
                                  ? 'concluida'
                                  : p > 0 && task.status === 'nao_iniciada'
                                    ? 'em_andamento'
                                    : task.status;
                              void onUpdateTask(task.id, { progress: p, status: nextStatus });
                            }}
                            className="w-14 rounded border border-[#EAE7DF] bg-[#FAF9F6] px-1.5 py-1 text-center font-mono text-[11px] text-[#12263A] tabular-nums dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#E6ECF2]"
                          />
                        </div>

                        <button
                          type="button"
                          onClick={() => void onDeleteTask(task.id)}
                          aria-label={`Excluir atividade ${task.title}`}
                          className="shrink-0 rounded p-1 text-[#94A3B8] hover:text-[#A61C1C] dark:hover:text-[#F87171]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Right Interactive Drag-and-Drop Timeline Track */}
                      <div
                        className="relative h-12 shrink-0 select-none"
                        style={{ width: `${timelineWidthPx}px` }}
                      >
                        {/* Month vertical separators */}
                        {monthSegments.map((seg) => (
                          <div
                            key={seg.key}
                            style={{ left: `${seg.leftPx}px`, width: `${seg.widthPx}px` }}
                            className="pointer-events-none absolute top-0 bottom-0 border-r border-[#F0EDE6] dark:border-[#1E293B]"
                          />
                        ))}

                        {/* Draggable Gantt Bar */}
                        <div
                          data-testid={`gantt-bar-${task.id}`}
                          onPointerDown={(e) => beginBarDrag(e, task, 'move')}
                          title={`${task.title} (${formatShortBrDate(shownStart)} → ${formatShortBrDate(shownEnd)} · ${spanDays}d · ${task.progress}%)`}
                          style={{
                            left: `${barLeft}px`,
                            width: `${barWidth}px`,
                            backgroundColor:
                              task.status === 'atrasada' ? '#A61C1C' : meta.color,
                          }}
                          className={`group absolute top-2.5 flex h-7 cursor-grab items-center overflow-hidden rounded-md text-[11px] font-medium text-white shadow-xs active:cursor-grabbing ${
                            isDraggingThis ? 'ring-2 ring-[#12263A] dark:ring-white z-20' : ''
                          }`}
                        >
                          {/* Progress Fill Overlay */}
                          <div
                            className="pointer-events-none absolute top-0 bottom-0 left-0 bg-black/22"
                            style={{ width: `${Math.min(100, Math.max(0, task.progress))}%` }}
                          />

                          {/* Left Resize Handle */}
                          <button
                            type="button"
                            aria-label={`Redimensionar data inicial de ${task.title}`}
                            onPointerDown={(e) => beginBarDrag(e, task, 'resize-start')}
                            className="relative z-10 h-full w-2.5 shrink-0 cursor-ew-resize bg-white/0 transition-colors hover:bg-white/35"
                          />

                          {/* Label inside bar */}
                          <span className="pointer-events-none relative z-10 flex-1 truncate px-1.5 font-mono text-[10px] tabular-nums">
                            {spanDays}d · {task.progress}%
                          </span>

                          {/* Right Resize Handle */}
                          <button
                            type="button"
                            aria-label={`Redimensionar data final de ${task.title}`}
                            onPointerDown={(e) => beginBarDrag(e, task, 'resize-end')}
                            className="relative z-10 h-full w-2.5 shrink-0 cursor-ew-resize bg-white/0 transition-colors hover:bg-white/35"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
