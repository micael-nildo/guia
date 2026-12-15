import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Box,
  Image as ImageIcon,
  Activity,
  Video,
  Upload,
  Trash2,
  Eye,
  Link2,
  FileCode2,
  Download,
  X,
} from 'lucide-react';
import {
  AttachmentCategory,
  deleteAttachment,
  extractYouTubeEmbedUrl,
  formatBytes,
  listAttachments,
  saveAttachment,
  StoredAttachment,
} from '../utils/attachmentStore';
import { Interactive3DViewer } from './three/Interactive3DViewer';
import { Preset3DType } from './three/proceduralModels';

interface AttachmentWorkbenchProps {
  scopeId: string;
  scopeTitle: string;
  default3dPreset: Preset3DType;
  mediaHintImg?: string;
  mediaHintVid?: string;
  onAttachmentsChange?: () => void;
}

const TAB_CONFIG: {
  id: AttachmentCategory;
  label: string;
  accept: string;
  placeholderTitle: string;
  helper: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  {
    id: 'model3d',
    label: 'Modelos 3D',
    accept: '.glb,.gltf,.obj,.stl',
    placeholderTitle: 'Ex.: Chassi revisado v03 (.glb / .stl / .obj)',
    helper: 'Anexe arquivos .glb, .gltf, .obj ou .stl para inspecionar diretamente no visualizador WebGL acima.',
    icon: Box,
  },
  {
    id: 'renderImage',
    label: 'Imagens dos Modelos 3D',
    accept: 'image/png,image/jpeg,image/webp,image/svg+xml',
    placeholderTitle: 'Ex.: Render Cycles isométrico ou captura wireframe',
    helper: 'Anexe renders 3D, vistas explodidas, pranchas cotadas ou capturas de tela em alta resolução.',
    icon: ImageIcon,
  },
  {
    id: 'simulation',
    label: 'Simulações',
    accept: '.csv,.json,.eng,.txt,.pdf,.html,.xml',
    placeholderTitle: 'Ex.: Polar XFLR5, Malha OpenFOAM, FEA CalculiX ou NASA GMAT',
    helper: 'Anexe resultados de simulações (.csv, .json, .eng, .pdf, .html) ou vincule relatórios externos.',
    icon: Activity,
  },
  {
    id: 'video',
    label: 'Vídeos',
    accept: 'video/mp4,video/webm,video/quicktime',
    placeholderTitle: 'Ex.: Walkthrough 3D, Hot Fire 120fps ou Screencast',
    helper: 'Anexe gravações locais (.mp4, .webm) ou cole um link do YouTube para reprodução embutida.',
    icon: Video,
  },
];

