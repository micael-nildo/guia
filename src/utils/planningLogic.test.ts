import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addDays,
  budgetToCsv,
  calcBudgetVariance,
  calcPlannedTotal,
  computeCategoryBreakdown,
  computeDashboardMetrics,
  computePillarMetrics,
  computeTimelineBounds,
  computeTimelineCurve,
  diffDays,
  resizeTaskEnd,
  resizeTaskStart,
  shiftTaskDates,
  tasksToCsv,
  validateBudgetInput,
  validateTaskInput,
} from './planningLogic';
import { INITIAL_BUDGET_ITEMS, INITIAL_GANTT_TASKS } from '../data/planningSeedData';

test('Gantt date shift preserves exact duration across month boundaries', () => {
  const shifted = shiftTaskDates('2026-01-25', '2026-02-04', 10);
  assert.equal(shifted.startDate, '2026-02-04');
  assert.equal(shifted.endDate, '2026-02-14');
  assert.equal(diffDays(shifted.startDate, shifted.endDate), 10);
});

test('Gantt left/right resize clamps startDate <= endDate', () => {
  const leftClamped = resizeTaskStart('2026-03-01', '2026-03-05', 12);
  assert.equal(leftClamped.startDate, '2026-03-05');
  assert.equal(leftClamped.endDate, '2026-03-05');

  const rightClamped = resizeTaskEnd('2026-03-01', '2026-03-05', -20);
  assert.equal(rightClamped.startDate, '2026-03-01');
  assert.equal(rightClamped.endDate, '2026-03-01');

  const rightExtended = resizeTaskEnd('2026-03-01', '2026-03-05', 7);
  assert.equal(rightExtended.endDate, addDays('2026-03-05', 7));
});

test('Timeline bounds pad before earliest task and after latest task', () => {
  const bounds = computeTimelineBounds(INITIAL_GANTT_TASKS, 7, 14);
  assert.equal(bounds.minDate, '2025-12-29');
  assert.equal(bounds.maxDate, '2026-09-11');
  assert.ok(bounds.totalDays > 240);
});

test('Budget calculations compute exact planned totals and variance', () => {
  const total = calcPlannedTotal({ quantity: 12, unitCost: 350.5 });
  assert.equal(total, 4206);
  const under = calcBudgetVariance(1000, 800);
  assert.equal(under.balance, 200);
  assert.equal(under.variancePct, -20);
  assert.equal(under.overBudget, false);

  const over = calcBudgetVariance(1000, 1250);
  assert.equal(over.balance, -250);
  assert.equal(over.variancePct, 25);
  assert.equal(over.overBudget, true);
});

test('Dashboard metrics, pillar breakdown, category breakdown, and S-curve aggregate seed data', () => {
  const metrics = computeDashboardMetrics(INITIAL_GANTT_TASKS, INITIAL_BUDGET_ITEMS);
  assert.equal(metrics.totalTasks, INITIAL_GANTT_TASKS.length);
  assert.equal(metrics.completedTasks, 1);
  assert.equal(metrics.delayedTasks, 1);
  assert.ok(metrics.totalPlannedBudget > 60000);
  assert.ok(metrics.totalActualBudget > 30000);

  const pillars = computePillarMetrics(INITIAL_GANTT_TASKS, INITIAL_BUDGET_ITEMS);
  assert.equal(pillars.length, 10);
  const cats = computeCategoryBreakdown(INITIAL_BUDGET_ITEMS);
  assert.equal(cats.length, 6);

  const curve = computeTimelineCurve(INITIAL_GANTT_TASKS);
  assert.ok(curve.length >= 8);
  assert.equal(curve[curve.length - 1].plannedPct, 100);
});

test('Validation guards reject invalid dates, empty titles, and negative costs', () => {
  assert.ok(
    validateTaskInput({
      title: 'A',
      phase: 'Fase 1',
      assignee: 'Equipe',
      startDate: '2026-03-01',
      endDate: '2026-03-10',
      progress: 50,
    })
  );
  assert.ok(
    validateTaskInput({
      title: 'Teste Validação',
      phase: 'Fase 1',
      assignee: 'Equipe',
      startDate: '2026-03-10',
      endDate: '2026-03-05',
      progress: 50,
    })
  );
  assert.equal(
    validateTaskInput({
      title: 'Teste Validação',
      phase: 'Fase 1',
      assignee: 'Equipe',
      startDate: '2026-03-05',
      endDate: '2026-03-10',
      progress: 50,
    }),
    null
  );

  assert.ok(
    validateBudgetInput({
      description: 'Item válido',
      unit: 'un',
      quantity: -1,
      unitCost: 100,
      actualCost: 0,
    })
  );
  assert.equal(
    validateBudgetInput({
      description: 'Item válido',
      unit: 'un',
      quantity: 2,
      unitCost: 100,
      actualCost: 50,
    }),
    null
  );
});

test('CSV exports produce valid headers and row counts', () => {
  const tCsv = tasksToCsv(INITIAL_GANTT_TASKS);
  assert.equal(tCsv.split('\n').length, INITIAL_GANTT_TASKS.length + 1);
  const bCsv = budgetToCsv(INITIAL_BUDGET_ITEMS);
  assert.equal(bCsv.split('\n').length, INITIAL_BUDGET_ITEMS.length + 1);
});
