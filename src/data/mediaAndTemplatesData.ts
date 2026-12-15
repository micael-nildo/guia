// Complete Deliverable 2 (25 IMG + 27 VID matrix), Deliverable 3 (Templates + 15 Anki cards),
// Deliverable 4 (MkDocs / LaTeX exports), Appendix A (Compliance), and Appendix B (Glossary).

export interface MediaAssetSpec {
  code: string;
  type: 'IMG' | 'VID';
  chapter: string;
  batch: 'Lote A (Screencast)' | 'Lote B (3D / CAD)' | 'Lote C (Estúdio)' | 'Lote D (Oficina / Campo)';
  toolOrDuration: string;
  specification: string;
}

export const MEDIA_IMAGE_SPECS: MediaAssetSpec[] = [
  { code: 'IMG-1.1', type: 'IMG', chapter: 'Cap. 1', batch: 'Lote A (Screencast)', toolOrDuration: 'Google Agenda + Inkscape', specification: 'Captura 1920×1080 de semana (Seg–Dom) em blocos por cor (Estudo, Saúde, Empresa, Artes, Engenharia) e faixa hachurada "Buffer 15% (7,5 h)" com setas nos blocos de 90 min.' },
  { code: 'IMG-1.2', type: 'IMG', chapter: 'Cap. 1', batch: 'Lote A (Screencast)', toolOrDuration: 'Google Sheets / Calc', specification: 'Dashboard fundo branco limpo: gráfico de rosca 50/15/20/15 sobre R$ 6.000, barra Reserva 6 meses e tabela de projeção do Fundo P&D.' },
  { code: 'IMG-1.3', type: 'IMG', chapter: 'Cap. 1', batch: 'Lote C (Estúdio)', toolOrDuration: 'Câmera 50 mm / luz natural', specification: 'Flat lay 90° superior: 10 potes herméticos etiquetados, balança digital e quadro lateral 2700 kcal | 150g P | 372g C | 68g G.' },
  { code: 'IMG-1.4', type: 'IMG', chapter: 'Cap. 1', batch: 'Lote C (Estúdio)', toolOrDuration: 'Inkscape / Krita', specification: 'Infográfico técnico em 3 faixas (Agachamento, Supino/Flexão, Terra) comparando execução correta vs. erros com vetores de coluna e centro de massa.' },
  { code: 'IMG-1.5.1', type: 'IMG', chapter: 'Cap. 1', batch: 'Lote B (3D / CAD)', toolOrDuration: 'LibreCAD + Blender Cycles', specification: 'Tríptico 3000×1200 px: planta 2D cotada em mm, corte isométrico clay render e render Cycles com Nishita Sky e texturas Poly Haven.' },
  { code: 'IMG-2.1', type: 'IMG', chapter: 'Cap. 2', batch: 'Lote A (Screencast)', toolOrDuration: 'Obsidian + Anki', specification: 'Tela 50/50: nota Obsidian (Cornell + diagrama SVG) à esquerda e 3 cartões atômicos Anki (Cloze, MathJax, Image Occlusion) à direita.' },
  { code: 'IMG-2.2', type: 'IMG', chapter: 'Cap. 2', batch: 'Lote C (Estúdio)', toolOrDuration: 'Notion / Sheets', specification: 'Tabela do Caderno de Erros com 10 linhas, classificação de 4 causas raiz, regra corretiva e ID clicável do flashcard.' },
  { code: 'IMG-2.3', type: 'IMG', chapter: 'Cap. 2', batch: 'Lote A (Screencast)', toolOrDuration: 'Google Sheets', specification: 'Painel de 4 concursos com progresso verticalizado (68%, 42%), evolução de 5 simulados e linha da nota de corte histórica.' },
  { code: 'IMG-2.4', type: 'IMG', chapter: 'Cap. 2', batch: 'Lote A (Screencast)', toolOrDuration: 'Obsidian Kanban / Trello', specification: 'Quadro semestral de 4 colunas com cartões etiquetados por disciplina e peso na média final.' },
  { code: 'IMG-2.5', type: 'IMG', chapter: 'Cap. 2', batch: 'Lote A (Screencast)', toolOrDuration: 'Notion / Sheets', specification: 'Matriz de 5 cursos técnicos gratuitos (CS50, MIT 18.06, Drawabox, Godot, OpenFOAM) com barra de progresso e URL do entregável público.' },
  { code: 'IMG-3.1.1', type: 'IMG', chapter: 'Cap. 3', batch: 'Lote B (3D / CAD)', toolOrDuration: 'Blender Cycles', specification: 'Planta humanizada 3D axonométrica sem teto com fluxos por cor (Cliente azul, Produção amarelo, Estoque cinza) e cotas ABNT NBR 9050.' },
  { code: 'IMG-3.1.2', type: 'IMG', chapter: 'Cap. 3', batch: 'Lote B (3D / CAD)', toolOrDuration: 'Inkscape + Blender', specification: 'Diagrama horizontal de 5 etapas (Briefing → 50% Sinal → Blockout → Lookdev → Entrega) com evolução real do mesmo ativo 3D.' },
  { code: 'IMG-3.1.3', type: 'IMG', chapter: 'Cap. 3', batch: 'Lote C (Estúdio)', toolOrDuration: 'Câmera 16–24 mm + tripé', specification: 'Fotografia arquitetônica com verticais corrigidas (5200K), mesa ergonômica, fechadura digital visível e checklist de 10 itens.' },
  { code: 'IMG-3.1.4', type: 'IMG', chapter: 'Cap. 3', batch: 'Lote C (Estúdio)', toolOrDuration: 'Câmera 50–85 mm', specification: 'Foto gastronômica a 45° em luz lateral difusa acompanhada do quadro da Ficha Técnica (CMV R$ 10,80 | Venda R$ 35,00 | 30,86%).' },
  { code: 'IMG-3.2', type: 'IMG', chapter: 'Cap. 3', batch: 'Lote A (Screencast)', toolOrDuration: 'HubSpot/Trello + Inkscape', specification: 'Funil CRM anotado com conversões (Lead 40 → Diagnóstico 15 → Proposta 10 → Fechado 3) + proposta comercial de 1 página.' },
  { code: 'IMG-3.3', type: 'IMG', chapter: 'Cap. 3', batch: 'Lote C (Estúdio)', toolOrDuration: 'DaVinci / YT Studio', specification: 'Grade de 3 thumbnails A/B (regra dos terços, alto contraste, máx. 3 palavras) + gráfico de retenção real anotado.' },
  { code: 'IMG-4.1', type: 'IMG', chapter: 'Cap. 4', batch: 'Lote A (Screencast)', toolOrDuration: 'Krita', specification: 'Folha horizontal de processo em 4 painéis idênticos: thumbnail 4 valores, lineart, cores + sombra Multiply e render final.' },
  { code: 'IMG-4.2', type: 'IMG', chapter: 'Cap. 4', batch: 'Lote A (Screencast)', toolOrDuration: 'Blender Cycles', specification: 'Turntable sheet 3840×2160 cinza neutro: vistas Frente/Lado/Costas, busto wireframe azul e 3 mapas PBR (Albedo, Normal, Roughness).' },
  { code: 'IMG-4.3', type: 'IMG', chapter: 'Cap. 4', batch: 'Lote A (Screencast)', toolOrDuration: 'Blender + Krita', specification: 'Sobreposição onion-skin de 7 poses-chave com arcos vermelhos + recorte do Graph Editor exibindo curvas Bezier limpas.' },
  { code: 'IMG-4.4', type: 'IMG', chapter: 'Cap. 4', batch: 'Lote A (Screencast)', toolOrDuration: 'Godot Engine / UE5', specification: 'Divisão lado a lado da mesma câmera de fase: Greybox em blocos métricos à esquerda vs. Vertical Slice PBR/HUD à direita.' },
  { code: 'IMG-4.5', type: 'IMG', chapter: 'Cap. 4', batch: 'Lote A (Screencast)', toolOrDuration: 'Blender Compositor', specification: 'Árvore de nós à esquerda + fotograma em 4 faixas wipe (filmagem crua → tracking → 3D + Shadow Catcher → final colorizado).' },
  { code: 'IMG-4.6', type: 'IMG', chapter: 'Cap. 4', batch: 'Lote C (Estúdio)', toolOrDuration: 'DaVinci Resolve', specification: 'Tríptico: quadro do Storyboard à esquerda, fotograma real no centro e escopos RGB Parade + Vectorscope à direita.' },
  { code: 'IMG-5.1', type: 'IMG', chapter: 'Cap. 5', batch: 'Lote B (3D / CAD)', toolOrDuration: 'FreeCAD + XFLR5', specification: 'Prancha A3 3 vistas cotadas (b=1,10 m, MAC=228 mm, CG 25%), zona 60°/30° da cauda e curva de sustentação no XFLR5.' },
  { code: 'IMG-5.2', type: 'IMG', chapter: 'Cap. 5', batch: 'Lote B (3D / CAD)', toolOrDuration: 'CAD + OpenFOAM', specification: 'Vista explodida CAD do monoposto + contorno Cp em CFD no assoalho/asa + quadro comparativo das 6 categorias Formula Student.' },
  { code: 'IMG-5.3', type: 'IMG', chapter: 'Cap. 5', batch: 'Lote B (3D / CAD)', toolOrDuration: 'Inkscape + OpenRocket', specification: 'P&ID normalizado (tanque único, pistão, GSE) + corte longitudinal cotado do Mojave Sphinx (4×96 in) + curva OpenRocket.' },
  { code: 'IMG-5.4', type: 'IMG', chapter: 'Cap. 5', batch: 'Lote B (3D / CAD)', toolOrDuration: 'FreeCAD + NASA GMAT', specification: 'Vista explodida PC/104 no chassi 1U (100×100×113,5 mm) + órbita LEO 500 km no GMAT + fotografia do FlatSat em bancada ESD.' },
  { code: 'IMG-5.5', type: 'IMG', chapter: 'Cap. 5', batch: 'Lote B (3D / CAD)', toolOrDuration: 'CAD + PrePoMax/FEA', specification: 'Perfil lateral com vetores rake (24°), trail (102,9 mm), entre-eixos (1380 mm), CG e anti-squat + mapa Von Mises a 1,23g.' },
];

