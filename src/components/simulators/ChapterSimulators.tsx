import React, { useMemo, useState } from 'react';
import {
  calculateBallisticHeight,
  calculateCebraspeExpectedValue,
  calculateDishCmv,
  calculateEmergencyReserve,
  calculateFsrsRetrievability,
  calculateKarvonenZone2,
  calculateMinimumDailyRate,
  calculateNutritionPlan,
  calculateRequiredLeads,
  calculateShutterAndBudget,
  calculateStudyPriority,
  calculateWeeklyAllocation,
} from '../../utils/engineeringMath';
import { ANKI_FLASHCARDS } from '../../data/mediaAndTemplatesData';

interface SliderControlProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (v: number) => void;
}

const SliderControl: React.FC<SliderControlProps> = ({
  id,
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}) => (
  <div>
    <div className="flex items-center justify-between text-xs">
      <label htmlFor={id} className="font-medium text-[#334155] dark:text-[#CBD5E1]">
        {label}
      </label>
      <span className="font-mono font-semibold text-[#12263A] tabular-nums dark:text-[#F1F5F9]">
        {value} {unit}
      </span>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="mt-1.5 h-1.5 w-full accent-[#1E5F8A]"
    />
  </div>
);

export const Chapter1Simulator: React.FC = () => {
  const [subTab, setSubTab] = useState<'tempo' | 'financas' | 'saude'>('tempo');

  // Time state
  const [sleep, setSleep] = useState(8);
  const [dailyFixed, setDailyFixed] = useState(3);
  const [workHours, setWorkHours] = useState(40);
  const [bufferPct, setBufferPct] = useState(15);

  // Finance state
  const [income, setIncome] = useState(6000);
  const [ratePct, setRatePct] = useState(0.75);
  const [months, setMonths] = useState(14);

  // Health state
  const [sex, setSex] = useState<'male' | 'female'>('male');
  const [weight, setWeight] = useState(75);
  const [height, setHeight] = useState(178);
  const [age, setAge] = useState(25);
  const [naf, setNaf] = useState(1.55);
  const [restHr, setRestHr] = useState(58);

  const alloc = useMemo(
    () =>
      calculateWeeklyAllocation({
        sleepHoursPerDay: sleep,
        dailyFixedHours: dailyFixed,
        workStudyFixedHoursPerWeek: workHours,
        bufferRatio: bufferPct / 100,
      }),
    [sleep, dailyFixed, workHours, bufferPct]
  );

  const reserve = useMemo(
    () => calculateEmergencyReserve(income * 0.5, income * 0.2, ratePct / 100, months),
    [income, ratePct, months]
  );

  const nutrition = useMemo(
    () =>
      calculateNutritionPlan({
        sex,
        weightKg: weight,
        heightCm: height,
        ageYears: age,
        activityFactor: naf,
      }),
    [sex, weight, height, age, naf]
  );

  const zone2 = useMemo(() => calculateKarvonenZone2(age, restHr), [age, restHr]);

  return (
    <section
      aria-label="Simulador Interativo do Capítulo 1"
      className="mt-10 rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-6 dark:border-[#253349] dark:bg-[#162033]"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EAE7DF] pb-4 dark:border-[#253349]">
        <div>
          <p className="text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
            Laboratório Interativo · Capítulo 1
          </p>
          <h3 className="mt-1 font-serif text-xl font-semibold text-[#12263A] dark:text-[#F1F5F9]">
            Simulador do Sistema Operacional Pessoal
          </h3>
        </div>
        <div className="flex gap-1 rounded-lg bg-[#F4F2EC] p-1 dark:bg-[#0E1520]">
          {[
            { id: 'tempo', label: 'Alocação 168h' },
            { id: 'financas', label: 'Base Zero & P&D' },
            { id: 'saude', label: 'Nutrição & Zona 2' },
          ].map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSubTab(t.id as 'tempo' | 'financas' | 'saude')}
              className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                subTab === t.id
                  ? 'bg-[#FFFFFF] text-[#12263A] shadow-xs dark:bg-[#1E293B] dark:text-white'
                  : 'text-[#52606D] hover:text-[#12263A] dark:text-[#94A3B8]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {subTab === 'tempo' && (
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <SliderControl id="c1-sleep" label="Sono diário" value={sleep} min={6} max={10} step={0.5} unit="h/dia" onChange={setSleep} />
            <SliderControl id="c1-daily" label="Higiene, refeições e deslocamento" value={dailyFixed} min={1.5} max={6} step={0.5} unit="h/dia" onChange={setDailyFixed} />
            <SliderControl id="c1-work" label="Trabalho / aulas fixas" value={workHours} min={10} max={60} step={2} unit="h/sem" onChange={setWorkHours} />
            <SliderControl id="c1-buf" label="Margem de segurança (Buffer)" value={bufferPct} min={10} max={25} step={1} unit="%" onChange={setBufferPct} />
          </div>
          <div className="flex flex-col justify-between rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-5 dark:border-[#253349] dark:bg-[#111927] lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Fixas (H_fix)</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#12263A] tabular-nums dark:text-white">
                  {alloc.fixedHours.toFixed(1)} h
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Disponíveis</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#12263A] tabular-nums dark:text-white">
                  {alloc.availableHours.toFixed(1)} h
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Buffer ({bufferPct}%)</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#1E5F8A] tabular-nums dark:text-[#60A5FA]">
                  {alloc.bufferHours.toFixed(1)} h
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">Blocos 90 min</p>
                <p className="mt-1 font-mono text-lg font-semibold text-[#1B6B46] tabular-nums dark:text-[#34D399]">
                  {alloc.deepWorkBlocks} blocos
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-xs text-[#52606D] dark:text-[#94A3B8]">
                <span>Composição da semana de 168 horas</span>
                <span className="font-mono tabular-nums">{alloc.netAllocatableHours.toFixed(1)} h líquidas</span>
              </div>
              <div className="mt-2 flex h-4 w-full overflow-hidden rounded-md bg-[#EAE7DF] dark:bg-[#1E293B]">
                <div
                  style={{ width: `${(alloc.fixedHours / 168) * 100}%` }}
                  className="bg-[#64748B]"
                  title="Obrigações fixas"
                />
                <div
                  style={{ width: `${(alloc.bufferHours / 168) * 100}%` }}
                  className="bg-[#D97706]"
                  title="Buffer de segurança"
                />
                <div
                  style={{ width: `${(alloc.netAllocatableHours / 168) * 100}%` }}
                  className="bg-[#1E5F8A]"
                  title="Blocos profundos de 90 min"
                />
              </div>
              <div className="mt-2 flex flex-wrap gap-4 text-[11px] text-[#52606D] dark:text-[#94A3B8]">
                <span>Cinza: Fixas ({Math.round((alloc.fixedHours / 168) * 100)}%)</span>
                <span>Âmbar: Buffer ({((alloc.bufferHours / 168) * 100).toFixed(1)}%)</span>
                <span>Azul: Deep Work ({Math.round((alloc.netAllocatableHours / 168) * 100)}%)</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {subTab === 'financas' && (
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <SliderControl id="c1-inc" label="Renda líquida mensal" value={income} min={2000} max={25000} step={250} unit="R$" onChange={setIncome} />
            <SliderControl id="c1-rate" label="Taxa líquida mensal (reserva)" value={ratePct} min={0.4} max={1.2} step={0.05} unit="% a.m." onChange={setRatePct} />
            <SliderControl id="c1-months" label="Horizonte de acumulação" value={months} min={3} max={36} step={1} unit="meses" onChange={setMonths} />
          </div>
          <div className="rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-5 dark:border-[#253349] dark:bg-[#111927] lg:col-span-7">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <p className="text-[11px] text-[#64748B]">Fixos (50%)</p>
                <p className="mt-1 font-mono text-base font-semibold text-[#12263A] tabular-nums dark:text-white">
                  R$ {(income * 0.5).toLocaleString('pt-BR')}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#64748B]">Livres (15%)</p>
                <p className="mt-1 font-mono text-base font-semibold text-[#12263A] tabular-nums dark:text-white">
                  R$ {(income * 0.15).toLocaleString('pt-BR')}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#64748B]">Reserva (20%)</p>
                <p className="mt-1 font-mono text-base font-semibold text-[#1B6B46] tabular-nums dark:text-[#34D399]">
                  R$ {(income * 0.2).toLocaleString('pt-BR')}
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[#64748B]">Fundo P&D (15%)</p>
                <p className="mt-1 font-mono text-base font-semibold text-[#1E5F8A] tabular-nums dark:text-[#60A5FA]">
                  R$ {(income * 0.15).toLocaleString('pt-BR')}
                </p>
              </div>
            </div>
            <div className="mt-5 border-t border-[#EAE7DF] pt-4 text-xs leading-relaxed text-[#334155] dark:border-[#253349] dark:text-[#CBD5E1]">
              <p>
                Meta da Reserva (6 meses): <strong className="font-mono tabular-nums">R$ {reserve.target6Months.toLocaleString('pt-BR')}</strong> ·
                Valor acumulado em {months} meses: <strong className="font-mono tabular-nums text-[#1B6B46] dark:text-[#34D399]">R$ {reserve.futureValue.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}</strong>.
              </p>
              <p className="mt-1">
                A meta de 6 meses é atingida no <strong className="font-mono">{reserve.monthsToReach6Months}º mês</strong>. Em 12 meses, seu Fundo de P&D acumula <strong className="font-mono tabular-nums">R$ {(income * 0.15 * 12).toLocaleString('pt-BR')}</strong> livres para protótipos sem tocar na reserva.
              </p>
            </div>
          </div>
        </div>
      )}

      {subTab === 'saude' && (
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-5">
            <div className="flex gap-2">
              {(['male', 'female'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSex(s)}
                  className={`flex-1 rounded-md border py-1.5 text-xs font-medium ${
                    sex === s
                      ? 'border-[#1E5F8A] bg-[#1E5F8A] text-white'
                      : 'border-[#DCD8CF] bg-[#FAF9F6] text-[#334155] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#CBD5E1]'
                  }`}
                >
                  {s === 'male' ? 'Masculino' : 'Feminino'}
                </button>
              ))}
            </div>
            <SliderControl id="c1-w" label="Massa corporal" value={weight} min={45} max={130} step={1} unit="kg" onChange={setWeight} />
            <SliderControl id="c1-h" label="Estatura" value={height} min={145} max={210} step={1} unit="cm" onChange={setHeight} />
            <SliderControl id="c1-age" label="Idade" value={age} min={16} max={75} step={1} unit="anos" onChange={setAge} />
            <SliderControl id="c1-naf" label="Fator de atividade (NAF)" value={naf} min={1.2} max={1.9} step={0.05} unit="×" onChange={setNaf} />
            <SliderControl id="c1-hr" label="FC de repouso (Karvonen)" value={restHr} min={42} max={90} step={1} unit="bpm" onChange={setRestHr} />
          </div>
          <div className="grid grid-cols-2 gap-4 rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-5 dark:border-[#253349] dark:bg-[#111927] lg:col-span-7">
            <div>
              <p className="text-[11px] text-[#64748B]">TMB (Mifflin-St Jeor)</p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#12263A] tabular-nums dark:text-white">
                {Math.round(nutrition.tmb)} kcal/dia
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#64748B]">GET (Gasto Total)</p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#1E5F8A] tabular-nums dark:text-[#60A5FA]">
                {Math.round(nutrition.get)} kcal/dia
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#64748B]">Proteína (2,0 g/kg)</p>
              <p className="mt-1 font-mono text-base font-semibold text-[#12263A] tabular-nums dark:text-white">
                {nutrition.proteinGrams} g ({nutrition.proteinKcal} kcal)
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#64748B]">Lipídios / Carboidratos</p>
              <p className="mt-1 font-mono text-base font-semibold text-[#12263A] tabular-nums dark:text-white">
                {nutrition.fatGrams} g G · {nutrition.carbsGrams} g C
              </p>
            </div>
            <div className="col-span-2 border-t border-[#EAE7DF] pt-4 dark:border-[#253349]">
              <p className="text-xs font-semibold text-[#12263A] dark:text-[#F1F5F9]">
                Zona 2 Aeróbica (Tanaka FC_máx = {zone2.fcMax} bpm · Reserva = {zone2.fcReserve} bpm)
              </p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#1B6B46] tabular-nums dark:text-[#34D399]">
                {zone2.zone2Low} bpm — {zone2.zone2High} bpm (60% a 70% Karvonen)
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export const Chapter2Simulator: React.FC = () => {
  const [stability, setStability] = useState(14);
  const [incidence, setIncidence] = useState(5);
  const [mastery, setMastery] = useState(2);
  const [probPct, setProbPct] = useState(70);

  // Interactive Anki Deck practice
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [reviewedCount, setReviewedCount] = useState(0);

  const priority = calculateStudyPriority(incidence, mastery);
  const evCebraspe = calculateCebraspeExpectedValue(probPct / 100);

  const curvePoints = useMemo(() => {
    const pts: string[] = [];
    for (let day = 0; day <= 30; day += 1) {
      const r = calculateFsrsRetrievability(day, stability);
      const x = 35 + (day / 30) * 320;
      const y = 140 - r * 115;
      pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  }, [stability]);

  const currentCard = ANKI_FLASHCARDS[cardIdx];

  const handleRateCard = () => {
    setFlipped(false);
    setReviewedCount((c) => c + 1);
    setCardIdx((i) => (i + 1) % ANKI_FLASHCARDS.length);
  };

  return (
    <section
      aria-label="Laboratório Interativo FSRS e Flashcards"
      className="mt-10 rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-6 dark:border-[#253349] dark:bg-[#162033]"
    >
      <div className="border-b border-[#EAE7DF] pb-4 dark:border-[#253349]">
        <p className="text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
          Laboratório Interativo · Capítulo 2
        </p>
        <h3 className="mt-1 font-serif text-xl font-semibold text-[#12263A] dark:text-[#F1F5F9]">
          Curva FSRS, Prioridade de Edital, Decisão Cebraspe e Baralho Anki
        </h3>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-6">
          <SliderControl id="c2-s" label="Estabilidade da memória (S)" value={stability} min={2} max={45} step={1} unit="dias" onChange={setStability} />

          {/* Dynamic SVG FSRS Curve */}
          <div className="rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-3 dark:border-[#253349] dark:bg-[#111927]">
            <div className="flex items-center justify-between text-xs text-[#52606D] dark:text-[#94A3B8]">
              <span>Curva de Retenção R(t, S) ao longo de 30 dias</span>
              <span className="font-mono tabular-nums">
                Dia 30: {(calculateFsrsRetrievability(30, stability) * 100).toFixed(1)}%
              </span>
            </div>
            <svg viewBox="0 0 370 160" className="mt-2 w-full" role="img" aria-label="Gráfico da curva de recuperação FSRS">
              <line x1="35" y1="25" x2="35" y2="140" stroke="#94A3B8" strokeWidth="1" />
              <line x1="35" y1="140" x2="355" y2="140" stroke="#94A3B8" strokeWidth="1" />
              {/* 90% Target Retention Line */}
              <line x1="35" y1={140 - 0.9 * 115} x2="355" y2={140 - 0.9 * 115} stroke="#1B6B46" strokeDasharray="4 4" strokeWidth="1" />
              <text x="40" y={136 - 0.9 * 115} fontSize="9" fill="#1B6B46">Meta R = 90% (t = S)</text>
              <polyline fill="none" stroke="#1E5F8A" strokeWidth="2.5" points={curvePoints} />
              <text x="35" y="154" fontSize="9" fill="#64748B">0d</text>
              <text x="188" y="154" fontSize="9" fill="#64748B">15d</text>
              <text x="336" y="154" fontSize="9" fill="#64748B">30d</text>
            </svg>
          </div>

          <div className="grid gap-4 rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-4 dark:border-[#253349] dark:bg-[#111927] sm:grid-cols-2">
            <div className="space-y-3">
              <SliderControl id="c2-inc" label="Incidência (I)" value={incidence} min={1} max={5} step={1} unit="/5" onChange={setIncidence} />
              <SliderControl id="c2-dom" label="Domínio atual (D)" value={mastery} min={1} max={5} step={1} unit="/5" onChange={setMastery} />
              <p className="text-xs font-medium text-[#12263A] dark:text-[#F1F5F9]">
                Prioridade P = <span className="font-mono text-sm tabular-nums">{priority}</span>{' '}
                · {priority >= 15 ? 'Ataque imediato' : priority <= 6 ? 'Manutenção' : 'Estudo regular'}
              </p>
            </div>
            <div className="space-y-3">
              <SliderControl id="c2-prob" label="Confiança Cebraspe (p)" value={probPct} min={10} max={100} step={5} unit="%" onChange={setProbPct} />
              <p className="text-xs leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                Valor esperado E[ΔL] ={' '}
                <strong className={`font-mono tabular-nums ${evCebraspe > 0 ? 'text-[#1B6B46] dark:text-[#34D399]' : 'text-[#A61C1C] dark:text-[#F87171]'}`}>
                  {evCebraspe >= 0 ? `+${evCebraspe.toFixed(2)}` : evCebraspe.toFixed(2)}
                </strong>
                <br />
                Recomendação: <strong>{evCebraspe > 0 ? 'Responder o item' : 'Deixar em branco'}</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Interactive 15-Card Anki Practice */}
        <div className="flex flex-col justify-between rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-5 dark:border-[#253349] dark:bg-[#111927] lg:col-span-6">
          <div>
            <div className="flex items-center justify-between text-xs text-[#64748B] dark:text-[#94A3B8]">
              <span>Prática Anki FSRS — {currentCard.chapter}</span>
              <span className="font-mono tabular-nums">
                Cartão {cardIdx + 1}/{ANKI_FLASHCARDS.length} · Revisados: {reviewedCount}
              </span>
            </div>

            <div className="mt-4 min-h-[160px] rounded-lg border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#334155] dark:bg-[#162033]">
              <p className="text-[11px] font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
                {flipped ? 'Verso (Resposta Verificada)' : 'Frente (Recordação Ativa)'}
              </p>
              <p className="mt-2 text-sm leading-relaxed font-medium text-[#12263A] dark:text-[#F1F5F9]">
                {currentCard.front}
              </p>
              {flipped && (
                <div className="mt-4 border-t border-[#EAE7DF] pt-3 text-sm leading-relaxed text-[#1B6B46] dark:border-[#253349] dark:text-[#34D399]">
                  {currentCard.back}
                </div>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {!flipped ? (
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="w-full rounded-md bg-[#12263A] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1E5F8A] dark:bg-[#1E5F8A]"
              >
                Revelar resposta
              </button>
            ) : (
              (['Again (1d)', 'Hard (3d)', 'Good (8d)', 'Easy (16d)'] as const).map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={handleRateCard}
                  className="flex-1 rounded-md border border-[#DCD8CF] bg-[#FFFFFF] px-2 py-2 text-xs font-medium text-[#12263A] transition-colors hover:bg-[#12263A] hover:text-white dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#E6ECF2]"
                >
                  {rating}
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export const Chapter3Simulator: React.FC = () => {
  const [fixedCost, setFixedCost] = useState(1650);
  const [occupiedNights, setOccupiedNights] = useState(19);
  const [varCost, setVarCost] = useState(22);
  const [feePct, setFeePct] = useState(18);
  const [marginPct, setMarginPct] = useState(25);

  const [dishPrice, setDishPrice] = useState(35);
  const [chickenPrice, setChickenPrice] = useState(24);
  const [targetContracts, setTargetContracts] = useState(3);
  const [conv1, setConv1] = useState(25);
  const [conv2, setConv2] = useState(30);

  const room = useMemo(
    () => calculateMinimumDailyRate(fixedCost, occupiedNights, varCost, feePct / 100, marginPct / 100),
    [fixedCost, occupiedNights, varCost, feePct, marginPct]
  );

  const dish = useMemo(
    () =>
      calculateDishCmv(
        [
          { name: 'Frango', netWeightGrams: 180, correctionFactor: 1.15, pricePerKg: chickenPrice },
          { name: 'Arroz', netWeightGrams: 70, correctionFactor: 1.0, pricePerKg: 9 },
          { name: 'Legumes', netWeightGrams: 150, correctionFactor: 1.25, pricePerKg: 12 },
        ],
        2.94,
        dishPrice
      ),
    [chickenPrice, dishPrice]
  );

  const crm = useMemo(
    () => calculateRequiredLeads(targetContracts, conv1 / 100, conv2 / 100),
    [targetContracts, conv1, conv2]
  );

  return (
    <section
      aria-label="Simulador Financeiro Multi-Vertical do Capítulo 3"
      className="mt-10 rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-6 dark:border-[#253349] dark:bg-[#162033]"
    >
      <div className="border-b border-[#EAE7DF] pb-4 dark:border-[#253349]">
        <p className="text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
          Laboratório Interativo · Capítulo 3
        </p>
        <h3 className="mt-1 font-serif text-xl font-semibold text-[#12263A] dark:text-[#F1F5F9]">
          Precificação de Hospedagem, Ficha Técnica CMV e Engenharia de Funil CRM
        </h3>
      </div>

      <div className="mt-5 grid gap-5 lg:grid-cols-3">
        {/* Room pricing */}
        <div className="space-y-3 rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-4 dark:border-[#253349] dark:bg-[#111927]">
          <h4 className="text-sm font-semibold text-[#12263A] dark:text-[#F1F5F9]">Hospedagem (Diária)</h4>
          <SliderControl id="c3-cf" label="Custo fixo mensal" value={fixedCost} min={600} max={4500} step={50} unit="R$" onChange={setFixedCost} />
          <SliderControl id="c3-occ" label="Diárias ocupadas/mês" value={occupiedNights} min={8} max={28} step={1} unit="noites" onChange={setOccupiedNights} />
          <SliderControl id="c3-var" label="Custo variável/diária" value={varCost} min={10} max={80} step={2} unit="R$" onChange={setVarCost} />
          <SliderControl id="c3-fee" label="Taxas + impostos" value={feePct} min={8} max={30} step={1} unit="%" onChange={setFeePct} />
          <SliderControl id="c3-mar" label="Margem líquida alvo" value={marginPct} min={5} max={45} step={1} unit="%" onChange={setMarginPct} />
          <div className="border-t border-[#EAE7DF] pt-3 text-xs dark:border-[#253349]">
            <p>Equilíbrio (lucro zero): <strong className="font-mono tabular-nums">R$ {room.breakEvenRate.toFixed(2)}</strong></p>
            <p className="mt-1">Diária alvo: <strong className="font-mono text-sm text-[#1B6B46] tabular-nums dark:text-[#34D399]">R$ {room.targetDailyRate.toFixed(2)}</strong></p>
          </div>
        </div>

        {/* Restaurant CMV */}
        <div className="space-y-3 rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-4 dark:border-[#253349] dark:bg-[#111927]">
          <h4 className="text-sm font-semibold text-[#12263A] dark:text-[#F1F5F9]">Restaurante (CMV com FC)</h4>
          <SliderControl id="c3-dp" label="Preço de venda do prato" value={dishPrice} min={20} max={75} step={1} unit="R$" onChange={setDishPrice} />
          <SliderControl id="c3-chk" label="Preço do frango/kg (FC 1,15)" value={chickenPrice} min={14} max={45} step={1} unit="R$/kg" onChange={setChickenPrice} />
          <div className="border-t border-[#EAE7DF] pt-3 text-xs leading-relaxed dark:border-[#253349]">
            <p>Custo corrigido total: <strong className="font-mono tabular-nums">R$ {dish.totalCost.toFixed(2)}</strong></p>
            <p className="mt-1">
              CMV apurado:{' '}
              <strong
                className={`font-mono text-sm tabular-nums ${
                  dish.status === 'critico'
                    ? 'text-[#A61C1C] dark:text-[#F87171]'
                    : 'text-[#1B6B46] dark:text-[#34D399]'
                }`}
              >
                {dish.cmvPercent.toFixed(2)}% ({dish.status === 'critico' ? 'Acima de 35%' : 'Faixa saudável'})
              </strong>
            </p>
            <p className="mt-1">Margem bruta unitária: <strong className="font-mono tabular-nums">R$ {dish.grossMarginValue.toFixed(2)}</strong></p>
          </div>
        </div>

        {/* CRM Funnel */}
        <div className="space-y-3 rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-4 dark:border-[#253349] dark:bg-[#111927]">
          <h4 className="text-sm font-semibold text-[#12263A] dark:text-[#F1F5F9]">Funil Comercial (CRM)</h4>
          <SliderControl id="c3-cont" label="Meta de contratos/mês" value={targetContracts} min={1} max={15} step={1} unit="contratos" onChange={setTargetContracts} />
          <SliderControl id="c3-c1" label="Lead → Proposta" value={conv1} min={10} max={60} step={5} unit="%" onChange={setConv1} />
          <SliderControl id="c3-c2" label="Proposta → Fechado" value={conv2} min={10} max={60} step={5} unit="%" onChange={setConv2} />
          <div className="border-t border-[#EAE7DF] pt-3 text-xs leading-relaxed dark:border-[#253349]">
            <p>Conversão global: <strong className="font-mono tabular-nums">{(crm.globalConversion * 100).toFixed(1)}%</strong></p>
            <p className="mt-1">
              Leads qualificados necessários:{' '}
              <strong className="font-mono text-sm text-[#1E5F8A] tabular-nums dark:text-[#60A5FA]">
                {crm.requiredLeads} leads/mês
              </strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const Chapter4Simulator: React.FC = () => {
  const [fps, setFps] = useState(24);
  const [v0y, setV0y] = useState(8);
  const metrics = calculateShutterAndBudget(fps);

  const totalFlightTime = (2 * v0y) / 9.81;
  const maxHeight = (v0y * v0y) / (2 * 9.81);
  const sampleCount = Math.min(18, Math.max(6, Math.round(totalFlightTime * (fps / 3))));

  const dots = useMemo(() => {
    const arr: { x: number; y: number; t: number }[] = [];
    for (let i = 0; i <= sampleCount; i++) {
      const t = (i / sampleCount) * totalFlightTime;
      const h = calculateBallisticHeight(0, v0y, t);
      const x = 35 + (i / sampleCount) * 320;
      const y = 138 - (h / Math.max(maxHeight, 0.1)) * 108;
      arr.push({ x, y, t });
    }
    return arr;
  }, [sampleCount, totalFlightTime, v0y, maxHeight]);

  return (
    <section
      aria-label="Simulador Balístico de Animação e Regra 180 graus"
      className="mt-10 rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-6 dark:border-[#253349] dark:bg-[#162033]"
    >
      <div className="border-b border-[#EAE7DF] pb-4 dark:border-[#253349]">
        <p className="text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
          Laboratório Interativo · Capítulo 4
        </p>
        <h3 className="mt-1 font-serif text-xl font-semibold text-[#12263A] dark:text-[#F1F5F9]">
          Espaçamento Balístico (Onion-Skin), Frame Budget e Obturador 180°
        </h3>
      </div>

      <div className="mt-5 grid gap-6 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-5">
          <div className="flex gap-2">
            {[24, 30, 60, 120].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setFps(val)}
                className={`flex-1 rounded-md border py-1.5 font-mono text-xs font-medium tabular-nums ${
                  fps === val
                    ? 'border-[#1E5F8A] bg-[#1E5F8A] text-white'
                    : 'border-[#DCD8CF] bg-[#FAF9F6] text-[#334155] dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#CBD5E1]'
                }`}
              >
                {val} FPS
              </button>
            ))}
          </div>
          <SliderControl id="c4-v0" label="Velocidade vertical inicial (v_0y)" value={v0y} min={4} max={14} step={0.5} unit="m/s" onChange={setV0y} />
          <div className="grid grid-cols-2 gap-3 rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-4 dark:border-[#253349] dark:bg-[#111927]">
            <div>
              <p className="text-[11px] text-[#64748B]">Regra Obturador 180°</p>
              <p className="mt-1 font-mono text-base font-semibold text-[#12263A] tabular-nums dark:text-white">
                1/{metrics.shutterDenominator} s
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#64748B]">Orçamento/Quadro</p>
              <p className="mt-1 font-mono text-base font-semibold text-[#1E5F8A] tabular-nums dark:text-[#60A5FA]">
                {metrics.frameBudgetMs.toFixed(2)} ms
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#64748B]">Altura de Ápice</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#12263A] tabular-nums dark:text-white">
                {maxHeight.toFixed(2)} m
              </p>
            </div>
            <div>
              <p className="text-[11px] text-[#64748B]">Tempo de Voo</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#12263A] tabular-nums dark:text-white">
                {totalFlightTime.toFixed(2)} s
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-4 dark:border-[#253349] dark:bg-[#111927] lg:col-span-7">
          <p className="text-xs text-[#52606D] dark:text-[#94A3B8]">
            Trajetória Onion-Skin: observe o agrupamento de quadros no ápice (slow-in/slow-out natural) e aceleração na queda.
          </p>
          <svg viewBox="0 0 390 160" className="mt-2 w-full" role="img" aria-label="Curva balística onion-skin para animação">
            <line x1="25" y1="138" x2="365" y2="138" stroke="#94A3B8" strokeWidth="1" />
            <polyline
              fill="none"
              stroke="#1E5F8A"
              strokeDasharray="3 3"
              strokeWidth="1.5"
              points={dots.map((d) => `${d.x.toFixed(1)},${d.y.toFixed(1)}`).join(' ')}
            />
            {dots.map((d, idx) => (
              <circle
                key={idx}
                cx={d.x}
                cy={d.y}
                r={idx === Math.floor(dots.length / 2) ? 6.5 : 5}
                fill={idx === Math.floor(dots.length / 2) ? '#D97706' : '#12263A'}
                fillOpacity={0.28 + (idx / dots.length) * 0.65}
              />
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
};
