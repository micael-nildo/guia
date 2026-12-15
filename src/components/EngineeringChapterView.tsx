import React from 'react';
import { AlertTriangle, Calculator, ExternalLink, ShieldCheck } from 'lucide-react';
import {
  FORMULA_STUDENT_CATEGORIES,
  VEHICLES_DATA,
  VehicleId,
} from '../data/vehiclesData';
import { VehicleSimulator } from './simulators/VehicleSimulators';
import { AttachmentWorkbench } from './AttachmentWorkbench';

interface EngineeringChapterViewProps {
  activeVehicleId: VehicleId;
  onSelectVehicle: (id: VehicleId) => void;
  onAttachmentsChange: () => void;
  onGoToMedia: () => void;
}

export const EngineeringChapterView: React.FC<EngineeringChapterViewProps> = ({
  activeVehicleId,
  onSelectVehicle,
  onAttachmentsChange,
  onGoToMedia,
}) => {
  const vehicle = VEHICLES_DATA.find((v) => v.id === activeVehicleId) || VEHICLES_DATA[0];

  return (
    <article className="space-y-9">
      {/* Chapter 5 Editorial Header */}
      <header className="border-b border-[#DCD8CF] pb-6 dark:border-[#253349]">
        <p className="font-mono text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
          Capítulo 05 · Engenharia de Sistemas (NASA/SP-2016-6105)
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12263A] dark:text-[#F8FAFC] sm:text-4xl">
          Engenharia: Desenvolvimento e Construção de 5 Veículos
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
          Todos os veículos seguem o mesmo rigor metodológico: Equipe multidisciplinar, Identidade
          Visual técnica e 6 fases executáveis (Definição, Modelagem, Simulação, Compra/BOM,
          Construção e Testes) com simulador paramétrico e estúdio 3D dedicado.
        </p>

        {/* Vehicle Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Selecionar veículo do Capítulo 5"
          className="mt-6 flex flex-wrap gap-1.5 rounded-lg bg-[#F4F2EC] p-1.5 dark:bg-[#0E1520]"
        >
          {VEHICLES_DATA.map((v) => {
            const isActive = v.id === vehicle.id;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectVehicle(v.id)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#FFFFFF] text-[#12263A] shadow-xs dark:bg-[#1E293B] dark:text-white'
                    : 'text-[#4A5568] hover:text-[#12263A] dark:text-[#94A3B8] dark:hover:text-white'
                }`}
              >
                {v.code} · {v.shortName}
              </button>
            );
          })}
        </div>
      </header>

      {/* Active Vehicle Header + Key Specs */}
      <section className="space-y-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#12263A] dark:text-[#F8FAFC] sm:text-3xl">
              {vehicle.title}
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
              {vehicle.subtitle}
            </p>
          </div>
          <a
            href={vehicle.primarySource.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-[#1E5F8A] hover:underline dark:text-[#60A5FA]"
          >
            Fonte primária
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        {/* 4 Key Specification Metrics */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {vehicle.keySpecs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-lg border border-[#DCD8CF] bg-[#FFFFFF] p-4 dark:border-[#253349] dark:bg-[#162033]"
            >
              <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{spec.label}</p>
              <p className="mt-1 font-mono text-xs font-semibold text-[#12263A] tabular-nums dark:text-[#F8FAFC]">
                {spec.value}
              </p>
            </div>
          ))}
        </div>

        {/* Technical Plate Image if available */}
        {vehicle.plateImage && (
          <figure className="overflow-hidden rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033]">
            <img
              src={vehicle.plateImage}
              alt={vehicle.plateCaption || vehicle.title}
              referrerPolicy="no-referrer"
              className="max-h-[400px] w-full object-cover"
            />
            {vehicle.plateCaption && (
              <figcaption className="border-t border-[#EAE7DF] px-5 py-3 font-serif text-xs italic text-[#52606D] dark:border-[#253349] dark:text-[#94A3B8]">
                {vehicle.plateCaption}
              </figcaption>
            )}
          </figure>
        )}

        {/* Dedicated 6-Category Formula Student Comparison Table (only for 5.2 Formula) */}
        {vehicle.id === 'formula' && (
          <div className="overflow-x-auto rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033]">
            <table className="w-full border-collapse text-left text-xs">
              <caption className="border-b border-[#EAE7DF] bg-[#FAF9F6] px-5 py-3 text-left font-serif text-base font-semibold text-[#12263A] dark:border-[#253349] dark:bg-[#111927] dark:text-[#F8FAFC]">
                Quadro Completo das 6 Categorias Oficiais de Formula Student / FSAE (2025–2026)
              </caption>
              <thead>
                <tr className="border-b border-[#EAE7DF] bg-[#F8F7F4] text-[#4A5568] dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#94A3B8]">
                  <th className="px-4 py-3 font-semibold">Sigla</th>
                  <th className="px-4 py-3 font-semibold">Categoria</th>
                  <th className="px-4 py-3 font-semibold">Arquitetura Técnica</th>
                  <th className="px-4 py-3 font-semibold">Sistemas Críticos de Segurança</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE7DF] dark:divide-[#253349]">
                {FORMULA_STUDENT_CATEGORIES.map((cat) => (
                  <tr key={cat.sigla}>
                    <td className="px-4 py-3 font-mono font-semibold text-[#1E5F8A] whitespace-nowrap dark:text-[#60A5FA]">
                      {cat.sigla}
                    </td>
                    <td className="px-4 py-3 font-semibold text-[#12263A] dark:text-[#F8FAFC]">
                      {cat.name}
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                      {cat.architecture}
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-[#4A5568] dark:text-[#94A3B8]">
                      {cat.safetySystems}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Team Structure Table */}
        <div className="overflow-x-auto rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033]">
          <table className="w-full border-collapse text-left text-xs">
            <caption className="border-b border-[#EAE7DF] bg-[#FAF9F6] px-5 py-3 text-left font-serif text-base font-semibold text-[#12263A] dark:border-[#253349] dark:bg-[#111927] dark:text-[#F8FAFC]">
              Organograma Técnico da Equipe — {vehicle.shortName}
            </caption>
            <thead>
              <tr className="border-b border-[#EAE7DF] bg-[#F8F7F4] text-[#4A5568] dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#94A3B8]">
                <th className="px-4 py-2.5 font-semibold">Área / Subsistema</th>
                <th className="px-4 py-2.5 font-semibold">Cargo</th>
                <th className="px-4 py-2.5 font-semibold">Responsabilidades Principais</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE7DF] dark:divide-[#253349]">
              {vehicle.team.map((member) => (
                <tr key={member.area}>
                  <td className="px-4 py-2.5 font-semibold text-[#12263A] dark:text-[#F1F5F9]">
                    {member.area}
                  </td>
                  <td className="px-4 py-2.5 font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
                    {member.role}
                  </td>
                  <td className="px-4 py-2.5 text-[#334155] dark:text-[#CBD5E1]">
                    {member.responsibilities}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Visual Identity & Legal Compliance Strip */}
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-lg border border-[#DCD8CF] bg-[#FFFFFF] p-4 dark:border-[#253349] dark:bg-[#162033]">
            <p className="text-xs font-semibold text-[#12263A] dark:text-[#F1F5F9]">
              Identidade Visual & Padrão de Visibilidade
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
              {vehicle.visualStandard}
            </p>
          </div>
          <div className="rounded-lg border border-[#DCD8CF] bg-[#FFFFFF] p-4 dark:border-[#253349] dark:bg-[#162033]">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#12263A] dark:text-[#F1F5F9]">
              <ShieldCheck className="h-4 w-4 text-[#1B6B46] dark:text-[#34D399]" aria-hidden="true" />
              Normas e Conformidade Legal
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
              {vehicle.legalNote}
            </p>
          </div>
        </div>

        {/* 6-Phase Systems Engineering Pipeline */}
        <div>
          <h3 className="font-serif text-xl font-semibold text-[#12263A] dark:text-[#F8FAFC]">
            Ciclo de Desenvolvimento em 6 Fases
          </h3>
          <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {vehicle.phases.map((ph) => (
              <div
                key={ph.phaseNumber}
                className="rounded-lg border border-[#DCD8CF] bg-[#FFFFFF] p-4 dark:border-[#253349] dark:bg-[#162033]"
              >
                <p className="font-mono text-xs font-semibold text-[#1E5F8A] dark:text-[#60A5FA]">
                  Fase 0{ph.phaseNumber} · {ph.name}
                </p>
                <p className="mt-1 text-xs font-semibold text-[#12263A] dark:text-[#F1F5F9]">
                  {ph.deliverable}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
                  {ph.details}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Formulas, Solved Example & Critical Error */}
        <div className="space-y-4">
          <h3 className="font-serif text-xl font-semibold text-[#12263A] dark:text-[#F8FAFC]">
            Equações Fundamentais e Exemplo Resolvido
          </h3>
          {vehicle.formulas.map((f, idx) => (
            <div
              key={idx}
              className="rounded-lg border border-[#DCD8CF] bg-[#FAF9F6] px-5 py-4 dark:border-[#253349] dark:bg-[#111927]"
            >
              <p className="text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">{f.label}</p>
              <p className="mt-1.5 overflow-x-auto font-mono text-sm font-semibold text-[#12263A] tabular-nums dark:text-[#F8FAFC]">
                {f.expression}
              </p>
              <p className="mt-1 text-xs text-[#52606D] dark:text-[#94A3B8]">{f.notes}</p>
            </div>
          ))}

          <div className="rounded-lg border border-[#1B6B46]/30 bg-[#F1FAF5] p-5 dark:border-[#34D399]/30 dark:bg-[#0F241B]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#1B6B46] dark:text-[#34D399]">
              <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Exemplo Numérico Resolvido · {vehicle.solvedExample.title}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#1F3D2E] dark:text-[#CBD5E1]">
              {vehicle.solvedExample.context}
            </p>
            <ol className="mt-3 list-decimal space-y-1.5 pl-5 font-mono text-xs text-[#143325] tabular-nums dark:text-[#D1FAE5]">
              {vehicle.solvedExample.steps.map((s, idx) => (
                <li key={idx}>{s}</li>
              ))}
            </ol>
            <p className="mt-3 border-t border-[#1B6B46]/20 pt-2.5 text-xs font-medium text-[#1B6B46] dark:border-[#34D399]/20 dark:text-[#6EE7B7]">
              Conclusão: {vehicle.solvedExample.conclusion}
            </p>
          </div>

          <div className="rounded-lg border border-[#A61C1C]/35 bg-[#FDF2F2] p-5 dark:border-[#F87171]/35 dark:bg-[#2A1215]">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#A61C1C] dark:text-[#FCA5A5]">
              <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{vehicle.criticalError.title}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[#4A1C1C] dark:text-[#FECACA]">
              {vehicle.criticalError.body}
            </p>
          </div>
        </div>

        {/* Live Parametric Engineering Simulator for Active Vehicle */}
        <VehicleSimulator vehicleId={vehicle.id} />

        {/* Consolidated BOM Table */}
        <div className="overflow-x-auto rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033]">
          <table className="w-full border-collapse text-left text-xs">
            <caption className="border-b border-[#EAE7DF] bg-[#FAF9F6] px-5 py-3 text-left font-serif text-base font-semibold text-[#12263A] dark:border-[#253349] dark:bg-[#111927] dark:text-[#F8FAFC]">
              Lista de Materiais Base (BOM) — {vehicle.shortName}
            </caption>
            <thead>
              <tr className="border-b border-[#EAE7DF] bg-[#F8F7F4] text-[#4A5568] dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#94A3B8]">
                <th className="px-4 py-2.5 font-semibold">Subsistema</th>
                <th className="px-4 py-2.5 font-semibold">Especificação Técnica Recomendada</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE7DF] dark:divide-[#253349]">
              {vehicle.bomItems.map((b) => (
                <tr key={b.subsystem}>
                  <td className="px-4 py-2.5 font-semibold text-[#12263A] whitespace-nowrap dark:text-[#F1F5F9]">
                    {b.subsystem}
                  </td>
                  <td className="px-4 py-2.5 text-[#334155] dark:text-[#CBD5E1]">
                    {b.specification}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Dedicated Per-Vehicle 3D Viewer & Attachment Studio */}
        <AttachmentWorkbench
          scopeId={vehicle.scopeId}
          scopeTitle={vehicle.shortName}
          default3dPreset={vehicle.preset3d}
          mediaHintImg={`${vehicle.mediaCodes.img}: ${vehicle.mediaCodes.imgDesc}`}
          mediaHintVid={`${vehicle.mediaCodes.vid}: ${vehicle.mediaCodes.vidDesc}`}
          onAttachmentsChange={onAttachmentsChange}
        />

        {/* References + Next Step */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#DCD8CF] pt-6 text-xs dark:border-[#253349]">
          <div className="flex flex-wrap items-center gap-4">
            <span className="font-semibold text-[#12263A] dark:text-[#F1F5F9]">Referências técnicas:</span>
            {vehicle.references.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-[#1E5F8A] hover:underline dark:text-[#60A5FA]"
              >
                {ref.label}
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={onGoToMedia}
            className="font-semibold text-[#12263A] hover:text-[#1E5F8A] dark:text-[#F1F5F9]"
          >
            Ver Matriz Completa de Mídia e Anexos →
          </button>
        </div>
      </section>
    </article>
  );
};