export const MEDIA_VIDEO_SPECS: MediaAssetSpec[] = [
  { code: 'VID-1.1', type: 'VID', chapter: 'Cap. 1', batch: 'Lote A (Screencast)', toolOrDuration: '4 min · OBS 60fps', specification: '0:00 Gancho agenda caótica vs. cor | 0:20 Timelapse 2x alocando 117h fixas + 7,5h buffer + 29 blocos | 2:30 Revisão de domingo | 3:40 Checklist.' },
  { code: 'VID-1.2', type: 'VID', chapter: 'Cap. 1', batch: 'Lote A (Screencast)', toolOrDuration: '4 min · OBS 60fps', specification: '0:00 Dashboard zerado | 0:20 5 lançamentos reais + fórmula SOMASES | 2:15 Reserva 6 meses e saldo P&D | 3:30 Regra CPF/CNPJ.' },
  { code: 'VID-1.3', type: 'VID', chapter: 'Cap. 1', batch: 'Lote C (Estúdio)', toolOrDuration: '5 min · Top-Down', specification: '0:00 Bancada vazia + cronômetro | 0:20 Pesagem TACO | 1:30 Cocção paralela (forno/grelha/panela) | 3:45 Porcionamento e etiquetas.' },
  { code: 'VID-1.4', type: 'VID', chapter: 'Cap. 1', batch: 'Lote C (Estúdio)', toolOrDuration: '4 min · 60fps Dual', specification: '0:00 Tela dividida frontal+lateral | 0:20 Agachamento e terra com cadência 3-1-1-0 e bracing | 2:40 Training log | 3:40 Zona 2.' },
  { code: 'VID-1.5.1', type: 'VID', chapter: 'Cap. 1', batch: 'Lote B (3D / CAD)', toolOrDuration: '5 min · Blender Cycles', specification: '0:00 Trena → .dxf LibreCAD | 0:30 Timelapse extrusão | 2:00 Walkthrough 1ª pessoa com wipe wireframe→clay→Cycles | 4:30 Sol real.' },
  { code: 'VID-2.1', type: 'VID', chapter: 'Cap. 2', batch: 'Lote A (Screencast)', toolOrDuration: '4 min · OBS 60fps', specification: '0:00 Teorema PDF | 0:20 Síntese Obsidian | 1:20 2 cartões Anki (Cloze + Image Occlusion) | 2:30 FSRS (R=0,90) | 3:00 Sessão real.' },
  { code: 'VID-2.2', type: 'VID', chapter: 'Cap. 2', batch: 'Lote C (Estúdio)', toolOrDuration: '3 min · Tablet', specification: '0:00 Enunciado | 0:15 Resolução com erro proposital de leitura | 1:40 Diagnóstico e Caderno de Erros | 2:40 Conversão em flashcard.' },
  { code: 'VID-2.3', type: 'VID', chapter: 'Cap. 2', batch: 'Lote A (Screencast)', toolOrDuration: '3 min · OBS 60fps', specification: '0:00 PDF edital 40 pág. | 0:20 Conversão em 10 passos para planilha verticalizada com checkboxes | 2:15 Fórmula automática de %.' },
  { code: 'VID-2.4', type: 'VID', chapter: 'Cap. 2', batch: 'Lote A (Screencast)', toolOrDuration: '3 min · OBS 60fps', specification: '0:00 Árvore de pastas 2026-2 | 0:20 Datas do plano no Google Agenda | 1:40 Calculadora média ponderada | 2:40 Conexão Cap. 5.' },
  { code: 'VID-2.5', type: 'VID', chapter: 'Cap. 2', batch: 'Lote A (Screencast)', toolOrDuration: '2 min · Split Screen', specification: '0:00 Tela 50/50 aula vs. software | 0:15 Pausa a cada 5 min reproduzindo sem olhar | 1:30 Commit final no GitHub.' },
  { code: 'VID-3.1.1', type: 'VID', chapter: 'Cap. 3', batch: 'Lote B (3D / CAD)', toolOrDuration: '3 min · Blender', specification: '0:00 Órbita 360° da fachada | 0:40 Corte arquitetônico animado com zonas de fluxo e cotas NBR 9050 | 2:10 Quantitativo extraído.' },
  { code: 'VID-3.1.2', type: 'VID', chapter: 'Cap. 3', batch: 'Lote B (3D / CAD)', toolOrDuration: '2 min · Showreel', specification: '0:00 Showreel 60–90 s de produtos, personagens e malhas | 1:25 Tela institucional com 3 pacotes produtizados.' },
  { code: 'VID-3.1.3', type: 'VID', chapter: 'Cap. 3', batch: 'Lote C (Estúdio)', toolOrDuration: '2 min · Gimbal', specification: '0:00 Fechadura digital | 0:20 Tour fluido pelos ambientes com benefícios | 1:30 Checklist de vistoria em 45 min.' },
  { code: 'VID-3.1.4', type: 'VID', chapter: 'Cap. 3', batch: 'Lote C (Estúdio)', toolOrDuration: '3 min · Cozinha', specification: '0:00 Comanda + cronômetro | 0:15 Mise en place PVPS → grelha → empratamento → termômetro → expedição | 2:15 Ficha técnica.' },
  { code: 'VID-3.2', type: 'VID', chapter: 'Cap. 3', batch: 'Lote A (Screencast)', toolOrDuration: '4 min · Encenação', specification: '0:00 Contexto ICP | 0:20 4 perguntas de diagnóstico | 2:30 Quebra de objeção de preço (valor vs. custo) | 3:30 Atualização no CRM.' },
  { code: 'VID-3.3', type: 'VID', chapter: 'Cap. 3', batch: 'Lote C (Estúdio)', toolOrDuration: '3 min · Set + DaVinci', specification: '0:00 Setup de luz 45° e microfone | 0:40 Gravação + edição DaVinci | 1:50 Exportação 16:9 + 9:16 | 2:40 Normalização -14 LUFS.' },
  { code: 'VID-4.1', type: 'VID', chapter: 'Cap. 4', batch: 'Lote A (Screencast)', toolOrDuration: '3 min · Krita 10x', specification: '0:00 PureRef + thumbnails | 0:20 Speedpaint 10x narrado (silhueta, luz quente/sombra fria) | 2:30 Antes/depois.' },
  { code: 'VID-4.2', type: 'VID', chapter: 'Cap. 4', batch: 'Lote A (Screencast)', toolOrDuration: '4 min · Blender', specification: '0:00 Ato 1 Blockout/Sculpt | 1:20 Ato 2 Retopo quads/UV/Bake | 2:40 Ato 3 Turntable 360° + teste de deformação Pose Mode.' },
  { code: 'VID-4.3', type: 'VID', chapter: 'Cap. 4', batch: 'Lote A (Screencast)', toolOrDuration: '2 min · 3 Janelas', specification: '0:00 3 janelas sincronizadas | 0:15 Referência vs. Blocking Stepped vs. Spline final (100% e 50%) | 1:30 Graph Editor.' },
  { code: 'VID-4.4', type: 'VID', chapter: 'Cap. 4', batch: 'Lote A (Screencast)', toolOrDuration: '3 min · Godot 60fps', specification: '0:00 Devlog cenas/scripts | 0:50 Greybox vs. Vertical Slice | 1:20 90 s de gameplay contínuo com contador FPS | 2:50 itch.io.' },
  { code: 'VID-4.5', type: 'VID', chapter: 'Cap. 4', batch: 'Lote A (Screencast)', toolOrDuration: '90 s · Breakdown', specification: '0:00 Cena final | 0:20 Wipe congelado: crua → tracking → clay + Shadow Catcher → Mantaflow → grading | 1:15 Reprise.' },
  { code: 'VID-4.6', type: 'VID', chapter: 'Cap. 4', batch: 'Lote C (Estúdio)', toolOrDuration: '3 min · Curta + MO', specification: '0:00 Curta 60 s | 1:00 Making-of (regra 180°, 3 luzes, áudio) | 2:00 DaVinci isolando foley/trilha e Log → Graded.' },
  { code: 'VID-5.1', type: 'VID', chapter: 'Cap. 5', batch: 'Lote D (Oficina / Campo)', toolOrDuration: '7 min · Voo RC', specification: '0:00 Planilha + XFLR5 | 1:40 Montagem asa/longarina/CG 25% | 3:20 Bancada wattímetro (<35 A) | 4:40 Voo inaugural (solo + onboard).' },
  { code: 'VID-5.2', type: 'VID', chapter: 'Cap. 5', batch: 'Lote D (Oficina / Campo)', toolOrDuration: '8 min · Pista FS', specification: '0:00 6 categorias + CFD/FEA | 1:40 TIG no gabarito + laminação | 3:50 Scrutineering | 5:30 Volta rápida com telemetria G/velocidade.' },
  { code: 'VID-5.3', type: 'VID', chapter: 'Cap. 5', batch: 'Lote D (Oficina / Campo)', toolOrDuration: '7 min · Lançamento', specification: '0:00 HalfCatSim + OpenRocket | 1:30 Usinagem + oxygen-clean | 3:00 Hidrostático 1,5×MEOP | 4:10 Hot Fire 120fps | 5:30 Voo.' },
  { code: 'VID-5.4', type: 'VID', chapter: 'Cap. 5', batch: 'Lote D (Oficina / Campo)', toolOrDuration: '6 min · Lab Espacial', specification: '0:00 NASA GMAT + Link Budget | 1:20 FlatSat ESD | 2:50 Integração 1U (3 inibidores + RBF) | 4:10 Burn-wire, vibração/TVAC e SatNOGS.' },
  { code: 'VID-5.5', type: 'VID', chapter: 'Cap. 5', batch: 'Lote D (Oficina / Campo)', toolOrDuration: '6 min · Dinamômetro', specification: '0:00 CAD + FEA 1,23g | 1:30 Notching + TIG no gabarito | 3:10 Sag 30% + dinamômetro | 4:20 Pista (externa + câmera no garfo).' },
];

