import React, { useMemo, useState } from 'react';
import { Download, Plus, Search, Trash2 } from 'lucide-react';
import {
  BOOK_PILLARS,
  BookPillarId,
  BUDGET_CATEGORIES,
  BUDGET_STATUS_LABELS,
  BudgetCategory,
  BudgetItem,
  BudgetStatus,
  budgetToCsv,
  calcBudgetVariance,
  calcPlannedTotal,
  formatBrl,
  validateBudgetInput,
} from '../../utils/planningLogic';
import { downloadTextFile } from '../../utils/attachmentStore';

interface EditableBudgetTableProps {
  items: BudgetItem[];
  onAddItem: (item: Omit<BudgetItem, 'id'>) => Promise<void>;
  onUpdateItem: (id: string, patch: Partial<Omit<BudgetItem, 'id'>>) => Promise<void>;
  onDeleteItem: (id: string) => Promise<void>;
}

interface BudgetRowProps {
  item: BudgetItem;
  onUpdate: (id: string, patch: Partial<Omit<BudgetItem, 'id'>>) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

const BudgetRow: React.FC<BudgetRowProps> = ({ item, onUpdate, onDelete }) => {
  const [desc, setDesc] = useState(item.description);
  const [supplier, setSupplier] = useState(item.supplier);
  const [unit, setUnit] = useState(item.unit);
  const [qty, setQty] = useState(String(item.quantity));
  const [unitCost, setUnitCost] = useState(String(item.unitCost));
  const [actualCost, setActualCost] = useState(String(item.actualCost));

  // Sync local draft if item updates externally (e.g. cloud sync)
  React.useEffect(() => {
    setDesc(item.description);
    setSupplier(item.supplier);
    setUnit(item.unit);
    setQty(String(item.quantity));
    setUnitCost(String(item.unitCost));
    setActualCost(String(item.actualCost));
  }, [item.description, item.supplier, item.unit, item.quantity, item.unitCost, item.actualCost]);

  const numericQty = Math.max(0, Number(qty) || 0);
  const numericUnitCost = Math.max(0, Number(unitCost) || 0);
  const numericActual = Math.max(0, Number(actualCost) || 0);
  const planned = calcPlannedTotal({ quantity: numericQty, unitCost: numericUnitCost });
  const variance = calcBudgetVariance(planned, numericActual);

  const commitText = (field: 'description' | 'supplier' | 'unit', val: string) => {
    const trimmed = val.trim();
    if (field === 'description') {
      if (trimmed.length < 2) {
        setDesc(item.description);
        return;
      }
      if (trimmed !== item.description) void onUpdate(item.id, { description: trimmed });
    } else if (field === 'unit') {
      if (trimmed.length < 1) {
        setUnit(item.unit);
        return;
      }
      if (trimmed !== item.unit) void onUpdate(item.id, { unit: trimmed });
    } else if (trimmed !== item.supplier) {
      void onUpdate(item.id, { supplier: trimmed });
    }
  };

  const commitNumber = (field: 'quantity' | 'unitCost' | 'actualCost', raw: string) => {
    const n = Math.max(0, Number(raw) || 0);
    if (field === 'quantity' && n !== item.quantity) void onUpdate(item.id, { quantity: n });
    if (field === 'unitCost' && n !== item.unitCost) void onUpdate(item.id, { unitCost: n });
    if (field === 'actualCost' && n !== item.actualCost) void onUpdate(item.id, { actualCost: n });
  };

  return (
    <tr
      data-testid={`budget-row-${item.id}`}
      className="hover:bg-[#FAF9F6] dark:hover:bg-[#111927]/50"
    >
      <td className="px-2 py-2">
        <select
          aria-label={`Parte do livro para ${item.description}`}
          value={item.pillarId}
          onChange={(e) => void onUpdate(item.id, { pillarId: e.target.value as BookPillarId })}
          className="w-[114px] rounded border border-transparent bg-transparent py-1 text-[11px] font-medium text-[#12263A] hover:border-[#DCD8CF] focus:border-[#1E5F8A] focus:bg-white focus:outline-none dark:text-[#E6ECF2] dark:hover:border-[#334155] dark:focus:bg-[#0E1520]"
        >
          {BOOK_PILLARS.map((p) => (
            <option
              key={p.id}
              value={p.id}
              className="bg-white text-[#12263A] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            >
              {p.shortLabel}
            </option>
          ))}
        </select>
      </td>

      <td className="px-2 py-2">
        <input
          type="text"
          aria-label={`Descrição do item ${item.description}`}
          value={desc}
          onChange={(e) => setDesc(e.target.value)}
          onBlur={() => commitText('description', desc)}
          className="w-full min-w-[155px] rounded border border-transparent bg-transparent px-1 py-1 text-xs font-medium text-[#12263A] hover:border-[#DCD8CF] focus:border-[#1E5F8A] focus:bg-white focus:outline-none dark:text-[#F1F5F9] dark:hover:border-[#334155] dark:focus:bg-[#0E1520]"
        />
        <input
          type="text"
          aria-label={`Fornecedor de ${item.description}`}
          value={supplier}
          placeholder="Fornecedor / nota"
          onChange={(e) => setSupplier(e.target.value)}
          onBlur={() => commitText('supplier', supplier)}
          className="mt-0.5 w-full rounded border border-transparent bg-transparent px-1 py-0.5 text-[11px] text-[#64748B] hover:border-[#EAE7DF] focus:border-[#1E5F8A] focus:bg-white focus:outline-none dark:text-[#94A3B8] dark:focus:bg-[#0E1520]"
        />
      </td>

      <td className="px-2 py-2">
        <select
          aria-label={`Categoria de ${item.description}`}
          value={item.category}
          onChange={(e) => void onUpdate(item.id, { category: e.target.value as BudgetCategory })}
          className="w-[126px] rounded border border-transparent bg-transparent py-1 text-[11px] text-[#334155] hover:border-[#DCD8CF] focus:border-[#1E5F8A] focus:bg-white focus:outline-none dark:text-[#CBD5E1] dark:hover:border-[#334155] dark:focus:bg-[#0E1520]"
        >
          {BUDGET_CATEGORIES.map((c) => (
            <option
              key={c}
              value={c}
              className="bg-white text-[#12263A] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            >
              {c}
            </option>
          ))}
        </select>
      </td>

      <td className="px-1.5 py-2">
        <input
          type="text"
          aria-label={`Unidade de ${item.description}`}
          value={unit}
          onChange={(e) => setUnit(e.target.value)}
          onBlur={() => commitText('unit', unit)}
          className="w-11 rounded border border-transparent bg-transparent px-1 py-1 text-center text-[11px] text-[#4A5568] hover:border-[#DCD8CF] focus:border-[#1E5F8A] focus:bg-white focus:outline-none dark:text-[#CBD5E1] dark:focus:bg-[#0E1520]"
        />
      </td>

      <td className="px-1.5 py-2 text-right">
        <input
          type="number"
          min={0}
          step="any"
          aria-label={`Quantidade de ${item.description}`}
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          onBlur={() => commitNumber('quantity', qty)}
          className="w-14 rounded border border-[#EAE7DF] bg-[#FAF9F6] px-1.5 py-1 text-right font-mono text-[11px] text-[#12263A] tabular-nums focus:border-[#1E5F8A] focus:outline-none dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
        />
      </td>

      <td className="px-1.5 py-2 text-right">
        <input
          type="number"
          min={0}
          step="0.01"
          aria-label={`Custo unitário previsto de ${item.description}`}
          value={unitCost}
          onChange={(e) => setUnitCost(e.target.value)}
          onBlur={() => commitNumber('unitCost', unitCost)}
          className="w-[78px] rounded border border-[#EAE7DF] bg-[#FAF9F6] px-1.5 py-1 text-right font-mono text-[11px] text-[#12263A] tabular-nums focus:border-[#1E5F8A] focus:outline-none dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
        />
      </td>

      <td className="px-2 py-2 text-right font-mono text-[11px] font-semibold text-[#12263A] whitespace-nowrap tabular-nums dark:text-[#F8FAFC]">
        {formatBrl(planned)}
      </td>

      <td className="px-1.5 py-2 text-right">
        <input
          type="number"
          min={0}
          step="0.01"
          aria-label={`Valor realizado de ${item.description}`}
          value={actualCost}
          onChange={(e) => setActualCost(e.target.value)}
          onBlur={() => commitNumber('actualCost', actualCost)}
          className="w-[78px] rounded border border-[#EAE7DF] bg-[#FAF9F6] px-1.5 py-1 text-right font-mono text-[11px] text-[#1E5F8A] tabular-nums focus:border-[#1E5F8A] focus:outline-none dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#60A5FA]"
        />
      </td>

      <td className="px-2 py-2 text-right font-mono text-[11px] whitespace-nowrap tabular-nums">
        <span
          className={
            variance.overBudget
              ? 'font-semibold text-[#A61C1C] dark:text-[#F87171]'
              : 'text-[#1B6B46] dark:text-[#34D399]'
          }
        >
          {formatBrl(variance.balance)}
        </span>
        <span className="block text-[10px] text-[#64748B] dark:text-[#94A3B8]">
          {variance.overBudget ? 'Acima' : 'Saldo'} ({variance.variancePct > 0 ? '+' : ''}
          {variance.variancePct}%)
        </span>
      </td>

      <td className="px-1.5 py-2">
        <select
          aria-label={`Status de compra de ${item.description}`}
          value={item.status}
          onChange={(e) => void onUpdate(item.id, { status: e.target.value as BudgetStatus })}
          className="w-[92px] rounded border border-[#EAE7DF] bg-[#FAF9F6] px-1.5 py-1 text-[11px] font-medium text-[#12263A] focus:border-[#1E5F8A] focus:outline-none dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#E6ECF2]"
        >
          {(Object.keys(BUDGET_STATUS_LABELS) as BudgetStatus[]).map((st) => (
            <option key={st} value={st}>
              {BUDGET_STATUS_LABELS[st]}
            </option>
          ))}
        </select>
      </td>

      <td className="px-1.5 py-2 text-right">
        <button
          type="button"
          onClick={() => void onDelete(item.id)}
          aria-label={`Excluir item de orçamento ${item.description}`}
          className="rounded p-1 text-[#94A3B8] hover:text-[#A61C1C] dark:hover:text-[#F87171]"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </td>
    </tr>
  );
};

export const EditableBudgetTable: React.FC<EditableBudgetTableProps> = ({
  items,
  onAddItem,
  onUpdateItem,
  onDeleteItem,
}) => {
  const [filterPillar, setFilterPillar] = useState<'all' | BookPillarId>('all');
  const [filterCategory, setFilterCategory] = useState<'all' | BudgetCategory>('all');
  const [filterStatus, setFilterStatus] = useState<'all' | BudgetStatus>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Add item form state
  const [newPillar, setNewPillar] = useState<BookPillarId>('v1_aeronave');
  const [newDesc, setNewDesc] = useState('');
  const [newCategory, setNewCategory] = useState<BudgetCategory>('Hardware e BOM');
  const [newUnit, setNewUnit] = useState('un');
  const [newQty, setNewQty] = useState('1');
  const [newUnitCost, setNewUnitCost] = useState('500');
  const [newActualCost, setNewActualCost] = useState('0');
  const [newStatus, setNewStatus] = useState<BudgetStatus>('planejado');
  const [newSupplier, setNewSupplier] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  const visibleItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return items.filter((b) => {
      if (filterPillar !== 'all' && b.pillarId !== filterPillar) return false;
      if (filterCategory !== 'all' && b.category !== filterCategory) return false;
      if (filterStatus !== 'all' && b.status !== filterStatus) return false;
      if (
        q &&
        !b.description.toLowerCase().includes(q) &&
        !b.supplier.toLowerCase().includes(q) &&
        !b.category.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [items, filterPillar, filterCategory, filterStatus, searchQuery]);

  const totals = useMemo(() => {
    const planned = visibleItems.reduce((s, b) => s + calcPlannedTotal(b), 0);
    const actual = visibleItems.reduce((s, b) => s + Math.max(0, b.actualCost), 0);
    return {
      planned: Math.round(planned * 100) / 100,
      actual: Math.round(actual * 100) / 100,
      variance: calcBudgetVariance(planned, actual),
    };
  }, [visibleItems]);

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const quantity = Number(newQty);
    const unitCost = Number(newUnitCost);
    const actualCost = Number(newActualCost);
    const err = validateBudgetInput({
      description: newDesc,
      unit: newUnit,
      quantity,
      unitCost,
      actualCost,
    });
    if (err) {
      setFormError(err);
      return;
    }
    setFormError(null);
    await onAddItem({
      pillarId: newPillar,
      description: newDesc.trim(),
      category: newCategory,
      unit: newUnit.trim(),
      quantity,
      unitCost,
      actualCost,
      status: newStatus,
      supplier: newSupplier.trim(),
    });
    setNewDesc('');
    setNewSupplier('');
    setNewQty('1');
    setNewUnitCost('0');
    setNewActualCost('0');
    setShowAddForm(false);
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-3.5 dark:border-[#253349] dark:bg-[#162033]">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-2.5 left-2.5 h-3.5 w-3.5 text-[#64748B]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar item..."
              aria-label="Buscar item no orçamento"
              className="w-36 rounded-md border border-[#DCD8CF] bg-[#FAF9F6] py-1.5 pr-2.5 pl-8 text-xs text-[#12263A] focus:border-[#1E5F8A] focus:outline-none dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <select
            aria-label="Filtrar orçamento por parte do livro"
            value={filterPillar}
            onChange={(e) => setFilterPillar(e.target.value as 'all' | BookPillarId)}
            className="max-w-[160px] rounded-md border border-[#DCD8CF] bg-[#FAF9F6] px-2 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
          >
            <option value="all">Todas as partes</option>
            {BOOK_PILLARS.map((p) => (
              <option key={p.id} value={p.id}>
                {p.shortLabel}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar orçamento por categoria"
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value as 'all' | BudgetCategory)}
            className="max-w-[152px] rounded-md border border-[#DCD8CF] bg-[#FAF9F6] px-2 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
          >
            <option value="all">Todas categorias</option>
            {BUDGET_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar orçamento por status de compra"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as 'all' | BudgetStatus)}
            className="rounded-md border border-[#DCD8CF] bg-[#FAF9F6] px-2 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
          >
            <option value="all">Todos status</option>
            {(Object.keys(BUDGET_STATUS_LABELS) as BudgetStatus[]).map((st) => (
              <option key={st} value={st}>
                {BUDGET_STATUS_LABELS[st]}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() =>
              downloadTextFile('orcamento_atlas_tecnico.csv', budgetToCsv(visibleItems), 'text/csv;charset=utf-8')
            }
            className="inline-flex items-center gap-1.5 rounded-md border border-[#DCD8CF] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#12263A] hover:bg-[#EAE7DF] whitespace-nowrap dark:border-[#334155] dark:bg-[#111927] dark:text-[#E6ECF2]"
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
            className="inline-flex items-center gap-1.5 rounded-md bg-[#12263A] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#1E5F8A] whitespace-nowrap dark:bg-[#1E5F8A] dark:hover:bg-[#2574A9]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            {showAddForm ? 'Fechar formulário' : 'Novo item'}
          </button>
        </div>
      </div>

      {/* Add Budget Item Composer */}
      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          className="grid gap-3 rounded-xl border border-[#DCD8CF] bg-[#FAF9F6] p-5 dark:border-[#253349] dark:bg-[#111927] sm:grid-cols-2 lg:grid-cols-4"
        >
          <div className="sm:col-span-2">
            <label htmlFor="bdg-new-desc" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Descrição do item / componente BOM
            </label>
            <input
              id="bdg-new-desc"
              type="text"
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Ex.: Túnel de vento didático / sensores pitot"
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-3 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <div>
            <label htmlFor="bdg-new-pillar" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Parte do Livro
            </label>
            <select
              id="bdg-new-pillar"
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
            <label htmlFor="bdg-new-cat" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Categoria
            </label>
            <select
              id="bdg-new-cat"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value as BudgetCategory)}
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-2.5 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            >
              {BUDGET_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="bdg-new-supplier" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Fornecedor (opcional)
            </label>
            <input
              id="bdg-new-supplier"
              type="text"
              value={newSupplier}
              onChange={(e) => setNewSupplier(e.target.value)}
              placeholder="Ex.: Laboratório / Loja"
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-3 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="bdg-new-unit" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                Unidade
              </label>
              <input
                id="bdg-new-unit"
                type="text"
                value={newUnit}
                onChange={(e) => setNewUnit(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-2.5 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
              />
            </div>
            <div>
              <label htmlFor="bdg-new-qty" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                Qtd.
              </label>
              <input
                id="bdg-new-qty"
                type="number"
                min={0}
                step="any"
                value={newQty}
                onChange={(e) => setNewQty(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-2.5 py-1.5 font-mono text-xs text-[#12263A] tabular-nums dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label htmlFor="bdg-new-unitcost" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                Custo Unit. (R$)
              </label>
              <input
                id="bdg-new-unitcost"
                type="number"
                min={0}
                step="0.01"
                value={newUnitCost}
                onChange={(e) => setNewUnitCost(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-2.5 py-1.5 font-mono text-xs text-[#12263A] tabular-nums dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
              />
            </div>
            <div>
              <label htmlFor="bdg-new-actual" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
                Realizado (R$)
              </label>
              <input
                id="bdg-new-actual"
                type="number"
                min={0}
                step="0.01"
                value={newActualCost}
                onChange={(e) => setNewActualCost(e.target.value)}
                className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-2.5 py-1.5 font-mono text-xs text-[#12263A] tabular-nums dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="bdg-new-status" className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Status de compra
            </label>
            <select
              id="bdg-new-status"
              value={newStatus}
              onChange={(e) => setNewStatus(e.target.value as BudgetStatus)}
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-2.5 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            >
              {(Object.keys(BUDGET_STATUS_LABELS) as BudgetStatus[]).map((st) => (
                <option key={st} value={st}>
                  {BUDGET_STATUS_LABELS[st]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 sm:col-span-2 lg:col-span-4">
            <p className="text-xs text-[#52606D] dark:text-[#94A3B8]">
              {formError ? (
                <span role="alert" className="font-medium text-[#A61C1C] dark:text-[#F87171]">
                  {formError}
                </span>
              ) : (
                'Total previsto e saldo são recalculados automaticamente e atualizam os gráficos do Painel.'
              )}
            </p>
            <button
              type="submit"
              className="rounded-md bg-[#12263A] px-4 py-2 text-xs font-medium text-white hover:bg-[#1E5F8A] dark:bg-[#1E5F8A]"
            >
              Adicionar linha ao orçamento
            </button>
          </div>
        </form>
      )}

      {/* Editable Budget Grid */}
      <div className="overflow-hidden rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE7DF] bg-[#FAF9F6] px-4 py-2.5 text-xs text-[#52606D] dark:border-[#253349] dark:bg-[#111927] dark:text-[#94A3B8]">
          <span>Clique em qualquer célula para editar diretamente — valores salvos ao sair do campo</span>
          <span className="font-mono tabular-nums">
            {visibleItems.length} {visibleItems.length === 1 ? 'linha' : 'linhas'}
          </span>
        </div>

        {visibleItems.length === 0 ? (
          <div className="p-10 text-center">
            <p className="text-sm font-medium text-[#12263A] dark:text-[#F1F5F9]">
              Nenhum item de orçamento encontrado para estes filtros.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilterPillar('all');
                setFilterCategory('all');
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
            <table className="w-full min-w-[960px] border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#DCD8CF] bg-[#FAF9F6] text-[11px] font-semibold text-[#4A5568] dark:border-[#253349] dark:bg-[#111927] dark:text-[#94A3B8]">
                  <th className="px-2 py-2.5">Parte do Livro</th>
                  <th className="px-2 py-2.5">Descrição &amp; Fornecedor</th>
                  <th className="px-2 py-2.5">Categoria</th>
                  <th className="px-1.5 py-2.5 text-center">Un.</th>
                  <th className="px-1.5 py-2.5 text-right">Qtd.</th>
                  <th className="px-1.5 py-2.5 text-right">Unit. (R$)</th>
                  <th className="px-2 py-2.5 text-right">Total Previsto</th>
                  <th className="px-1.5 py-2.5 text-right">Realizado (R$)</th>
                  <th className="px-2 py-2.5 text-right">Saldo / Desvio</th>
                  <th className="px-1.5 py-2.5">Status</th>
                  <th className="px-1.5 py-2.5 text-right">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE7DF] dark:divide-[#253349]">
                {visibleItems.map((item) => (
                  <BudgetRow
                    key={item.id}
                    item={item}
                    onUpdate={onUpdateItem}
                    onDelete={onDeleteItem}
                  />
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-[#DCD8CF] bg-[#FAF9F6] font-semibold dark:border-[#334155] dark:bg-[#111927]">
                  <td colSpan={6} className="px-3 py-3 text-xs text-[#12263A] dark:text-[#F8FAFC]">
                    Total Consolidado ({visibleItems.length} itens)
                  </td>
                  <td
                    data-testid="budget-total-planned"
                    className="px-2.5 py-3 text-right font-mono text-xs text-[#12263A] whitespace-nowrap tabular-nums dark:text-[#F8FAFC]"
                  >
                    {formatBrl(totals.planned)}
                  </td>
                  <td
                    data-testid="budget-total-actual"
                    className="px-2.5 py-3 text-right font-mono text-xs text-[#1E5F8A] whitespace-nowrap tabular-nums dark:text-[#60A5FA]"
                  >
                    {formatBrl(totals.actual)}
                  </td>
                  <td
                    data-testid="budget-total-balance"
                    className={`px-2.5 py-3 text-right font-mono text-xs whitespace-nowrap tabular-nums ${
                      totals.variance.overBudget
                        ? 'text-[#A61C1C] dark:text-[#F87171]'
                        : 'text-[#1B6B46] dark:text-[#34D399]'
                    }`}
                  >
                    {formatBrl(totals.variance.balance)}
                  </td>
                  <td colSpan={2} className="px-2.5 py-3 text-right font-mono text-[11px] text-[#64748B] tabular-nums dark:text-[#94A3B8]">
                    {totals.planned > 0
                      ? `${Math.round((totals.actual / totals.planned) * 100)}% exec.`
                      : '0% exec.'}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