export const AttachmentWorkbench: React.FC<AttachmentWorkbenchProps> = ({
  scopeId,
  scopeTitle,
  default3dPreset,
  mediaHintImg,
  mediaHintVid,
  onAttachmentsChange,
}) => {
  const [activeTab, setActiveTab] = useState<AttachmentCategory>('model3d');
  const [items, setItems] = useState<StoredAttachment[]>([]);
  const [active3dId, setActive3dId] = useState<string | null>(null);
  const [titleInput, setTitleInput] = useState('');
  const [notesInput, setNotesInput] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [lightboxUrl, setLightboxUrl] = useState<{ url: string; title: string } | null>(null);
  const [previewText, setPreviewText] = useState<{ title: string; content: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const objectUrlsRef = useRef<Map<string, string>>(new Map());

  const reload = async () => {
    const loaded = await listAttachments(scopeId);
    setItems(loaded);
  };

  useEffect(() => {
    setActive3dId(null);
    reload();
  }, [scopeId]);

  useEffect(() => {
    return () => {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current.clear();
    };
  }, []);

  const getBlobUrl = (item: StoredAttachment): string | null => {
    if (!item.blob) return null;
    const existing = objectUrlsRef.current.get(item.id);
    if (existing) return existing;
    const url = URL.createObjectURL(item.blob);
    objectUrlsRef.current.set(item.id, url);
    return url;
  };

  const tabItems = useMemo(
    () => items.filter((it) => it.category === activeTab),
    [items, activeTab]
  );

  const counts = useMemo(() => {
    return {
      model3d: items.filter((i) => i.category === 'model3d').length,
      renderImage: items.filter((i) => i.category === 'renderImage').length,
      simulation: items.filter((i) => i.category === 'simulation').length,
      video: items.filter((i) => i.category === 'video').length,
    };
  }, [items]);

  const activeCustom3d = useMemo(() => {
    if (!active3dId) return undefined;
    return items.find((i) => i.id === active3dId && i.category === 'model3d');
  }, [items, active3dId]);

  const currentTabConfig = TAB_CONFIG.find((t) => t.id === activeTab)!;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError(null);
    setSaving(true);
    try {
      const id = `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const record: StoredAttachment = {
        id,
        scopeId,
        category: activeTab,
        title: titleInput.trim() || file.name,
        notes: notesInput.trim(),
        fileName: file.name,
        mimeType: file.type,
        fileSize: file.size,
        blob: file,
        createdAt: new Date().toISOString(),
      };
      await saveAttachment(record);
      await reload();
      if (activeTab === 'model3d') setActive3dId(id);
      setTitleInput('');
      setNotesInput('');
      if (fileInputRef.current) fileInputRef.current.value = '';
      onAttachmentsChange?.();
    } catch {
      setFormError('Não foi possível salvar o arquivo localmente. Verifique o espaço disponível do navegador.');
    } finally {
      setSaving(false);
    }
  };

  const handleAddExternalLink = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    const trimmedTitle = titleInput.trim();
    const trimmedUrl = urlInput.trim();
    if (!trimmedTitle) {
      setFormError('Informe um título descritivo para o anexo.');
      return;
    }
    if (!trimmedUrl && !notesInput.trim()) {
      setFormError('Cole um link externo (URL) ou adicione notas técnicas de simulação antes de salvar.');
      return;
    }
    if (trimmedUrl && !/^https?:\/\//i.test(trimmedUrl)) {
      setFormError('O link externo deve iniciar com http:// ou https://.');
      return;
    }

    setSaving(true);
    try {
      const id = `att-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      const record: StoredAttachment = {
        id,
        scopeId,
        category: activeTab,
        title: trimmedTitle,
        notes: notesInput.trim(),
        externalUrl: trimmedUrl || undefined,
        createdAt: new Date().toISOString(),
      };
      await saveAttachment(record);
      await reload();
      setTitleInput('');
      setNotesInput('');
      setUrlInput('');
      onAttachmentsChange?.();
    } catch {
      setFormError('Erro ao salvar referência no armazenamento local.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    await deleteAttachment(id);
    const cachedUrl = objectUrlsRef.current.get(id);
    if (cachedUrl) {
      URL.revokeObjectURL(cachedUrl);
      objectUrlsRef.current.delete(id);
    }
    if (active3dId === id) setActive3dId(null);
    await reload();
    onAttachmentsChange?.();
  };

  const handleInspectSimulation = async (item: StoredAttachment) => {
    if (!item.blob) return;
    if (item.fileName && /\.(csv|json|eng|txt|xml|md)$/i.test(item.fileName)) {
      const text = await item.blob.text();
      setPreviewText({ title: item.title, content: text.slice(0, 6000) });
    } else {
      const url = getBlobUrl(item);
      if (url) {
        const a = document.createElement('a');
        a.href = url;
        a.download = item.fileName || `${item.title}.dat`;
        a.click();
      }
    }
  };

  return (
    <section
      aria-label={`Espaço de anexos técnicos de ${scopeTitle}`}
      className="mt-10 rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-6 dark:border-[#253349] dark:bg-[#162033]"
    >
      <div className="flex flex-col gap-2 border-b border-[#EAE7DF] pb-4 dark:border-[#253349] sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
            Repositório de Projeto · Armazenamento Local Persistente
          </p>
          <h3 className="mt-1 font-serif text-xl font-semibold text-[#12263A] dark:text-[#F1F5F9]">
            Estúdio de Modelos 3D, Renders, Simulações e Vídeos — {scopeTitle}
          </h3>
        </div>
        <div className="text-xs text-[#64748B] dark:text-[#94A3B8] tabular-nums">
          {items.length} {items.length === 1 ? 'anexo salvo' : 'anexos salvos'} nesta seção
        </div>
      </div>

      {/* Interactive 3D Stage always accessible on Model 3D tab */}
      {activeTab === 'model3d' && (
        <div className="mt-5">
          <Interactive3DViewer
            preset={default3dPreset}
            customModelBlob={activeCustom3d?.blob}
            customModelFileName={activeCustom3d?.fileName}
          />
          {activeCustom3d && (
            <div className="mt-2 flex items-center justify-between text-xs text-[#4A5568] dark:text-[#94A3B8]">
              <span>Visualizando arquivo anexado: {activeCustom3d.fileName}</span>
              <button
                type="button"
                onClick={() => setActive3dId(null)}
                className="font-medium text-[#1E5F8A] underline hover:text-[#12263A] dark:text-[#60A5FA]"
              >
                Voltar ao modelo 3D de referência
              </button>
            </div>
          )}
        </div>
      )}

      {/* Segmented Category Tabs */}
      <div
        role="tablist"
        aria-label="Categorias de anexos"
        className="mt-6 flex flex-wrap gap-1.5 rounded-lg bg-[#F4F2EC] p-1.5 dark:bg-[#0E1520]"
      >
        {TAB_CONFIG.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveTab(tab.id);
                setFormError(null);
              }}
              className={`inline-flex items-center gap-2 rounded-md px-3.5 py-2 text-xs font-medium whitespace-nowrap transition-colors ${
                isActive
                  ? 'bg-[#FFFFFF] text-[#12263A] shadow-xs dark:bg-[#1E293B] dark:text-[#F8FAFC]'
                  : 'text-[#4A5568] hover:text-[#12263A] dark:text-[#94A3B8] dark:hover:text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{tab.label}</span>
              <span className="font-mono text-[11px] opacity-75 tabular-nums">({counts[tab.id]})</span>
            </button>
          );
        })}
      </div>

      {/* Upload + External Link Composer */}
      <div className="mt-5 grid gap-5 lg:grid-cols-12">
        <form
          onSubmit={handleAddExternalLink}
          className="space-y-3 rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-4 dark:border-[#253349] dark:bg-[#111927] lg:col-span-5"
        >
          <div>
            <p className="text-sm font-semibold text-[#12263A] dark:text-[#F1F5F9]">
              Anexar em {currentTabConfig.label}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-[#52606D] dark:text-[#94A3B8]">
              {currentTabConfig.helper}
            </p>
            {activeTab === 'renderImage' && mediaHintImg && (
              <p className="mt-1.5 text-xs text-[#1E5F8A] dark:text-[#60A5FA]">
                Referência editorial: {mediaHintImg}
              </p>
            )}
            {activeTab === 'video' && mediaHintVid && (
              <p className="mt-1.5 text-xs text-[#1E5F8A] dark:text-[#60A5FA]">
                Roteiro sugerido: {mediaHintVid}
              </p>
            )}
          </div>

          <div>
            <label htmlFor={`att-title-${scopeId}`} className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Título do ativo
            </label>
            <input
              id={`att-title-${scopeId}`}
              type="text"
              value={titleInput}
              onChange={(e) => setTitleInput(e.target.value)}
              placeholder={currentTabConfig.placeholderTitle}
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-3 py-2 text-xs text-[#1C2127] focus:border-[#1E5F8A] focus:outline-none dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <div>
            <label htmlFor={`att-notes-${scopeId}`} className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Parâmetros, versão ou observações técnicas
            </label>
            <textarea
              id={`att-notes-${scopeId}`}
              rows={2}
              value={notesInput}
              onChange={(e) => setNotesInput(e.target.value)}
              placeholder="Ex.: Versão v03, malha quads 18k polígonos, Reynolds 2,5e5, Cycles 256 samples..."
              className="mt-1 w-full rounded-md border border-[#DCD8CF] bg-white px-3 py-2 text-xs text-[#1C2127] focus:border-[#1E5F8A] focus:outline-none dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <input
              ref={fileInputRef}
              type="file"
              accept={currentTabConfig.accept}
              onChange={handleFileUpload}
              className="hidden"
              id={`att-file-${scopeId}-${activeTab}`}
            />
            <label
              htmlFor={`att-file-${scopeId}-${activeTab}`}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#12263A] px-3.5 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E5F8A] dark:bg-[#1E5F8A] dark:hover:bg-[#2574A9]"
            >
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
              {saving ? 'Salvando...' : 'Enviar arquivo local'}
            </label>
            <span className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">
              {currentTabConfig.accept.replace(/,/g, ' ')}
            </span>
          </div>

          <div className="border-t border-[#EAE7DF] pt-3 dark:border-[#253349]">
            <label htmlFor={`att-url-${scopeId}`} className="block text-xs font-medium text-[#334155] dark:text-[#CBD5E1]">
              Ou vincular link externo (YouTube, Drive, GitHub, SimScale, Sketchfab)
            </label>
            <div className="mt-1 flex gap-2">
              <input
                id={`att-url-${scopeId}`}
                type="url"
                value={urlInput}
                onChange={(e) => setUrlInput(e.target.value)}
                placeholder="https://..."
                className="flex-1 rounded-md border border-[#DCD8CF] bg-white px-3 py-2 text-xs text-[#1C2127] focus:border-[#1E5F8A] focus:outline-none dark:border-[#334155] dark:bg-[#0E1520] dark:text-[#F1F5F9]"
              />
              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-md border border-[#12263A] px-3 py-2 text-xs font-medium text-[#12263A] transition-colors hover:bg-[#12263A] hover:text-white dark:border-[#60A5FA] dark:text-[#60A5FA] dark:hover:bg-[#1E5F8A] dark:hover:text-white"
              >
                <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                Salvar registro
              </button>
            </div>
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-[#A61C1C] dark:text-[#F87171]">
              {formError}
            </p>
          )}
        </form>

        {/* Attached Items Gallery / List */}
        <div className="lg:col-span-7">
          {tabItems.length === 0 ? (
            <div className="flex h-full min-h-[210px] flex-col items-center justify-center rounded-lg border border-dashed border-[#CFCBC2] bg-[#FAF9F6] p-6 text-center dark:border-[#334155] dark:bg-[#111927]">
              <p className="text-sm font-medium text-[#334155] dark:text-[#CBD5E1]">
                Nenhum item anexado em {currentTabConfig.label} ainda
              </p>
              <p className="mt-1 max-w-md text-xs leading-relaxed text-[#64748B] dark:text-[#94A3B8]">
                Utilize o painel ao lado para anexar seus arquivos locais (salvos com segurança no IndexedDB do navegador) ou registrar links de modelos, renders, simulações e vídeos deste capítulo.
              </p>
            </div>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2">
              {tabItems.map((item) => {
                const blobUrl = getBlobUrl(item);
                const ytEmbed = item.externalUrl ? extractYouTubeEmbedUrl(item.externalUrl) : null;
                const isSelected3d = active3dId === item.id;

                return (
                  <article
                    key={item.id}
                    className={`flex flex-col justify-between rounded-lg border p-3.5 transition-colors ${
                      isSelected3d
                        ? 'border-[#1E5F8A] bg-[#F1F7FB] dark:border-[#60A5FA] dark:bg-[#1B2A40]'
                        : 'border-[#EAE7DF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#111927]'
                    }`}
                  >
                    <div>
                      {item.category === 'renderImage' && blobUrl && (
                        <button
                          type="button"
                          onClick={() => setLightboxUrl({ url: blobUrl, title: item.title })}
                          className="mb-3 block w-full overflow-hidden rounded-md border border-[#EAE7DF] dark:border-[#253349]"
                          aria-label={`Ampliar imagem ${item.title}`}
                        >
                          <img
                            src={blobUrl}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="h-36 w-full object-cover transition-transform duration-200 hover:scale-[1.02]"
                          />
                        </button>
                      )}

                      {item.category === 'video' && blobUrl && (
                        <video
                          src={blobUrl}
                          controls
                          className="mb-3 h-36 w-full rounded-md bg-black object-contain"
                        />
                      )}

                      {item.category === 'video' && !blobUrl && ytEmbed && (
                        <iframe
                          src={ytEmbed}
                          title={item.title}
                          className="mb-3 h-36 w-full rounded-md border-0"
                          allowFullScreen
                        />
                      )}

                      <h4 className="text-sm font-semibold text-[#12263A] dark:text-[#F1F5F9]">
                        {item.title}
                      </h4>
                      <p className="mt-0.5 text-[11px] text-[#64748B] dark:text-[#94A3B8] tabular-nums">
                        {item.fileName ? `${item.fileName} · ${formatBytes(item.fileSize)}` : 'Referência externa'}
                      </p>
                      {item.notes && (
                        <p className="mt-2 text-xs leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
                          {item.notes}
                        </p>
                      )}
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE7DF] pt-2.5 dark:border-[#253349]">
                      <div className="flex flex-wrap items-center gap-2">
                        {item.category === 'model3d' && item.blob && (
                          <button
                            type="button"
                            onClick={() => setActive3dId(item.id)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#1E5F8A] hover:underline dark:text-[#60A5FA]"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            {isSelected3d ? 'Em exibição 3D' : 'Abrir no 3D'}
                          </button>
                        )}
                        {item.category === 'simulation' && item.blob && (
                          <button
                            type="button"
                            onClick={() => handleInspectSimulation(item)}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#1E5F8A] hover:underline dark:text-[#60A5FA]"
                          >
                            <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Inspecionar dados
                          </button>
                        )}
                        {blobUrl && (
                          <a
                            href={blobUrl}
                            download={item.fileName || item.title}
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#4A5568] hover:text-[#12263A] dark:text-[#94A3B8] dark:hover:text-white"
                          >
                            <Download className="h-3.5 w-3.5" aria-hidden="true" />
                            Baixar
                          </a>
                        )}
                        {item.externalUrl && (
                          <a
                            href={item.externalUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-xs font-medium text-[#1E5F8A] hover:underline dark:text-[#60A5FA]"
                          >
                            <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Abrir link
                          </a>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        aria-label={`Remover anexo ${item.title}`}
                        className="inline-flex items-center gap-1 text-xs text-[#A61C1C] hover:underline dark:text-[#F87171]"
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Remover
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Image Lightbox */}
      {lightboxUrl && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Visualização ampliada de ${lightboxUrl.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-6"
          onClick={() => setLightboxUrl(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-5xl overflow-hidden rounded-lg bg-[#FFFFFF] p-3 dark:bg-[#162033]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-2 flex items-center justify-between px-1">
              <span className="text-sm font-medium text-[#12263A] dark:text-[#F1F5F9]">
                {lightboxUrl.title}
              </span>
              <button
                type="button"
                onClick={() => setLightboxUrl(null)}
                aria-label="Fechar visualização ampliada"
                className="rounded-md p-1 text-[#4A5568] hover:bg-[#F4F2EC] dark:text-[#CBD5E1] dark:hover:bg-[#1E293B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={lightboxUrl.url}
              alt={lightboxUrl.title}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto rounded object-contain"
            />
          </div>
        </div>
      )}

      {/* Text / CSV / JSON Simulation Inspector */}
      {previewText && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Dados da simulação ${previewText.title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-6"
          onClick={() => setPreviewText(null)}
        >
          <div
            className="max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-lg border border-[#DCD8CF] bg-[#FFFFFF] p-5 dark:border-[#253349] dark:bg-[#162033]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between border-b border-[#EAE7DF] pb-2 dark:border-[#253349]">
              <h4 className="text-sm font-semibold text-[#12263A] dark:text-[#F1F5F9]">
                Inspeção de Simulação — {previewText.title}
              </h4>
              <button
                type="button"
                onClick={() => setPreviewText(null)}
                aria-label="Fechar inspeção de simulação"
                className="rounded-md p-1 text-[#4A5568] hover:bg-[#F4F2EC] dark:text-[#CBD5E1]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <pre className="max-h-[65vh] overflow-auto rounded-md bg-[#F8F7F4] p-4 font-mono text-xs text-[#1C2127] dark:bg-[#0E1520] dark:text-[#E2E8F0]">
              {previewText.content}
            </pre>
          </div>
        </div>
      )}
    </section>
  );
};