export interface FlashcardItem {
  id: string;
  chapter: string;
  front: string;
  back: string;
  tags: string;
}

export const ANKI_FLASHCARDS: FlashcardItem[] = [
  { id: 'fc-1', chapter: 'Cap. 1', front: 'Qual é a reserva mínima de tempo recomendada na alocação semanal para absorver imprevistos?', back: '15% do tempo disponível semanal (ex.: 7,5 h sobre 51 h disponíveis), revisada todo domingo em 30 min.', tags: 'cap1 planejamento' },
  { id: 'fc-2', chapter: 'Cap. 1', front: 'Qual é a diferença entre TMB (Mifflin-St Jeor) e GET?', back: 'Mifflin-St Jeor estima a TMB (Taxa Metabólica Basal). O GET é obtido multiplicando GET = TMB × NAF.', tags: 'cap1 alimentacao' },
  { id: 'fc-3', chapter: 'Cap. 1', front: 'Qual é a equação da Frequência Cardíaca alvo pelo método de Karvonen?', back: 'FC_alvo = FC_rep + %I · (FC_máx - FC_rep), com Zona 2 entre 60% e 70% da reserva.', tags: 'cap1 exercicio' },
  { id: 'fc-4', chapter: 'Cap. 2', front: 'Qual é a retenção alvo recomendada ao configurar o algoritmo FSRS no Anki?', back: 'Entre 0,88 e 0,92, otimizando os parâmetros mensalmente e zerando revisões vencidas antes de novos cartões.', tags: 'cap2 estudo anki' },
  { id: 'fc-5', chapter: 'Cap. 2', front: 'Em provas estilo Cebraspe (L = C - E), a partir de qual probabilidade de acerto p vale a pena responder?', back: 'p > 0,50, pois o valor esperado é E[ΔL] = 2p - 1 > 0.', tags: 'cap2 concursos' },
  { id: 'fc-6', chapter: 'Cap. 3', front: 'Qual é a fórmula do Fator de Correção (FC) em fichas técnicas de restaurante e a faixa saudável de CMV?', back: 'FC = Peso Bruto / Peso Líquido. Faixa saudável de CMV: 28% a 35% do preço de venda.', tags: 'cap3 empreender restaurante' },
  { id: 'fc-7', chapter: 'Cap. 3', front: 'Quais são as dimensões mínimas da ABNT NBR 9050 para vão livre de porta e inclinação máxima de rampa?', back: 'Vão livre de porta ≥ 0,80 m e inclinação máxima de rampa de 8,33% (1:12).', tags: 'cap3 arquitetura normas' },
  { id: 'fc-8', chapter: 'Cap. 4', front: 'Qual é o limite máximo aceitável de erro no Camera Tracking (Blender) e a regra do obturador 180°?', back: 'Erro de tracking < 0,5 pixel; velocidade do obturador t = 1 / (2 · FPS) (ex.: 1/48 s em 24 fps).', tags: 'cap4 artes vfx video' },
  { id: 'fc-9', chapter: 'Cap. 5', front: 'Qual é a fórmula da Corda Aerodinâmica Média (MAC) de uma asa trapezoidal e onde posicionar o CG inicial?', back: 'MAC = (2/3)·c_r·(1 + λ + λ²)/(1 + λ). Posicionar o CG a 25% da MAC a partir do bordo de ataque.', tags: 'cap5 aeronave' },
  { id: 'fc-10', chapter: 'Cap. 5', front: 'Como funciona a regra antiespinho 60° / 30° na cauda de uma aeronave?', back: 'Traçam-se linhas a 60° do bordo de ataque e 30° do bordo de fuga do estabilizador horizontal; ao menos 1/3 do leme deve ficar fora dessa esteira.', tags: 'cap5 aeronave' },
  { id: 'fc-11', chapter: 'Cap. 5', front: 'Quais são as 6 categorias oficiais existentes na Formula Student / FSAE global?', back: 'CV (Combustão), HY (Híbrido), EV (Elétrico), DV/DC/FS-AI (Autônomo), H2 (Hidrogênio: FCEV/H2CV/H2HY) e C2 (Concept Class).', tags: 'cap5 carro formula_student' },
  { id: 'fc-12', chapter: 'Cap. 5', front: 'Qual é o diferencial arquitetural do tanque do foguete Mojave Sphinx (Half Cat Rocketry)?', back: 'Tanque único estrutural em Al 6061-T6 dividido por um pistão interno móvel: a pressão de vapor do N₂O pressuriza e injeta ambos os propelentes.', tags: 'cap5 foguete' },
  { id: 'fc-13', chapter: 'Cap. 5', front: 'Qual fator de segurança é obrigatório no teste hidrostático do tanque e por que nunca usar gás?', back: 'Pressurizar com água a 1,5 × MEOP atrás de barreira; jamais usar gás devido à energia elástica explosiva armazenada.', tags: 'cap5 foguete seguranca' },
  { id: 'fc-14', chapter: 'Cap. 5', front: 'Quais são as dimensões oficiais de um CubeSat 1U (CDS Rev. 14.1) e os tempos de inibição pós-ejeção?', back: '100,0 × 100,0 × 113,5 mm (massa ≤ 2,00 kg); 3 inibidores + pino RBF; 30 min para deployables e 45 min para RF.', tags: 'cap5 satelite cubesat' },
  { id: 'fc-15', chapter: 'Cap. 5', front: 'Qual é a equação exata do Trail de uma motocicleta em função do raio R_w, rake ε e offset d?', back: 'Trail = (R_w·sin ε - d) / cos ε (faixa esportiva típica: 90 a 105 mm).', tags: 'cap5 moto' },
];

