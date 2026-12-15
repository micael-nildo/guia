import React from 'react';
import { AlertTriangle, CheckCircle2, ExternalLink, Calculator } from 'lucide-react';
import { ChapterDefinition } from '../data/chaptersData';
import {
  Chapter1Simulator,
  Chapter2Simulator,
  Chapter3Simulator,
  Chapter4Simulator,
} from './simulators/ChapterSimulators';
import { AttachmentWorkbench } from './AttachmentWorkbench';

interface ChapterViewProps {
  chapter: ChapterDefinition;
  completedChecks: Record<string, boolean>;
  onToggleCheck: (key: string) => void;
  onAttachmentsChange: () => void;
  onNextChapter: () => void;
  nextLabel: string;
}

export const ChapterView: React.FC<ChapterViewProps> = ({
  chapter,
  completedChecks,
  onToggleCheck,
  onAttachmentsChange,
  onNextChapter,
  nextLabel,
}) => {
  return (
    <article className="space-y-10">
      {/* Chapter Header */}
      <header className="border-b border-[#DCD8CF] pb-7 dark:border-[#253349]">
        <p className="font-mono text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
          {chapter.number} · Guia Interativo dos Cinco Pilares
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#12263A] dark:text-[#F8FAFC] sm:text-4xl">
          {chapter.title}
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
          {chapter.subtitle}
        </p>
        <p className="mt-3 text-xs text-[#64748B] dark:text-[#94A3B8]">
          Conexão sistêmica: {chapter.pillarConnection}
        </p>
      </header>

      {/* Featured Technical Plate (when available) */}
      {chapter.plateImage && (
        <figure className="overflow-hidden rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033]">
          <img
            src={chapter.plateImage}
            alt={chapter.plateCaption || chapter.title}
            referrerPolicy="no-referrer"
            className="max-h-[420px] w-full object-cover"
          />
          {chapter.plateCaption && (
            <figcaption className="border-t border-[#EAE7DF] px-5 py-3 font-serif text-xs italic text-[#52606D] dark:border-[#253349] dark:text-[#94A3B8]">
              {chapter.plateCaption}
            </figcaption>
          )}
        </figure>
      )}

      {/* Deepened Sections */}
      <div className="space-y-12">
        {chapter.sections.map((sec) => (
          <section
            key={sec.id}
            id={sec.id}
            className="border-b border-[#EAE7DF] pb-10 last:border-b-0 dark:border-[#253349]"
          >
            <div className="flex flex-wrap items-baseline gap-2.5">
              <span className="font-mono text-sm font-semibold text-[#1E5F8A] dark:text-[#60A5FA]">
                {sec.number}
              </span>
              <h2 className="font-serif text-2xl font-semibold text-[#12263A] dark:text-[#F8FAFC]">
                {sec.title}
              </h2>
            </div>

            <p className="mt-3 max-w-3xl text-[15px] leading-relaxed font-medium text-[#2D3748] dark:text-[#E2E8F0]">
              {sec.lead}
            </p>

            {/* Long-form editorial prose constrained to readable 65-75ch */}
            <div className="mt-4 max-w-3xl space-y-3.5 text-[15px] leading-[1.75] text-[#334155] dark:text-[#CBD5E1]">
              {sec.deepDiveParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {/* Step-by-step executable protocols */}
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {sec.protocols.map((proto, idx) => (
                <div
                  key={idx}
                  className="rounded-lg border border-[#EAE7DF] bg-[#FFFFFF] p-4 dark:border-[#253349] dark:bg-[#162033]"
                >
                  <h3 className="font-sans text-sm font-semibold text-[#12263A] dark:text-[#F1F5F9]">
                    {proto.step}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#52606D] dark:text-[#94A3B8]">
                    {proto.detail}
                  </p>
                </div>
              ))}
            </div>

            {/* Formulas */}
            {sec.formulas && sec.formulas.length > 0 && (
              <div className="mt-6 space-y-3">
                {sec.formulas.map((f, idx) => (
                  <div
                    key={idx}
                    className="rounded-lg border border-[#DCD8CF] bg-[#FAF9F6] px-5 py-4 dark:border-[#253349] dark:bg-[#111927]"
                  >
                    <p className="text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
                      {f.label}
                    </p>
                    <p className="mt-1.5 overflow-x-auto font-mono text-sm font-semibold text-[#12263A] tabular-nums dark:text-[#F8FAFC]">
                      {f.expression}
                    </p>
                    <p className="mt-1.5 text-xs text-[#52606D] dark:text-[#94A3B8]">
                      {f.explanation}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Reference Data Table */}
            {sec.table && (
              <div className="mt-6 overflow-x-auto rounded-lg border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033]">
                <table className="w-full border-collapse text-left text-xs">
                  <caption className="border-b border-[#EAE7DF] bg-[#FAF9F6] px-4 py-2.5 text-left font-medium text-[#12263A] dark:border-[#253349] dark:bg-[#111927] dark:text-[#E2E8F0]">
                    {sec.table.caption}
                  </caption>
                  <thead>
                    <tr className="border-b border-[#EAE7DF] bg-[#F8F7F4] text-[#4A5568] dark:border-[#253349] dark:bg-[#0E1520] dark:text-[#94A3B8]">
                      {sec.table.headers.map((h) => (
                        <th key={h} className="px-4 py-2.5 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EAE7DF] dark:divide-[#253349]">
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-2.5 text-[#1C2127] dark:text-[#E2E8F0] ${
                              cIdx > 0 ? 'tabular-nums' : 'font-medium'
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Solved Numerical Example (all-around hairline border, zero border-l-4) */}
            {sec.solvedExample && (
              <div className="mt-6 rounded-lg border border-[#1B6B46]/30 bg-[#F1FAF5] p-5 dark:border-[#34D399]/30 dark:bg-[#0F241B]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#1B6B46] dark:text-[#34D399]">
                  <Calculator className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Exemplo Numérico Resolvido · {sec.solvedExample.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#1F3D2E] dark:text-[#CBD5E1]">
                  {sec.solvedExample.context}
                </p>
                <ol className="mt-3 list-decimal space-y-1.5 pl-5 font-mono text-xs text-[#143325] tabular-nums dark:text-[#D1FAE5]">
                  {sec.solvedExample.steps.map((s, idx) => (
                    <li key={idx}>{s}</li>
                  ))}
                </ol>
                <p className="mt-3 border-t border-[#1B6B46]/20 pt-2.5 text-xs font-medium text-[#1B6B46] dark:border-[#34D399]/20 dark:text-[#6EE7B7]">
                  Conclusão: {sec.solvedExample.conclusion}
                </p>
              </div>
            )}

            {/* Critical Error Callout (all-around hairline border + icon + label) */}
            {sec.criticalError && (
              <div className="mt-5 rounded-lg border border-[#A61C1C]/35 bg-[#FDF2F2] p-5 dark:border-[#F87171]/35 dark:bg-[#2A1215]">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#A61C1C] dark:text-[#FCA5A5]">
                  <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{sec.criticalError.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#4A1C1C] dark:text-[#FECACA]">
                  {sec.criticalError.body}
                </p>
              </div>
            )}

            {/* Tools, Media Spec & References Footer Line (clean unboxed metadata) */}
            <div className="mt-5 space-y-2 border-t border-[#EAE7DF] pt-4 text-xs text-[#52606D] dark:border-[#253349] dark:text-[#94A3B8]">
              <p>
                <strong className="text-[#12263A] dark:text-[#E2E8F0]">Ferramentas gratuitas:</strong>{' '}
                {sec.freeTools.join(' · ')}
              </p>
              <p>
                <strong className="text-[#12263A] dark:text-[#E2E8F0]">
                  Ativos de Mídia ({sec.mediaCodes.img} / {sec.mediaCodes.vid}):
                </strong>{' '}
                {sec.mediaCodes.imgDesc} — {sec.mediaCodes.vidDesc}
              </p>
              {sec.references && sec.references.length > 0 && (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1">
                  <span className="font-semibold text-[#12263A] dark:text-[#E2E8F0]">Referências:</span>
                  {sec.references.map((ref) => (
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
              )}
            </div>
          </section>
        ))}
      </div>

      {/* Interactive Chapter Checklist */}
      <section className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-6 dark:border-[#253349] dark:bg-[#162033]">
        <div className="flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4 text-[#1B6B46] dark:text-[#34D399]" aria-hidden="true" />
          <h3 className="font-serif text-lg font-semibold text-[#12263A] dark:text-[#F8FAFC]">
            Checklist de Execução — {chapter.shortTitle}
          </h3>
        </div>
        <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
          {chapter.checklist.map((item, idx) => {
            const key = `${chapter.id}-chk-${idx}`;
            const checked = !!completedChecks[key];
            return (
              <label
                key={key}
                className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-3 text-xs leading-relaxed text-[#1C2127] transition-colors hover:border-[#1E5F8A] dark:border-[#253349] dark:bg-[#111927] dark:text-[#E2E8F0]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => onToggleCheck(key)}
                  className="mt-0.5 h-4 w-4 accent-[#1B6B46]"
                />
                <span className={checked ? 'line-through opacity-65' : ''}>{item}</span>
              </label>
            );
          })}
        </div>
      </section>

      {/* Interactive Chapter Simulator */}
      {chapter.id === 'cap1' && <Chapter1Simulator />}
      {chapter.id === 'cap2' && <Chapter2Simulator />}
      {chapter.id === 'cap3' && <Chapter3Simulator />}
      {chapter.id === 'cap4' && <Chapter4Simulator />}

      {/* Interactive 3D Models, Renders, Simulations & Video Attachment Workbench */}
      <AttachmentWorkbench
        scopeId={chapter.scopeId}
        scopeTitle={chapter.shortTitle}
        default3dPreset={chapter.default3dPreset}
        mediaHintImg={chapter.sections[chapter.sections.length - 1]?.mediaCodes.img}
        mediaHintVid={chapter.sections[chapter.sections.length - 1]?.mediaCodes.vid}
        onAttachmentsChange={onAttachmentsChange}
      />

      {/* Bottom Chapter Navigation */}
      <div className="flex justify-end border-t border-[#DCD8CF] pt-6 dark:border-[#253349]">
        <button
          type="button"
          onClick={onNextChapter}
          className="rounded-lg bg-[#12263A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E5F8A] dark:bg-[#1E5F8A]"
        >
          Próximo: {nextLabel} →
        </button>
      </div>
    </article>
  );
};
