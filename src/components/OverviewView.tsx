import React from 'react';
import { ArrowRight, BookOpen, Compass, Layers } from 'lucide-react';
import { CHAPTERS_1_TO_4, GENERATED_PLATES } from '../data/chaptersData';
import { VEHICLES_DATA, VehicleId } from '../data/vehiclesData';

export type RouteId =
  | 'execution'
  | 'overview'
  | 'cap1'
  | 'cap2'
  | 'cap3'
  | 'cap4'
  | 'cap5'
  | 'media'
  | 'templates';

interface OverviewViewProps {
  onNavigate: (route: RouteId, vehicle?: VehicleId) => void;
  totalAttachments: number;
  completedChecklistCount: number;
  totalChecklistCount: number;
}

export const OverviewView: React.FC<OverviewViewProps> = ({
  onNavigate,
  totalAttachments,
  completedChecklistCount,
  totalChecklistCount,
}) => {
  const progressPct =
    totalChecklistCount > 0 ? Math.round((completedChecklistCount / totalChecklistCount) * 100) : 0;

  return (
    <div className="space-y-12">
      {/* Editorial Monograph Hero */}
      <section className="grid items-stretch gap-8 lg:grid-cols-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#1E5F8A] dark:text-[#60A5FA]">
              Manual Técnico Interdisciplinar · Edição 2026 · Ecossistema 100% Gratuito
            </p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.12] font-semibold tracking-tight text-[#12263A] dark:text-[#F8FAFC] sm:text-5xl">
              Livro Guia Avançado de Organização, Criação e Engenharia de Produtos
            </h1>
            <p className="mt-4 max-w-prose text-base leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
              Cinco pilares interdependentes — Planejamento, Estudo de Alta Retenção (FSRS),
              Empreendedorismo, Produção Artística Digital e Engenharia de Cinco Veículos — integrados
              com simuladores paramétricos, visualizador WebGL 3D e espaço persistente para anexar seus
              modelos, renders, simulações e vídeos.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('execution')}
              className="inline-flex items-center gap-2 rounded-lg bg-[#12263A] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E5F8A] dark:bg-[#1E5F8A] dark:hover:bg-[#2574A9]"
            >
              Abrir Painel, Gantt &amp; Orçamento
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('cap1')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#DCD8CF] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#12263A] transition-colors hover:border-[#1E5F8A] dark:border-[#334155] dark:bg-[#162033] dark:text-[#F1F5F9]"
            >
              Ler Capítulo 1
            </button>
          </div>
        </div>

        <figure className="overflow-hidden rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#162033] lg:col-span-6">
          <img
            src={GENERATED_PLATES.hero}
            alt="Prancha técnica editorial ilustrando a integração entre aeronave RC, monoposto Formula Student, foguete líquido e satélite CubeSat 1U"
            referrerPolicy="no-referrer"
            className="h-full min-h-[260px] w-full object-cover"
          />
        </figure>
      </section>

      {/* Operational KPI Ribbon (Full width below hero split) */}
      <section
        aria-label="Indicadores do guia interativo"
        className="grid grid-cols-2 gap-4 border-y border-[#DCD8CF] py-5 dark:border-[#253349] md:grid-cols-4"
      >
        <div>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Arquitetura Completa</p>
          <p className="mt-1 font-mono text-lg font-semibold text-[#12263A] tabular-nums dark:text-white">
            5 Pilares · 5 Veículos
          </p>
        </div>
        <div>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Matriz de Produção</p>
          <p className="mt-1 font-mono text-lg font-semibold text-[#12263A] tabular-nums dark:text-white">
            25 IMG · 27 VID
          </p>
        </div>
        <div>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Progresso de Checklists</p>
          <p className="mt-1 font-mono text-lg font-semibold text-[#1B6B46] tabular-nums dark:text-[#34D399]">
            {completedChecklistCount}/{totalChecklistCount} ({progressPct}%)
          </p>
        </div>
        <div>
          <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">Seus Anexos Locais</p>
          <p className="mt-1 font-mono text-lg font-semibold text-[#1E5F8A] tabular-nums dark:text-[#60A5FA]">
            {totalAttachments} {totalAttachments === 1 ? 'ativo salvo' : 'ativos salvos'}
          </p>
        </div>
      </section>

      {/* Interactive 5-Pillar Feedback Diagram */}
      <section className="rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-6 dark:border-[#253349] dark:bg-[#162033]">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
            Prefácio e Arquitetura Sistêmica
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold text-[#12263A] dark:text-[#F8FAFC]">
            Mapa de Retroalimentação entre os Cinco Pilares
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#4A5568] dark:text-[#CBD5E1]">
            Projetos de engenharia raramente fracassam por falta de talento isolado — eles colapsam
            na interface entre tempo, caixa, memória técnica, documentação visual e rigor de
            sistemas. Selecione qualquer pilar abaixo para navegar diretamente ao capítulo.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {[
            {
              id: 'cap1' as RouteId,
              idx: '01',
              name: 'Planejamento',
              flow: 'Tempo 168h, Caixa Base Zero, Nutrição, Treino e Casa 3D',
              feeds: 'Alimenta Disciplina e Foco',
            },
            {
              id: 'cap2' as RouteId,
              idx: '02',
              name: 'Estudo FSRS',
              flow: 'Obsidian Cornell, Anki FSRS, Caderno de Erros e Editais',
              feeds: 'Constrói Competência Técnica',
            },
            {
              id: 'cap3' as RouteId,
              idx: '03',
              name: 'Empreender',
              flow: 'Sede 3D NBR 9050, Estúdio, Hospedagem, CMV e CRM',
              feeds: 'Gera Caixa para P&D',
            },
            {
              id: 'cap4' as RouteId,
              idx: '04',
              name: 'Artes Gratuitas',
              flow: 'Krita, Blender, Rigify, Godot, VFX Matchmoving e Cinema',
              feeds: 'Entrega CAD, Renders e Vídeo',
            },
            {
              id: 'cap5' as RouteId,
              idx: '05',
              name: 'Engenharia 5V',
              flow: 'Aeronave RC, Formula Student, Foguete, CubeSat e Moto',
              feeds: 'Retroalimenta Portfólio e Receita',
            },
          ].map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => onNavigate(p.id)}
              className="group flex flex-col justify-between rounded-lg border border-[#EAE7DF] bg-[#FAF9F6] p-4 text-left transition-colors hover:border-[#1E5F8A] hover:bg-[#FFFFFF] dark:border-[#253349] dark:bg-[#111927] dark:hover:border-[#60A5FA]"
            >
              <div>
                <span className="font-mono text-xs font-semibold text-[#1E5F8A] dark:text-[#60A5FA]">
                  Pilar {p.idx}
                </span>
                <h3 className="mt-1 font-serif text-lg font-semibold text-[#12263A] group-hover:text-[#1E5F8A] dark:text-[#F8FAFC] dark:group-hover:text-[#60A5FA]">
                  {p.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52606D] dark:text-[#94A3B8]">
                  {p.flow}
                </p>
              </div>
              <p className="mt-4 border-t border-[#EAE7DF] pt-2.5 text-[11px] font-medium text-[#12263A] dark:border-[#253349] dark:text-[#CBD5E1]">
                {p.feeds} →
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Engineering 5-Vehicle Directory */}
      <section>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
              Capítulo 05 · Ciclo NASA/SP-2016-6105
            </p>
            <h2 className="mt-1 font-serif text-2xl font-semibold text-[#12263A] dark:text-[#F8FAFC]">
              Cinco Veículos Completos com Estúdio 3D e Simulador Dedicado
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('cap5', 'aeronave')}
            className="text-sm font-medium text-[#1E5F8A] hover:underline dark:text-[#60A5FA]"
          >
            Explorar engenharia veicular →
          </button>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {VEHICLES_DATA.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => onNavigate('cap5', v.id)}
              className="flex flex-col justify-between rounded-xl border border-[#DCD8CF] bg-[#FFFFFF] p-5 text-left transition-colors hover:border-[#1E5F8A] dark:border-[#253349] dark:bg-[#162033] dark:hover:border-[#60A5FA]"
            >
              <div>
                <p className="font-mono text-xs text-[#1E5F8A] dark:text-[#60A5FA]">
                  Seção {v.code} · 6 Fases + Modelo 3D
                </p>
                <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#12263A] dark:text-[#F8FAFC]">
                  {v.shortName}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#52606D] dark:text-[#94A3B8]">
                  {v.subtitle}
                </p>
              </div>
              <div className="mt-4 border-t border-[#EAE7DF] pt-3 text-xs font-medium text-[#12263A] dark:border-[#253349] dark:text-[#CBD5E1]">
                {v.keySpecs[0].label}: <span className="font-mono">{v.keySpecs[0].value}</span>
              </div>
            </button>
          ))}

          {/* Quick Jump Card to Templates & Media */}
          <div className="flex flex-col justify-between rounded-xl border border-[#DCD8CF] bg-[#FAF9F6] p-5 dark:border-[#253349] dark:bg-[#111927]">
            <div>
              <p className="font-mono text-xs text-[#1B6B46] dark:text-[#34D399]">
                Entregáveis 2, 3 e 4
              </p>
              <h3 className="mt-1.5 font-serif text-lg font-semibold text-[#12263A] dark:text-[#F8FAFC]">
                Matriz de Mídia, Templates CSV e Normas
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#52606D] dark:text-[#94A3B8]">
                Baixe planilhas prontas (Base Zero, Edital, Aeronave, Baralho Anki FSRS, MkDocs) e
                consulte a matriz completa de 25 imagens, 27 vídeos e normas técnicas.
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-3 border-t border-[#EAE7DF] pt-3 dark:border-[#253349]">
              <button
                type="button"
                onClick={() => onNavigate('media')}
                className="text-xs font-semibold text-[#1E5F8A] hover:underline dark:text-[#60A5FA]"
              >
                Abrir Matriz de Mídia →
              </button>
              <button
                type="button"
                onClick={() => onNavigate('templates')}
                className="text-xs font-semibold text-[#1B6B46] hover:underline dark:text-[#34D399]"
              >
                Baixar Templates →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Highlights Strip */}
      <section className="grid gap-6 border-t border-[#DCD8CF] pt-8 dark:border-[#253349] md:grid-cols-3">
        <div className="flex gap-3.5">
          <BookOpen className="mt-0.5 h-5 w-5 shrink-0 text-[#1E5F8A]" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-base font-semibold text-[#12263A] dark:text-[#F8FAFC]">
              Profundidade Editorial
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#52606D] dark:text-[#94A3B8]">
              Todos os {CHAPTERS_1_TO_4.length + 1} capítulos trazem derivações matemáticas, exemplos
              numéricos resolvidos e caixas de prevenção contra erros críticos.
            </p>
          </div>
        </div>
        <div className="flex gap-3.5">
          <Layers className="mt-0.5 h-5 w-5 shrink-0 text-[#1E5F8A]" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-base font-semibold text-[#12263A] dark:text-[#F8FAFC]">
              Espaço Dedicado para Anexos
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#52606D] dark:text-[#94A3B8]">
              Cada capítulo e cada veículo dispõe de visualizador WebGL 3D (.glb/.gltf/.obj/.stl),
              galeria de renders, inspetor de simulações e reprodutor de vídeos salvos em IndexedDB.
            </p>
          </div>
        </div>
        <div className="flex gap-3.5">
          <Compass className="mt-0.5 h-5 w-5 shrink-0 text-[#1E5F8A]" aria-hidden="true" />
          <div>
            <h3 className="font-serif text-base font-semibold text-[#12263A] dark:text-[#F8FAFC]">
              Simuladores e Exportação PDF
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#52606D] dark:text-[#94A3B8]">
              Teste hipóteses em tempo real em cada pilar e exporte qualquer capítulo em PDF editorial
              limpo via folha de impressão otimizada.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