export interface ComplianceRow {
  domain: string;
  standard: string;
  requirement: string;
}

export const COMPLIANCE_MATRIX: ComplianceRow[] = [
  { domain: 'Sede Empresarial', standard: 'ABNT NBR 9050', requirement: 'Acessibilidade: portas ≥ 0,80 m, corredores ≥ 0,90/1,20 m, rampas ≤ 8,33%, sanitário acessível.' },
  { domain: 'Hospedagem', standard: 'Lei nº 8.245/91', requirement: 'Contratos de temporada (≤ 90 dias) vs. residencial + verificação da convenção condominial.' },
  { domain: 'Restaurante', standard: 'ANVISA RDC 216/2004', requirement: 'Controle térmico diário (≤ 4 °C / ≤ -18 °C), rotulagem PVPS, POPs de higienização e alvará.' },
  { domain: 'Aeronave RC/VANT', standard: 'ANAC RBAC-E 94 / DECEA', requirement: 'Cadastro SISANT (> 250 g), solicitação de espaço aéreo SARPAS e distância de terceiros.' },
  { domain: 'Formula Student', standard: 'FSG / FSAE / H2 Rules', requirement: 'Scrutineering, Impact Attenuator, TSAL/IMD/BMS (EV/HY), EBS (DV) e circuito analógico H2.' },
  { domain: 'Foguete Líquido', standard: 'HCR-5100 / Tripoli / DECEA', requirement: 'Limpeza oxygen-clean (N₂O), teste hidrostático 1,5×MEOP com água, zona de exclusão e NOTAM.' },
  { domain: 'Satélite CubeSat', standard: 'CDS Rev. 14.1 / ASTM E595 / ITU-ANATEL', requirement: 'Envelope 100×100×113,5 mm, 3 inibidores + RBF, 30/45 min, TML ≤ 1%, CVCM ≤ 0,1% e licença RF.' },
  { domain: 'Motocicleta', standard: 'MotoStudent / SENATRAN', requirement: 'Inspeção estrutural/freios em pista; homologação artesanal CAT/CCT se destinada a via pública.' },
  { domain: 'Eng. Sistemas', standard: 'NASA/SP-2016-6105', requirement: 'Revisões formais (PDR/CDR), controle de configuração e verificação por ensaio progressivo.' },
];

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export const GLOSSARY_ENTRIES: GlossaryEntry[] = [
  { term: 'BOM (Bill of Materials)', definition: 'Lista estruturada de todos os componentes, especificações, quantidades, fornecedores e custos de um projeto.' },
  { term: 'CMV (Custo da Mercadoria Vendida)', definition: 'Razão percentual entre o custo real dos insumos consumidos em um prato/produto (já corrigidos pelo FC) e seu preço de venda.' },
  { term: 'FSRS (Free Spaced Repetition Scheduler)', definition: 'Algoritmo moderno de repetição espaçada no Anki baseado em memória de três componentes: Estabilidade (S), Dificuldade (D) e Recuperabilidade (R).' },
  { term: 'MAC (Mean Aerodynamic Chord)', definition: 'Corda aerodinâmica média usada como referência para posicionamento do Centro de Gravidade (25% MAC) e estabilidade longitudinal.' },
  { term: 'MEOP (Maximum Expected Operating Pressure)', definition: 'Maior pressão prevista em operação normal de um vaso/tanque pressurizado (base para o teste hidrostático obrigatório de 1,5×MEOP).' },
  { term: 'PVPS', definition: 'Controle de estoque "Primeiro que Vence, Primeiro que Sai", mandatório em operações de alimentos sob ANVISA RDC 216/2004.' },
  { term: 'TVAC (Thermal Vacuum Testing)', definition: 'Ensaio ambiental em câmara de alto vácuo com ciclagem térmica para qualificação espacial de hardware CubeSat.' },
  { term: 'TSAL / IMD / EBS', definition: 'Sistemas críticos de segurança na Formula Student: Tractive System Active Light, Insulation Monitoring Device e Emergency Brake System.' },
];

