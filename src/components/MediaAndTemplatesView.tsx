import React, { useMemo, useState } from 'react';
import { Download, Search, Trash2, Copy, Check } from 'lucide-react';
import {
  COMPLIANCE_MATRIX,
  DOWNLOADABLE_TEMPLATES,
  GLOSSARY_ENTRIES,
  MEDIA_IMAGE_SPECS,
  MEDIA_VIDEO_SPECS,
} from '../data/mediaAndTemplatesData';
import {
  deleteAttachment,
  downloadTextFile,
  formatBytes,
  StoredAttachment,
} from '../utils/attachmentStore';

interface MediaHubViewProps {
  allAttachments: StoredAttachment[];
  mediaDone: Record<string, boolean>;
  onToggleMediaDone: (code: string) => void;
  onRefreshAttachments: () => void;
}

export const MediaHubView: React.FC<MediaHubViewProps> = ({
  allAttachments,
  mediaDone,
  onToggleMediaDone,
  onRefreshAttachments,
}) => {
  const [typeFilter, setTypeFilter] = useState<'ALL' | 'IMG' | 'VID'>('ALL');
  const [batchFilter, setBatchFilter] = useState<string>('ALL');
  const [chapterFilter, setChapterFilter] = useState<string>('ALL');

  const combined = useMemo(() => [...MEDIA_IMAGE_SPECS, ...MEDIA_VIDEO_SPECS], []);

  const filtered = useMemo(() => {
    return combined.filter((item) => {
      if (typeFilter !== 'ALL' && item.type !== typeFilter) return false;
      if (batchFilter !== 'ALL' && item.batch !== batchFilter) return false;
      if (chapterFilter !== 'ALL' && item.chapter !== chapterFilter) return false;
      return true;
    });
  }, [combined, typeFilter, batchFilter, chapterFilter]);

  const completedCount = combined.filter((m) => mediaDone[m.code]).length;

  const handleDeleteAttachment = async (id: string) => {
    await deleteAttachment(id);
    onRefreshAttachments();
  };

  return (
    <div className="space-y-10">
      <header className="border-b border-[#DCD8CF] pb-6 dark:border-[#253349]">
        <p className="font-mono text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
          Entregável 2 · Produção em 4 Lotes e Cofre de Anexos
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#12263A] dark:text-[#F8FAFC] sm:text-4xl">
          Central de Mídia, Modelos 3D, Simulações e Vídeos
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
          Organize a produção das 25 imagens técnicas (IMG-1.1 a IMG-5.5) e dos 27 roteiros de vídeo
          (VID-1.1 a VID-5.5) agrupados nos 4 lotes otimizados de estúdio, e gerencie todos os ativos
          anexados nos capítulos em um só lugar.
        </p>
      </header>

      {/* Unified Vault of User-Attached Files */}
      <section className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-6 dark:border-[#253349] dark:bg-[#162033]">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EAE7DF] pb-4 dark:border-[#253349]">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#12263A] dark:text-[#F8FAFC]">
              Cofre Unificado de Anexos dos Capítulos
            </h2>
            <p className="mt-0.5 text-xs text-[#64748B] dark:text-[#94A3B8]">
              Todos os modelos 3D, renders, simulações e vídeos adicionados em qualquer capítulo ficam persistidos localmente no IndexedDB.
            </p>
          </div>
          <span className="font-mono text-xs font-semibold text-[#1E5F8A] tabular-nums dark:text-[#60A5FA]">
            {allAttachments.length} {allAttachments.length === 1 ? 'ativo armazenado' : 'ativos armazenados'}
          </span>
        </div>

        {allAttachments.length === 0 ? (
          <p className="mt-4 text-xs text-[#64748B] dark:text-[#94A3B8]">
            Você ainda não anexou arquivos personalizados. Abra qualquer capítulo ou veículo no menu lateral para enviar modelos .glb/.stl/.obj, imagens 3D, arquivos de simulação ou vídeos.
          </p>
        ) : (
          <div className="mt-4 overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#EAE7DF] text-[#52606D] dark:border-[#253349] dark:text-[#94A3B8]">
                  <th className="py-2 pr-4 font-semibold">Título</th>
                  <th className="py-2 pr-4 font-semibold">Capítulo / Veículo</th>
                  <th className="py-2 pr-4 font-semibold">Tipo</th>
                  <th className="py-2 pr-4 font-semibold">Tamanho</th>
                  <th className="py-2 text-right font-semibold">Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EAE7DF] dark:divide-[#253349]">
                {allAttachments.map((att) => (
                  <tr key={att.id}>
                    <td className="py-2.5 pr-4 font-medium text-[#12263A] dark:text-[#F1F5F9]">
                      {att.title}
                    </td>
                    <td className="py-2.5 pr-4 font-mono text-[#52606D] dark:text-[#94A3B8]">
                      {att.scopeId}
                    </td>
                    <td className="py-2.5 pr-4 text-[#1E5F8A] dark:text-[#60A5FA]">
                      {att.category === 'model3d'
                        ? 'Modelo 3D'
                        : att.category === 'renderImage'
                        ? 'Imagem 3D'
                        : att.category === 'simulation'
                        ? 'Simulação'
                        : 'Vídeo'}
                    </td>
                    <td className="py-2.5 pr-4 font-mono tabular-nums text-[#52606D] dark:text-[#94A3B8]">
                      {formatBytes(att.fileSize)}
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        type="button"
                        onClick={() => handleDeleteAttachment(att.id)}
                        aria-label={`Excluir ${att.title}`}
                        className="inline-flex items-center gap-1 text-[#A61C1C] hover:underline dark:text-[#F87171]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remover
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Interactive Media Production Matrix */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-semibold text-[#12263A] dark:text-[#F8FAFC]">
              Matriz Mestra de Produção ({completedCount}/{combined.length} concluídos)
            </h2>
            <p className="mt-1 text-xs text-[#64748B] dark:text-[#94A3B8]">
              Produza em 4 lotes (Screencasts, 3D/CAD, Estúdio, Oficina/Campo) para economizar até 60% do tempo de setup.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex gap-1 rounded-lg bg-[#F4F2EC] p-1 dark:bg-[#0E1520]">
              {(['ALL', 'IMG', 'VID'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTypeFilter(t)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                    typeFilter === t
                      ? 'bg-[#FFFFFF] text-[#12263A] shadow-xs dark:bg-[#1E293B] dark:text-white'
                      : 'text-[#52606D] dark:text-[#94A3B8]'
                  }`}
                >
                  {t === 'ALL' ? 'Todos (52)' : t === 'IMG' ? 'Imagens (25)' : 'Vídeos (27)'}
                </button>
              ))}
            </div>

            <select
              aria-label="Filtrar por lote de produção"
              value={batchFilter}
              onChange={(e) => setBatchFilter(e.target.value)}
              className="rounded-md border border-[#DCD8CF] bg-[#FFFFFF] px-3 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#162033] dark:text-[#F1F5F9]"
            >
              <option value="ALL">Todos os Lotes</option>
              <option value="Lote A (Screencast)">Lote A (Screencast)</option>
              <option value="Lote B (3D / CAD)">Lote B (3D / CAD)</option>
              <option value="Lote C (Estúdio)">Lote C (Estúdio)</option>
              <option value="Lote D (Oficina / Campo)">Lote D (Oficina / Campo)</option>
            </select>

            <select
              aria-label="Filtrar por capítulo"
              value={chapterFilter}
              onChange={(e) => setChapterFilter(e.target.value)}
              className="rounded-md border border-[#DCD8CF] bg-[#FFFFFF] px-3 py-1.5 text-xs text-[#12263A] dark:border-[#334155] dark:bg-[#162033] dark:text-[#F1F5F9]"
            >
              <option value="ALL">Todos os Capítulos</option>
              <option value="Cap. 1">Cap. 1</option>
              <option value="Cap. 2">Cap. 2</option>
              <option value="Cap. 3">Cap. 3</option>
              <option value="Cap. 4">Cap. 4</option>
              <option value="Cap. 5">Cap. 5</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#EAE7DF] bg-[#FAF9F6] text-[#4A5568] dark:border-[#253349] dark:bg-[#111927] dark:text-[#94A3B8]">
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Código</th>
                <th className="px-4 py-3 font-semibold">Lote · Cap.</th>
                <th className="px-4 py-3 font-semibold">Ferramenta / Duração</th>
                <th className="px-4 py-3 font-semibold">Especificação & Roteiro</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE7DF] dark:divide-[#253349]">
              {filtered.map((m) => {
                const done = !!mediaDone[m.code];
                return (
                  <tr key={m.code} className={done ? 'bg-[#F1FAF5]/60 dark:bg-[#0F241B]/40' : ''}>
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        checked={done}
                        onChange={() => onToggleMediaDone(m.code)}
                        aria-label={`Marcar ${m.code} como concluído`}
                        className="h-4 w-4 accent-[#1B6B46]"
                      />
                    </td>
                    <td className="px-4 py-3 font-mono font-semibold text-[#12263A] whitespace-nowrap dark:text-[#F8FAFC]">
                      {m.code}
                    </td>
                    <td className="px-4 py-3 text-[#52606D] whitespace-nowrap dark:text-[#94A3B8]">
                      {m.batch} · {m.chapter}
                    </td>
                    <td className="px-4 py-3 font-medium text-[#1E5F8A] whitespace-nowrap dark:text-[#60A5FA]">
                      {m.toolOrDuration}
                    </td>
                    <td className="px-4 py-3 leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                      {m.specification}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export const TemplatesAndAppendixView: React.FC = () => {
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredGlossary = useMemo(() => {
    const q = glossaryQuery.trim().toLowerCase();
    if (!q) return GLOSSARY_ENTRIES;
    return GLOSSARY_ENTRIES.filter(
      (g) => g.term.toLowerCase().includes(q) || g.definition.toLowerCase().includes(q)
    );
  }, [glossaryQuery]);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Fallback ignored silently
    }
  };

  return (
    <div className="space-y-12">
      <header className="border-b border-[#DCD8CF] pb-6 dark:border-[#253349]">
        <p className="font-mono text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
          Entregáveis 3 & 4 · Apêndices A e B
        </p>
        <h1 className="mt-2 font-serif text-3xl font-semibold text-[#12263A] dark:text-[#F8FAFC] sm:text-4xl">
          Templates Práticos, Normas Técnicas e Glossário
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
          Baixe imediatamente as planilhas CSV com fórmulas, o template Obsidian Cornell/Feynman, o
          baralho Anki FSRS completo e a configuração MkDocs Material.
        </p>
      </header>

      {/* Downloadable Templates Grid */}
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#12263A] dark:text-[#F8FAFC]">
          Arquivos Prontos para Download
        </h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {DOWNLOADABLE_TEMPLATES.map((tpl) => (
            <article
              key={tpl.id}
              className="flex flex-col justify-between rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]"
            >
              <div>
                <p className="font-mono text-xs text-[#1E5F8A] dark:text-[#60A5FA]">
                  {tpl.code} · {tpl.software}
                </p>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#12263A] dark:text-[#F8FAFC]">
                  {tpl.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52606D] dark:text-[#94A3B8]">
                  {tpl.description}
                </p>
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-[#EAE7DF] pt-3.5 dark:border-[#253349]">
                <button
                  type="button"
                  onClick={() => downloadTextFile(tpl.filename, tpl.content, tpl.mime)}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-md bg-[#12263A] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E5F8A] dark:bg-[#1E5F8A]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  Baixar {tpl.filename}
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(tpl.id, tpl.content)}
                  aria-label={`Copiar código de ${tpl.title}`}
                  className="inline-flex items-center justify-center rounded-md border border-[#DCD8CF] p-2 text-[#4A5568] hover:text-[#12263A] dark:border-[#334155] dark:text-[#94A3B8] dark:hover:text-white"
                >
                  {copiedId === tpl.id ? (
                    <Check className="h-4 w-4 text-[#1B6B46]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Appendix A: Compliance Matrix */}
      <section>
        <h2 className="font-serif text-2xl font-semibold text-[#12263A] dark:text-[#F8FAFC]">
          Apêndice A — Segurança, Normas Técnicas e Conformidade Legal
        </h2>
        <div className="mt-4 overflow-x-auto rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033]">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-[#EAE7DF] bg-[#FAF9F6] text-[#4A5568] dark:border-[#253349] dark:bg-[#111927] dark:text-[#94A3B8]">
                <th className="px-4 py-3 font-semibold">Domínio</th>
                <th className="px-4 py-3 font-semibold">Norma / Órgão</th>
                <th className="px-4 py-3 font-semibold">Requisito Crítico Obrigatório</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EAE7DF] dark:divide-[#253349]">
              {COMPLIANCE_MATRIX.map((row) => (
                <tr key={row.domain}>
                  <td className="px-4 py-3 font-semibold text-[#12263A] whitespace-nowrap dark:text-[#F1F5F9]">
                    {row.domain}
                  </td>
                  <td className="px-4 py-3 font-mono text-[#1E5F8A] whitespace-nowrap dark:text-[#60A5FA]">
                    {row.standard}
                  </td>
                  <td className="px-4 py-3 leading-relaxed text-[#334155] dark:text-[#CBD5E1]">
                    {row.requirement}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Appendix B: Searchable Glossary */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-semibold text-[#12263A] dark:text-[#F8FAFC]">
            Apêndice B — Glossário Técnico Unificado
          </h2>
          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-[#64748B]" aria-hidden="true" />
            <input
              type="search"
              value={glossaryQuery}
              onChange={(e) => setGlossaryQuery(e.target.value)}
              placeholder="Filtrar termo (BOM, FSRS, MEOP...)"
              aria-label="Filtrar termos do glossário técnico"
              className="w-full rounded-md border border-[#DCD8CF] bg-[#FFFFFF] py-2 pr-3 pl-9 text-xs text-[#12263A] focus:border-[#1E5F8A] focus:outline-none dark:border-[#334155] dark:bg-[#162033] dark:text-[#F1F5F9]"
            />
          </div>
        </div>

        <dl className="mt-4 grid gap-3 md:grid-cols-2">
          {filteredGlossary.map((g) => (
            <div
              key={g.term}
              className="rounded-lg border border-[#DCD8CF] bg-[#FFFFFF] p-4 dark:border-[#253349] dark:bg-[#162033]"
            >
              <dt className="font-mono text-xs font-semibold text-[#12263A] dark:text-[#F8FAFC]">
                {g.term}
              </dt>
              <dd className="mt-1.5 text-xs leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
                {g.definition}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </div>
  );
};