export interface DownloadableTemplate {
  id: string;
  code: string;
  title: string;
  filename: string;
  mime: string;
  description: string;
  software: string;
  content: string;
}

export const DOWNLOADABLE_TEMPLATES: DownloadableTemplate[] = [
  {
    id: 'tpl-financas',
    code: 'Template 3.1',
    title: 'Planilha Financeira Base Zero + Fundo P&D',
    filename: 'financas_base_zero.csv',
    mime: 'text/csv;charset=utf-8',
    description: 'Estrutura completa com fórmulas SOMASES, segregação 50/15/20/15, barra da reserva 6 meses e saldo P&D.',
    software: 'Google Sheets / LibreOffice Calc',
    content: `Categoria,Meta_Pct,Meta_Valor,Realizado,Saldo_Restante,Status
Custos Fixos Essenciais,0.50,"=B8*B2","=SOMASES(Lancamentos!D:D;Lancamentos!B:B;A2;Lancamentos!C:C;""Saida"")","=C2-D2","=SE(E2>=0;""OK"";""ESTOROU"")"
Qualidade de Vida,0.15,"=B8*B3","=SOMASES(Lancamentos!D:D;Lancamentos!B:B;A3;Lancamentos!C:C;""Saida"")","=C3-D3","=SE(E3>=0;""OK"";""ESTOROU"")"
Reserva / Longo Prazo,0.20,"=B8*B4","=SOMASES(Lancamentos!D:D;Lancamentos!B:B;A4;Lancamentos!C:C;""Aporte"")","=C4-D4","=SE(D4>=C4;""META BATIDA"";""APORTAR"")"
Fundo P&D / Prototipos,0.15,"=B8*B5","=SOMASES(Lancamentos!D:D;Lancamentos!B:B;A5;Lancamentos!C:C;""Aporte"")","=C5-D5","=SE(D5>=C5;""DISPONIVEL"";""APORTAR"")"
TOTAL,"=SOMA(B2:B5)","=SOMA(C2:C5)","=SOMA(D2:D5)","=SOMA(E2:E5)","=SE(B6=1;""BASE ZERO OK"";""AJUSTAR %"")"
,,,,,
Renda_Liquida_Mensal,6000,,,,
Reserva_Atual,12600,"=C2*6","=B9/C9","Meta 6 Meses (%)",`,
  },
  {
    id: 'tpl-edital',
    code: 'Template 3.2',
    title: 'Planilha de Edital Verticalizado de Concursos',
    filename: 'edital_verticalizado.csv',
    mime: 'text/csv;charset=utf-8',
    description: 'Cálculo automático da Matriz de Prioridade P = I × (6 - D), progresso por item e nota líquida de simulado.',
    software: 'Google Sheets / LibreOffice Calc',
    content: `Disciplina,Topico,Incidencia_1_5,Dominio_1_5,Teoria,Resumo,Anki,Questoes,Prioridade,Progresso_Item,Nota_Liquida_Simulado
Mecanica dos Fluidos,Equacao de Bernoulli e Perda de Carga,5,2,VERDADEIRO,VERDADEIRO,FALSO,FALSO,"=C2*(6-D2)","=CONT.SE(E2:H2;VERDADEIRO)/4",
Termodinamica,Ciclos de Rankine e Brayton,5,3,VERDADEIRO,FALSO,FALSO,FALSO,"=C3*(6-D3)","=CONT.SE(E3:H3;VERDADEIRO)/4",
Resistencia dos Materiais,Flexao Composta e Criterio de Von Mises,4,2,VERDADEIRO,VERDADEIRO,VERDADEIRO,FALSO,"=C4*(6-D4)","=CONT.SE(E4:H4;VERDADEIRO)/4",
Controle Classico,Lugar das Raizes e Margem de Fase,3,4,FALSO,FALSO,FALSO,FALSO,"=C5*(6-D5)","=CONT.SE(E5:H5;VERDADEIRO)/4",
RESUMO_EDITAL,,,,,,,,,"=MEDIA(J2:J5)","=(Acertos-Erros)/Total_Questoes"`,
  },
  {
    id: 'tpl-obsidian',
    code: 'Template 3.3',
    title: 'Nota Obsidian Cornell / Feynman + Estrutura do Cofre',
    filename: 'Template-Cornell-Feynman.md',
    mime: 'text/markdown;charset=utf-8',
    description: 'Frontmatter YAML com incidência, domínio e prioridade + estrutura Cornell, Feynman, derivação e flashcards.',
    software: 'Obsidian (Markdown)',
    content: `---
titulo: "{{title}}"
area: Engenharia
incidencia: 5
dominio: 2
prioridade: 20
anki_criado: false
links_relacionados: []
---
# {{title}}

## 1. Perguntas-Chave (Coluna Cornell)
- Qual problema físico/lógico este conceito resolve?
- Quais hipóteses invalidam esta equação?

## 2. Síntese Feynman (Explique em 1 parágrafo simples)
> Escreva com suas próprias palavras, sem copiar do livro.

## 3. Derivação & Exemplo Resolvido
$$ \\text{Equação principal} $$

## 4. Cartões Atômicos para o Anki
1. **Frente:** ... | **Verso:** ...`,
  },
  {
    id: 'tpl-anki',
    code: 'Template 3.4',
    title: 'Baralho Anki FSRS Completo (15 Cartões com MathJax)',
    filename: 'baralho_guia_avancado.csv',
    mime: 'text/csv;charset=utf-8',
    description: 'Arquivo CSV UTF-8 (separador ;) pronto para importação no Anki com suporte a HTML e fórmulas MathJax.',
    software: 'Anki Desktop / AnkiDroid (FSRS)',
    content: `Frente;Verso;Tags
Qual é a reserva mínima de tempo recomendada na alocação semanal para absorver imprevistos?;<b>15%</b> do tempo disponível semanal (ex.: 7,5 h sobre 51 h disponíveis), revisada todo domingo em 30 min.;cap1 planejamento
Qual é a diferença entre TMB (Mifflin-St Jeor) e GET?;A equação de Mifflin-St Jeor estima a <b>TMB</b> (Taxa Metabólica Basal). O <b>GET</b> é obtido multiplicando \\(\\text{GET} = \\text{TMB} \\times \\text{NAF}\\).;cap1 alimentacao
Qual é a equação da Frequência Cardíaca alvo pelo método de Karvonen?;\\(FC_{\\text{alvo}} = FC_{\\text{rep}} + \\%I \\cdot (FC_{\\text{máx}} - FC_{\\text{rep}})\\), com Zona 2 entre 60% e 70%.;cap1 exercicio
Qual é a retenção alvo recomendada ao configurar o algoritmo FSRS no Anki?;Entre <b>0,88 e 0,92</b> (otimizando os parâmetros mensalmente e zerando revisões antes de novos cartões).;cap2 estudo anki
Em provas estilo Cebraspe (\\(L = C - E\\)), a partir de qual probabilidade de acerto \\(p\\) vale a pena responder?;\\(p > 0{,}50\\), pois o valor esperado é \\(E[\\Delta L] = 2p - 1 > 0\\).;cap2 concursos
Qual é a fórmula do Fator de Correção (\\(FC\\)) em fichas técnicas de restaurante e qual a faixa saudável de CMV?;\\(FC = \\frac{\\text{Peso Bruto}}{\\text{Peso Líquido}}\\). Faixa saudável de CMV: <b>28% a 35%</b> do preço de venda.;cap3 empreender restaurante
Quais são as dimensões mínimas da ABNT NBR 9050 para vão livre de porta e inclinação máxima de rampa?;Vão livre de porta \\(\\ge 0{,}80\\text{ m}\\) e inclinação máxima de rampa de <b>8,33%</b> (1:12).;cap3 arquitetura normas
Qual é o limite máximo aceitável de erro de solução no Camera Tracking (Blender) e a regra do obturador \\(180^\\circ\\)?;Erro de tracking <b>< 0,5 pixel</b>; velocidade do obturador \\(t = \\frac{1}{2 \\cdot \\text{FPS}}\\) (ex.: \\(1/48\\text{ s}\\) em 24 fps).;cap4 artes vfx video
Qual é a fórmula da Corda Aerodinâmica Média (MAC) de uma asa trapezoidal e onde posicionar o CG inicial?;\\(\\text{MAC} = \\frac{2}{3} c_r \\frac{1+\\lambda+\\lambda^2}{1+\\lambda}\\). Posicionar o <b>CG a 25% da MAC</b> a partir do bordo de ataque.;cap5 aeronave
Como funciona a regra antiespinho \\(60^\\circ / 30^\\circ\\) na cauda de uma aeronave?;Traçam-se linhas a \\(60^\\circ\\) do bordo de ataque e \\(30^\\circ\\) do bordo de fuga do estabilizador horizontal; ao menos <b>1/3 da área do leme</b> deve ficar fora dessa esteira.;cap5 aeronave
Quais são as 6 categorias oficiais existentes na Formula Student / FSAE global?;<b>CV</b> (Combustão), <b>HY</b> (Híbrido), <b>EV</b> (Elétrico), <b>DV/DC/FS-AI</b> (Autônomo), <b>H2</b> (Hidrogênio: FCEV/H2CV/H2HY) e <b>C2</b> (Concept Class).;cap5 carro formula_student
Qual é o diferencial arquitetural do tanque do foguete Mojave Sphinx (Half Cat Rocketry)?;<b>Tanque único estrutural</b> em Al 6061-T6 dividido por um <b>pistão interno móvel</b>: a pressão de vapor do \\(\\text{N}_2\\text{O}\\) pressuriza e injeta ambos os propelentes.;cap5 foguete
Qual fator de segurança é obrigatório no teste hidrostático do tanque e por que nunca usar gás?;Pressurizar com <b>água a \\(1{,}5 \\times \\text{MEOP}\\)</b> atrás de barreira; jamais usar gás devido à energia elástica explosiva armazenada.;cap5 foguete seguranca
Quais são as dimensões oficiais de um CubeSat 1U na norma CDS Rev. 14.1 e os tempos de inibição pós-ejeção?;<b>\\(100{,}0 \\times 100{,}0 \\times 113{,}5\\text{ mm}\\)</b> (massa \\(\\le 2{,}00\\text{ kg}\\)); 3 inibidores + pino RBF; <b>30 min</b> para deployables e <b>45 min</b> para RF.;cap5 satelite cubesat
Qual é a equação exata do Trail de uma motocicleta em função do raio \\(R_w\\), rake \\(\\varepsilon\\) e offset \\(d\\)?;\\(\\text{Trail} = \\frac{R_w \\sin\\varepsilon - d}{\\cos\\varepsilon}\\) (faixa esportiva típica: 90 a 105 mm).;cap5 moto`,
  },
  {
    id: 'tpl-aeronave',
    code: 'Template 3.5',
    title: 'Planilha de Dimensionamento da Aeronave RC',
    filename: 'dimensionamento_aeronave.csv',
    mime: 'text/csv;charset=utf-8',
    description: 'Fórmulas prontas para área alar, envergadura, MAC, CG 25%, V_estol, corrente e seleção do ESC 40 A.',
    software: 'Google Sheets / LibreOffice Calc',
    content: `Parametro,Valor,Unidade,Formula_ou_Observacao
Massa_Total_m,1.40,kg,Estimativa inicial (classe esportiva)
Carga_Alar_WS,5.81,kg/m2,Benchmarking modelos equivalentes
Razao_Aspecto_AR,5.0,-,Asa esportiva
Afilamento_lambda,0.50,-,ct / cr
Velocidade_Cruzeiro_V,16.0,m/s,Cruzeiro nominal
Densidade_Ar_rho,1.225,kg/m3,ISA nivel do mar (ou 1.17 em altitude)
CL_max_perfil,1.35,-,NACA 2412
Tensao_Bateria_V,11.1,V,LiPo 3S nominal
Potencia_Especifica,242,W/kg,Esportivo
Area_Alar_S,"=B2/B3",m2,S = m / (W/S)
Envergadura_b,"=RAIZ(B4*B11)",m,b = raiz(AR * S)
Corda_Raiz_cr,"=(2*B11)/(B12*(1+B5))",m,cr = 2S / (b*(1+lambda))
Corda_Ponta_ct,"=B13*B5",m,ct = cr * lambda
MAC,"=(2/3)*B13*(1+B5+B5^2)/(1+B5)",m,Corda Aerodinamica Media
Posicao_CG_25MAC,"=0.25*B15*1000",mm,A partir do bordo de ataque da MAC
Pressao_Dinamica_q,"=0.5*B7*B6^2",Pa,q = 0.5 * rho * V^2
CL_Cruzeiro,"=(B2*9.81)/(B17*B11)",-,CL = W / (q*S)
V_Estol,"=RAIZ((2*B2*9.81)/(B7*B11*B8))",m/s,Velocidade de estol
Potencia_Motor_W,"=B2*B10",W,Potencia alvo
Corrente_A,"=B20/B9",A,I = P / V
ESC_Minimo_A,"=B21*1.2",A,Fator seguranca 1.2 (comprar 40A)`,
  },
  {
    id: 'tpl-mkdocs',
    code: 'Entregável 4.1',
    title: 'Configuração MkDocs Material (GitHub Pages)',
    filename: 'mkdocs.yml',
    mime: 'text/yaml;charset=utf-8',
    description: 'Configuração pronta com tema Material, modo escuro, Mermaid, MathJax e navegação em abas.',
    software: 'MkDocs Material + GitHub Pages',
    content: `site_name: Livro Guia Avançado — Organização, Criação e Engenharia
site_description: Cinco pilares interdependentes com ferramentas gratuitas e rigor de engenharia.
theme:
  name: material
  language: pt-BR
  palette:
    - scheme: default
      primary: indigo
      accent: teal
      toggle:
        icon: material/brightness-7
        name: Modo escuro
    - scheme: slate
      primary: indigo
      accent: teal
      toggle:
        icon: material/brightness-4
        name: Modo claro
  features:
    - navigation.tabs
    - navigation.sections
    - navigation.top
    - content.code.copy
    - search.suggest

nav:
  - Início & Mapa: index.md
  - 1. Planejamento: 01-planejamento.md
  - 2. Estudo: 02-estudo.md
  - 3. Empreender: 03-empreender.md
  - 4. Artes: 04-artes.md
  - 5. Engenharia Veicular: 05-engenharia.md
  - Mídia & Templates: 06-midia-templates.md
  - Apêndice (Normas): apendice-normas.md

markdown_extensions:
  - admonition
  - pymdownx.details
  - pymdownx.superfences:
      custom_fences:
        - name: mermaid
          class: mermaid
          format: !!python/name:pymdownx.superfences.fence_code_format
  - pymdownx.arithmatex:
      generic: true
  - pymdownx.tabbed:
      alternate_style: true
  - tables

extra_javascript:
  - javascripts/mathjax.js
  - https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js

plugins:
  - search`,
  },
];
