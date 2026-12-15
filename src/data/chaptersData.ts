export interface ChapterSection {
  id: string;
  number: string;
  title: string;
  lead: string;
  deepDiveParagraphs: string[];
  protocols: { step: string; detail: string }[];
  formulas?: { label: string; expression: string; explanation: string }[];
  solvedExample?: {
    title: string;
    context: string;
    steps: string[];
    conclusion: string;
  };
  criticalError?: {
    title: string;
    body: string;
  };
  table?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  freeTools: string[];
  mediaCodes: { img: string; imgDesc: string; vid: string; vidDesc: string };
  references?: { label: string; url: string }[];
}

export interface ChapterDefinition {
  id: 'cap1' | 'cap2' | 'cap3' | 'cap4';
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  scopeId: string;
  default3dPreset: 'house' | 'memory-palace' | 'headquarters' | 'character-studio';
  plateImage?: string;
  plateCaption?: string;
  pillarConnection: string;
  checklist: string[];
  sections: ChapterSection[];
}

export const GENERATED_PLATES = {
  hero: '/src/assets/images/hero_engineering_monograph_1797287306126.jpg',
  house3d: '/src/assets/images/plate_arch_house_3d_1797287309757.jpg',
  formulaAero: '/src/assets/images/plate_formula_aero_1797287308583.jpg',
  aerospaceSuite: '/src/assets/images/plate_aerospace_suite_1797287309502.jpg',
};

export const CHAPTERS_1_TO_4: ChapterDefinition[] = [
  {
    id: 'cap1',
    number: 'Capítulo 01',
    shortTitle: 'Planejamento',
    title: 'Planejamento: O Sistema Operacional Pessoal',
    subtitle: 'Tempo de 168 horas, Orçamento Base Zero, Nutrição baseada em evidência, Periodização Física e Modelagem 3D Residencial.',
    scopeId: 'cap1',
    default3dPreset: 'house',
    plateImage: GENERATED_PLATES.house3d,
    plateCaption: 'Prancha 1.5 — Corte isométrico residencial integrando escritório técnico e oficina de prototipagem em escala 1:1.',
    pillarConnection: 'Fornece lastro biológico, blocos cognitivos protegidos e caixa segregado de P&D para sustentar estudo, empresa, artes e engenharia.',
    checklist: [
      'Definir 3 OKRs trimestrais com resultados-chave mensuráveis',
      'Mapear as 168 h semanais garantindo margem obrigatória de 15% de buffer',
      'Segregar contas: Pessoal, CNPJ e subconta do Fundo de P&D',
      'Calcular TMB, GET e macros pela tabela TACO com pesagem padronizada',
      'Calibrar Zona 2 aeróbica (Karvonen) e manter training log com RPE',
      'Levantar medidas da casa/oficina em .dxf (LibreCAD) e extrudar no Blender',
    ],
    sections: [
      {
        id: 'sec-1-1',
        number: '1.1',
        title: 'Cronograma e Alocação de Capacidade (168h)',
        lead: 'Projetos complexos falham quando o calendário ignora a fisiologia humana e a variância operacional. A alocação em três camadas converte estratégia trimestral em execução diária mensurável.',
        deepDiveParagraphs: [
          'A arquitetura temporal divide-se em três horizontes sincronizados: OKRs Trimestrais (no máximo 3 objetivos simultâneos com 2 a 4 resultados-chave objetivos), Sprints Semanais de 7 dias com entregáveis auditáveis e Timeboxing Diário estruturado em blocos de 90 minutos inspirados em ciclos ultradianos de atenção profunda.',
          'Antes de distribuir qualquer projeto, contabilize rigorosamente as obrigações fisiológicas e contratuais fixas (sono, alimentação, deslocamento e expediente/aulas). Sobre o saldo livre restante, bloqueie fisicamente na agenda 15% como margem amortecedora (buffer) para imprevistos de fabricação, revisões técnicas e atrasos externos.',
          'Aos domingos, reserve 30 minutos inegociáveis para a Revisão Semanal: calcule a taxa de aderência A = H_exec / H_plan, diagnostique desvios recorrentes, transfira apenas pendências críticas e corte tarefas de baixo impacto.',
        ],
        protocols: [
          { step: 'Camada 1 — Horizonte Trimestral (OKRs)', detail: 'Estabeleça metas binárias ou quantitativas (ex.: validar protótipo RC abaixo de 1,45 kg em voo inaugural).' },
          { step: 'Camada 2 — Sprints Semanais (7 dias)', detail: 'Fatie cada resultado-chave em entregas verificáveis até sexta-feira, deixando sábado/domingo para revisão e recuperação.' },
          { step: 'Camada 3 — Timeboxing Ultradiano (90 min)', detail: 'Conduza trabalho cognitivo profundo (CAD, cálculos, estudo ativo) em blocos fechados de 90 min sem notificações, seguidos de pausa física de 15–20 min.' },
          { step: 'Auditoria Dominical (30 min)', detail: 'Compute a taxa de aderência semanal A = H_exec / H_plan e ajuste a capacidade real do ciclo seguinte.' },
        ],
        formulas: [
          {
            label: 'Capacidade Semanal e Blocos Líquidos',
            expression: 'H_disp = 168 - H_fix  |  H_buffer = 0,15 · H_disp  |  N_blocos = ⌊(H_disp - H_buffer) / 1,5⌋',
            explanation: 'Garante proteção contra efeito dominó quando imprevistos ocorrem no meio da semana.',
          },
        ],
        solvedExample: {
          title: 'Alocação Semanal Realista com Margem de 15%',
          context: 'Estudante-empreendedor com sono (8 h/dia = 56 h), rotina/refeições/deslocamento (3 h/dia = 21 h) e aulas/trabalho fixo (40 h/semana).',
          steps: [
            'Obrigações fixas: H_fix = 56 + 21 + 40 = 117 h/semana.',
            'Horas disponíveis brutas: H_disp = 168 - 117 = 51 h/semana.',
            'Reserva obrigatória (15%): H_buffer = 0,15 × 51 = 7,65 h (≈ 7,5 h protegidas).',
            'Saldo alocável: 51 - 7,5 = 43,5 h → 29 blocos de 90 min (8 Estudo, 5 Saúde, 6 Empresa, 4 Artes, 6 Engenharia).',
          ],
          conclusion: 'Com 28 a 29 blocos líquidos e 7,5 h de amortecimento, o cronograma absorve atrasos reais sem sacrificar sono ou treino.',
        },
        criticalError: {
          title: 'Erro Crítico — Planejamento sem Buffer e Troca de Contexto',
          body: 'Preencher 100% das horas acordadas garante colapso em cascata já na terça-feira. Além disso, quebrar sessões de CAD, programação ou estudo em frações inferiores a 60 minutos cria resíduo de atenção e reduz drasticamente a profundidade técnica.',
        },
        freeTools: ['Google Agenda (codificação por cor)', 'Obsidian + Plugin Tasks', 'GanttProject / Planilhas Google'],
        mediaCodes: {
          img: 'IMG-1.1',
          imgDesc: 'Captura 1920×1080 da agenda semanal por cor com setas nos blocos de 90 min e faixa hachurada de 15% de buffer.',
          vid: 'VID-1.1 (4 min)',
          vidDesc: 'Screencast 1080p/60fps montando a semana do zero em timelapse 2x + revisão dominical absorvendo atraso real.',
        },
      },
      {
        id: 'sec-1-2',
        number: '1.2',
        title: 'Dinheiro, Segregação Patrimonial e Orçamento Base Zero',
        lead: 'Engenharia sem governança financeira interrompe testes antes da validação. O orçamento base zero vincula cada real de receita líquida a uma função explícita antes do mês começar.',
        deepDiveParagraphs: [
          'A primeira regra de solvência é a segregação física de contas: conta pessoal (CPF), conta empresarial (CNPJ) e subconta do Fundo de P&D / Prototipagem jamais operam no mesmo saldo. Isso impede que a compra impulsiva de componentes eletrônicos ou usinagem comprometa o aluguel ou o capital de giro.',
          'No método Base Zero, a soma de Custos Fixos Essenciais, Qualidade de Vida, Reserva/Longo Prazo e Fundo P&D equivale exatamente a 100% da renda líquida, deixando saldo não alocado igual a R$ 0,00. Toda Lista de Materiais (BOM) do Capítulo 5 precisa caber no saldo já acumulado no Fundo de P&D.',
        ],
        protocols: [
          { step: 'Segregação em 3 Contas', detail: 'Separe conta corrente pessoal, conta PJ com pró-labore fixo e subconta exclusiva de P&D/ferramentas.' },
          { step: 'Alocação Base Zero (50/15/20/15)', detail: 'Destine 50% a custos essenciais, 15% a qualidade de vida, 20% a reserva/longo prazo e 15% ao Fundo P&D.' },
          { step: 'Construção da Reserva (6 a 12 meses)', detail: 'Mantenha liquidez diária segura até cobrir 6 meses de custo essencial (ideal 12 meses) antes de diversificar.' },
          { step: 'Aprovação de BOM por Saldo', detail: 'Libere compras de protótipos somente após fechamento de BOM dentro do teto acumulado do Fundo P&D.' },
        ],
        formulas: [
          {
            label: 'Equação Base Zero e Valor Futuro de Aportes',
            expression: 'R_liq = C_fixos + C_variáveis + A_reserva + F_P&D   |   FV = PMT · [((1 + i)^n - 1) / i]',
            explanation: 'Permite projetar exatamente em qual mês a reserva de emergência e o caixa de P&D atingem a meta.',
          },
        ],
        table: {
          caption: 'Modelo de Orçamento Base Zero — Referência: Renda Líquida de R$ 6.000,00/mês',
          headers: ['Categoria', 'Meta (%)', 'Valor (R$)', 'Regra Operacional'],
          rows: [
            ['Custos Fixos Essenciais', '50%', '3.000,00', 'Moradia, alimentação base, saúde, internet e energia'],
            ['Qualidade de Vida / Livres', '15%', '900,00', 'Lazer, transporte eventual, livros e vestuário'],
            ['Reserva / Longo Prazo', '20%', '1.200,00', 'Liquidez diária até 6–12 meses de custo; depois longo prazo'],
            ['Fundo de P&D e Ferramentas', '15%', '900,00', 'Componentes eletrônicos, usinagem CNC, sensores e hardware'],
            ['Total Alocado', '100%', '6.000,00', 'Saldo não alocado = R$ 0,00'],
          ],
        },
        solvedExample: {
          title: 'Horizonte de Acumulação da Reserva de 6 Meses',
          context: 'Custo fixo essencial de R$ 3.000,00/mês (meta mínima de 6 meses = R$ 18.000,00), aporte mensal PMT = R$ 1.200,00 a taxa líquida conservadora i = 0,75%/mês.',
          steps: [
            'Meta mínima de 6 meses: M_6 = 6 × 3.000 = R$ 18.000,00 (ideal 12 meses: R$ 36.000,00).',
            'Em n = 14 meses: FV = 1.200 × ((1,0075^14 - 1) / 0,0075) ≈ R$ 17.647,50.',
            'No 15º mês o saldo supera R$ 18.979,86, consolidando o colchão de segurança.',
          ],
          conclusion: 'A partir do 15º mês, parte do aporte pode ser direcionada a ativos de longo prazo sem fragilizar a liquidez.',
        },
        criticalError: {
          title: 'Erro Crítico — Confusão Patrimonial e Compra por Impulso em Prototipagem',
          body: 'Usar a reserva de emergência ou o caixa da empresa para comprar peças de protótipo quebra simultaneamente as finanças pessoais e o negócio. Todo projeto do Capítulo 5 exige BOM aprovada dentro do saldo real do Fundo de P&D.',
        },
        freeTools: ['Caderno de Educação Financeira (Banco Central)', 'LibreOffice Calc / Google Sheets', 'Template 3.1 (SOMASES)'],
        mediaCodes: {
          img: 'IMG-1.2',
          imgDesc: 'Dashboard financeiro com gráfico de rosca 50/15/20/15, barra da reserva 6 meses e projeção do Fundo P&D.',
          vid: 'VID-1.2 (4 min)',
          vidDesc: 'Screencast preenchendo lançamentos, conferindo fórmulas SOMASES e validando saldo disponível para prototipagem.',
        },
      },
      {
        id: 'sec-1-3',
        number: '1.3',
        title: 'Alimentação Baseada em Evidência e Meal Prep',
        lead: 'Estabilidade glicêmica e aporte adequado de proteína sustentam o desempenho cognitivo e a recuperação muscular ao longo de jornadas técnicas longas.',
        deepDiveParagraphs: [
          'O dimensionamento nutricional parte da Taxa Metabólica Basal (TMB) via equação de Mifflin-St Jeor multiplicada pelo Nível de Atividade Física (NAF) para obter o Gasto Energético Total (GET). A distribuição de macronutrientes utiliza os fatores de Atwater: 4 kcal/g para proteínas e carboidratos e 9 kcal/g para lipídios.',
          'Para eliminar fadiga de decisão durante a semana, opere um cardápio modular (2 cafés da manhã fixos, 3 bases de almoço/jantar) preparado em lote duas vezes por semana (domingo e quarta) com balança digital, cocção paralela e etiquetas contendo data e gramatura.',
        ],
        protocols: [
          { step: 'Estimar TMB e GET', detail: 'Calcule a TMB (Mifflin-St Jeor) e multiplique pelo NAF realista (1,2 sedentário; 1,375 leve; 1,55 moderado; 1,725 alto).' },
          { step: 'Fixar Proteínas e Gorduras', detail: 'Ancore proteína entre 1,6–2,2 g/kg e lipídios essenciais em 0,8–1,0 g/kg; complete o saldo energético com carboidratos complexos.' },
          { step: 'Padronizar Pesagem (Tabela TACO)', detail: 'Defina explicitamente se cada alimento será pesado cru ou cozido (100 g de arroz cru rendem ~260 g cozidos).' },
          { step: 'Lote Semanal (Meal Prep 2x/sem)', detail: 'Execute forno + grelha + panela em paralelo no domingo e na quarta, rotulando potes herméticos.' },
        ],
        formulas: [
          {
            label: 'Equações de Mifflin-St Jeor e GET',
            expression: 'TMB_H = 10m + 6,25h - 5a + 5  |  TMB_M = 10m + 6,25h - 5a - 161  |  GET = TMB × NAF',
            explanation: 'Onde m está em kg, h em cm e a em anos.',
          },
        ],
        solvedExample: {
          title: 'Plano Nutricional Diário Completo',
          context: 'Homem, m = 75 kg, h = 178 cm, a = 25 anos, treino de força 4x/semana (NAF = 1,55).',
          steps: [
            'TMB = 10(75) + 6,25(178) - 5(25) + 5 = 1742,5 kcal/dia.',
            'GET = 1742,5 × 1,55 ≈ 2700 kcal/dia.',
            'Proteína (2,0 g/kg): 150 g × 4 = 600 kcal (22,2%).',
            'Gorduras (0,9 g/kg): 68 g × 9 = 612 kcal (22,7%).',
            'Carboidratos restantes: (2700 - 600 - 612) / 4 = 372 g (1488 kcal, 55,1%).',
          ],
          conclusion: 'Meta diária modular: 2700 kcal divididas em 150 g P / 372 g C / 68 g G.',
        },
        criticalError: {
          title: 'Erro Crítico — Confundir TMB com GET e Misturar Pesos Cru/Cozido',
          body: 'Consumir calorias abaixo da TMB deteriora foco, memória de trabalho e recuperação muscular. Sempre confirme na Tabela TACO (UNICAMP) se o valor nutricional corresponde ao alimento cru ou preparado.',
        },
        freeTools: ['Guia Alimentar para a População Brasileira (MS)', 'Tabela TACO (UNICAMP)', 'Balança Digital + Potes Herméticos'],
        mediaCodes: {
          img: 'IMG-1.3',
          imgDesc: 'Fotografia flat lay com 10 potes etiquetados, balança digital e quadro lateral de calorias/macros.',
          vid: 'VID-1.3 (5 min)',
          vidDesc: 'Gravação top-down com cronômetro: pesagem TACO, cocção paralela e porcionamento completo.',
        },
      },
      {
        id: 'sec-1-4',
        number: '1.4',
        title: 'Exercício Físico, Zona 2 e Recuperação',
        lead: 'Capacidade cardiorrespiratória e força estrutural elevam a resistência mental e a qualidade do sono que consolida a memória estudada no Capítulo 2.',
        deepDiveParagraphs: [
          'Estruture a semana combinando 3 a 5 sessões de treinamento resistido (10 a 20 séries semanais por grande grupo muscular, registrando carga, repetições e esforço percebido RPE 1–10) com 120 a 150 minutos de exercício aeróbico contínuo em Zona 2 e 1 sessão semanal de alta intensidade.',
          'Utilize a fórmula de Tanaka (FC_máx = 208 - 0,7·a) combinada ao método de Karvonen (que considera a frequência cardíaca de repouso) para calibrar a faixa exata da Zona 2 (60% a 70% da reserva cardíaca), somando 10 minutos diários de mobilidade articular e 7 a 9 horas de sono.',
        ],
        protocols: [
          { step: 'Sobrecarga Progressiva Registrada', detail: 'Anote todas as séries, cargas e RPE em Training Log (Obsidian/planilha) para garantir progressão real.' },
          { step: 'Base Aeróbica em Zona 2', detail: 'Acumule 120–150 min/semana entre 60% e 70% da reserva cardíaca (Karvonen) para otimizar biogênese mitocondrial.' },
          { step: 'Higiene de Mobilidade e Sono', detail: 'Dedique 10 min/dia a ombros, quadril e coluna torácica e proteja 7–9 horas de sono regular.' },
        ],
        formulas: [
          {
            label: 'Equação de Tanaka e Método de Karvonen',
            expression: 'FC_máx = 208 - 0,7 · a   |   FC_alvo = FC_rep + %I · (FC_máx - FC_rep)',
            explanation: 'Individualiza a zona aeróbica considerando seu condicionamento basal (FC_rep).',
          },
        ],
        solvedExample: {
          title: 'Calibração da Zona 2 Aeróbica',
          context: 'Indivíduo de 25 anos com frequência cardíaca de repouso FC_rep = 58 bpm.',
          steps: [
            'FC_máx = 208 - 0,7(25) = 190,5 ≈ 191 bpm.',
            'Frequência de reserva: FC_res = 191 - 58 = 133 bpm.',
            'Limite inferior (60%): 58 + 0,60(133) = 138 bpm.',
            'Limite superior (70%): 58 + 0,70(133) = 151 bpm.',
          ],
          conclusion: 'A zona aeróbica eficiente para 120–150 min/semana situa-se entre 138 e 151 bpm.',
        },
        criticalError: {
          title: 'Erro Crítico — Treinar sem Registro e Sacrificar o Sono',
          body: 'Treinar no improviso gera platô rápido. Dormir menos de 6 horas eleva risco de lesão osteoarticular e sabota diretamente a consolidação sináptica dos conteúdos revisados no Anki.',
        },
        freeTools: ['Diretrizes da OMS para Atividade Física', 'ExRx.net (biblioteca biomecânica)', 'Training-Log.md no Obsidian'],
        mediaCodes: {
          img: 'IMG-1.4',
          imgDesc: 'Infográfico técnico comparando execução correta vs. erros em agachamento, supino/flexão e terra com vetores de coluna.',
          vid: 'VID-1.4 (4 min)',
          vidDesc: 'Filmagem frontal e lateral a 60fps de série completa com overlay de cadência (3-1-1-0) e bracing respiratório.',
        },
      },
      {
        id: 'sec-1-5',
        number: '1.5',
        title: 'Pessoal: Modelo da Casa 3D (LibreCAD → Blender Cycles)',
        lead: 'Projetar o próprio ambiente de estudo e oficina em escala real 1:1 antes de comprar móveis ou ferramentas elimina erros ergonômicos e desperdício financeiro.',
        deepDiveParagraphs: [
          'O fluxo profissional gratuito inicia-se no levantamento físico rigoroso com trena a laser (cômodos, pé-direito, espessuras de alvenaria, esquadrias e pontos elétricos/hidráulicos) convertido em planta 2D em milímetros no LibreCAD ou QCAD com camadas segregadas (PAREDES, PORTAS, COTAS, ELETRICA).',
          'Ao importar o arquivo .dxf no Blender com fator de escala 0,001 (mm → m), utilize os add-ons gratuitos Archimesh ou Bonsai (BlenderBIM) para extrudar alvenarias, posicionar bancadas de engenharia e validar ergonomia de circulação. Finalize com materiais PBR (Poly Haven / AmbientCG) e iluminação física Nishita Sky configurada para a latitude real do imóvel.',
        ],
        protocols: [
          { step: '1. Levantamento Dimensional', detail: 'Meça perímetros, pé-direito, vãos de janelas e tomadas com trena a laser e registre em croqui cotado.' },
          { step: '2. Planta 2D em CAD Gratuito', detail: 'Desenhe em escala 1:1 (mm) no LibreCAD/QCAD em camadas nomeadas e exporte em .dxf.' },
          { step: '3. Modelagem 3D e Ergonomia', detail: 'Importe no Blender (escala 0,001), aplique Ctrl+A > Scale, extrude paredes e valide o layout da oficina/escritório.' },
          { step: '4. Texturas PBR e Sol Real', detail: 'Aplique texturas Poly Haven/AmbientCG, configure Nishita Sky na latitude/azimute real e renderize em Cycles.' },
        ],
        criticalError: {
          title: 'Erro Crítico — Unidades Descasadas na Importação DXF e Escala Não Aplicada',
          body: 'Importar um .dxf em milímetros para cena Blender em metros sem multiplicar por 0,001 cria uma casa de 10 quilômetros. Confira dimensões no painel N e aplique transformações (Ctrl+A > Scale) antes de abrir UVs ou texturizar.',
        },
        freeTools: ['LibreCAD / QCAD', 'Blender + Archimesh / Bonsai (BlenderBIM)', 'Poly Haven / AmbientCG (PBR)'],
        mediaCodes: {
          img: 'IMG-1.5.1',
          imgDesc: 'Painel tríptico 3000×1200 px: planta 2D cotada em mm, corte isométrico clay render e render final Cycles.',
          vid: 'VID-1.5.1 (5 min)',
          vidDesc: 'Walkthrough primeira pessoa a 30fps com transição wireframe → clay → render Cycles validando luz natural.',
        },
        references: [
          { label: 'Blender Archviz Workflow (3D Shaker)', url: 'http://www.youtube.com/watch?v=AyALHo689ug' },
          { label: 'How to Model a Simple House in Blender', url: 'http://www.youtube.com/watch?v=DuThFfGuFI4' },
        ],
      },
    ],
  },
  {
    id: 'cap2',
    number: 'Capítulo 02',
    shortTitle: 'Estudo FSRS',
    title: 'Estudo de Alta Retenção e Desempenho em Provas',
    subtitle: 'Obsidian + Anki FSRS, Matriz de Prioridade, Estratégia em Duas Passadas, Caderno de Erros, Concursos e Regra 1-para-1.',
    scopeId: 'cap2',
    default3dPreset: 'memory-palace',
    pillarConnection: 'Converte teoria bruta de cálculo, física, normas e negócios em repertório acessível sob pressão em provas, concursos e auditorias de engenharia.',
    checklist: [
      'Verticalizar edital/ementa em árvore hierárquica com Matriz de Prioridade P = I × (6 - D)',
      'Configurar cofre Obsidian com Template Cornell/Feynman',
      'Ativar algoritmo FSRS no Anki com retenção alvo entre 0,88 e 0,92',
      'Criar cartões atômicos (Cloze, Image Occlusion, MathJax) respondíveis em <10 s',
      'Implementar Caderno de Erros com 4 causas raiz conectadas ao Anki',
      'Vincular cada curso técnico a 1 entregável público (Regra 1-para-1)',
    ],
    sections: [
      {
        id: 'sec-2-1',
        number: '2.1',
        title: 'Plataforma para Memorização: Obsidian + Anki (FSRS)',
        lead: 'Memorizar sem compreender gera conhecimento frágil; compreender sem revisar gera esquecimento rápido. O binômio Obsidian + Anki FSRS resolve ambos os gargalos.',
        deepDiveParagraphs: [
          'Estruture cada ementa ou edital em árvore hierárquica (Área :: Matéria :: Tópico :: Subtópico). Classifique cada item por Incidência histórica (I de 1 a 5) e Domínio atual (D de 1 a 5), calculando o Índice de Prioridade P = I × (6 - D). Tópicos com P ≥ 15 recebem ataque imediato; itens com P ≤ 6 permanecem em manutenção leve.',
          'Após estudar o conceito, sintetize-o em no máximo 1 página no Obsidian pelo método Cornell/Feynman (escrevendo com suas próprias palavras, derivando hipóteses de falha e ligando conceitos com links bidirecionais). Em seguida, quebre os fatos-chave em cartões atômicos no Anki utilizando Cloze Deletion, Image Occlusion e MathJax.',
          'Ative o agendador moderno FSRS (Free Spaced Repetition Scheduler) nas opções do baralho com retenção desejada entre 0,88 e 0,92 e execute a otimização mensal dos parâmetros baseada no seu histórico real de acertos.',
        ],
        protocols: [
          { step: '1. Priorização Matemática', detail: 'Calcule P = I × (6 - D) para cada subtópico da ementa e ataque primeiro a faixa crítica P ≥ 15.' },
          { step: '2. Síntese Cornell/Feynman (Obsidian)', detail: 'Limite o resumo a 1 página, listando perguntas-chave, explicação simples e condições de contorno.' },
          { step: '3. Atomicidade no Anki', detail: 'Cada flashcard testa apenas 1 fato, fórmula ou passo lógico. Se leva mais de 10 s para responder, divida-o.' },
          { step: '4. Rotina Diária de Revisão', detail: 'Zere 100% das revisões vencidas antes de liberar 15 a 25 cartões novos no dia.' },
        ],
        formulas: [
          {
            label: 'Índice de Prioridade e Curva de Recuperabilidade FSRS',
            expression: 'P = I × (6 - D)   |   R(t, S) = (1 + (19/81) · (t / S))^(-0,5)',
            explanation: 'Em t = S dias após a revisão, a probabilidade de lembrança cai exatamente para R = 90%; o FSRS recalibra S a cada resposta.',
          },
        ],
        criticalError: {
          title: 'Erro Crítico — Cartões Enciclopédicos e Acúmulo de Revisões',
          body: 'Transformar parágrafos inteiros em um único cartão destrói o hábito de revisão e explode o tempo diário. A regra de ouro é atomicidade estrita: 1 conceito verificável por cartão.',
        },
        freeTools: ['Obsidian (Markdown local)', 'Anki Desktop/AnkiDroid com FSRS', 'Image Occlusion Enhanced + MathJax'],
        mediaCodes: {
          img: 'IMG-2.1',
          imgDesc: 'Tela 50/50: nota Obsidian Cornell/Feynman com diagrama SVG à esquerda e 3 cartões atômicos Anki à direita.',
          vid: 'VID-2.1 (4 min)',
          vidDesc: 'Screencast: leitura de teorema → síntese Obsidian → 2 cartões Anki → ativação do FSRS → sessão real de 1 min.',
        },
        references: [
          { label: 'How To Use Anki Like A Pro (TheMDJourney)', url: 'http://www.youtube.com/watch?v=WmPx333n5UQ' },
          { label: 'Anki Masterclass (Ali Abdaal)', url: 'http://www.youtube.com/watch?v=8zaKVFC9Eu4' },
          { label: 'Anki for Beginners (Sab Yang)', url: 'http://www.youtube.com/watch?v=z1zc1EQCUGI' },
        ],
      },
      {
        id: 'sec-2-2',
        number: '2.2',
        title: 'Provas em Duas Passadas e Caderno de Erros',
        lead: 'Resolver provas antigas cronometradas em condição fechada transforma conhecimento passivo em velocidade de decisão sob relógio.',
        deepDiveParagraphs: [
          'Em uma avaliação de 90 questões com 5 horas totais (300 min), reserve 30 minutos para marcação do cartão-resposta e conferência final; sobram 270 minutos (3,0 min/questão). Na Estratégia em Duas Passadas, imponha teto rígido de 2 minutos por questão na primeira leitura para colher todas as diretas e fáceis, acumulando superávit de tempo para atacar as difíceis na segunda passada.',
          'Cada erro cometido em simulados deve ser auditado no Caderno de Erros segundo quatro causas raiz: (a) lacuna conceitual, (b) erro algébrico ou desatenção, (c) interpretação do enunciado e (d) má gestão do tempo. Toda lacuna conceitual gera um novo flashcard no Anki no mesmo dia.',
        ],
        protocols: [
          { step: 'Simulação em Condição Real', detail: 'Cronometre provas completas sem consulta, reservando 10% do tempo para folha de respostas.' },
          { step: 'Passada 1 (Teto de 2 min)', detail: 'Resolva todas as questões diretas; sinalize as demoradas para retorno sem perder o ritmo.' },
          { step: 'Passada 2 (Ataque Estratégico)', detail: 'Empregue o saldo de tempo economizado nas questões complexas de maior retorno.' },
          { step: 'Diagnóstico no Caderno de Erros', detail: 'Classifique a causa raiz, redija a regra corretiva em 1 linha e vincule o ID do flashcard.' },
        ],
        mediaCodes: {
          img: 'IMG-2.2',
          imgDesc: 'Tabela do Caderno de Erros preenchida com tags por causa raiz, regra corretiva e ID clicável do Anki.',
          vid: 'VID-2.2 (3 min)',
          vidDesc: 'Resolução comentada em tablet destacando erro proposital de leitura, diagnóstico no gabarito e conversão em cartão.',
        },
        freeTools: ['Caderno de Erros (Obsidian/Sheets)', 'Cronômetro Pomodoro/Prova', 'Provas anteriores oficiais'],
      },
      {
        id: 'sec-2-3',
        number: '2.3',
        title: 'Concursos, Verticalização de Editais e Teoria da Decisão',
        lead: 'Aprovação em bancas competitivas exige domínio estatístico da pontuação líquida e rastreamento granular de cada linha do edital.',
        deepDiveParagraphs: [
          'Verticalize o conteúdo programático do PDF oficial em uma planilha com caixas de seleção (Teoria, Resumo, Anki, Questões) e fórmula automática de cobertura percentual. Acompanhe a evolução da nota líquida nos últimos 5 simulados frente à nota de corte histórica do cargo.',
          'Em bancas com penalidade (estilo Cebraspe Certo/Errado onde L = C - E), a decisão de marcar ou deixar em branco segue estritamente o valor esperado matemático: responder só possui expectativa positiva quando sua probabilidade calibrada de acerto supera 50%.',
        ],
        protocols: [
          { step: 'Verticalização do Edital', detail: 'Quebre cada disciplina em linhas atômicas no Template 3.2 com 4 marcos de verificação.' },
          { step: 'Calibração de Chute', detail: 'Aplique E[ΔL] = 2p - 1 em bancas com penalidade; nunca chute no escuro abaixo de p = 50%.' },
          { step: 'Curva de Simulados', detail: 'Plote a evolução dos últimos 5 simulados comparada à nota de corte do último certame.' },
        ],
        formulas: [
          {
            label: 'Valor Esperado em Bancas com Penalidade (Cebraspe)',
            expression: 'E[ΔL] = (+1)·p + (-1)·(1 - p) = 2p - 1 > 0  ⇔  p > 0,50',
            explanation: 'Em múltipla escolha de 5 alternativas sem penalidade, o chute aleatório tem valor esperado positivo (+0,20).',
          },
        ],
        table: {
          caption: 'Painel de Controle de Concursos Inscritos (Referência)',
          headers: ['Órgão', 'Cargo', 'Banca', 'Prova', 'Status', 'Edital (%)', 'Simulado'],
          rows: [
            ['Petrobras', 'Eng. Mecânico', 'Cebraspe', '18/10', 'Inscrito', '68%', '76%'],
            ['Embraer / ITA', 'Eng. Sistemas', 'Própria', '22/11', 'Planejado', '42%', '69%'],
          ],
        },
        solvedExample: {
          title: 'Decisão Matemática em Prova Certo/Errado',
          context: 'Você elimina ambiguidades em um item Cebraspe e estima confiança real p = 0,70 (70%).',
          steps: [
            'Substitua p = 0,70 na equação: E[ΔL] = 2(0,70) - 1 = +0,40 ponto líquido esperado.',
            'Se sua dúvida fosse total (p = 0,50), E[ΔL] = 0,00 (apenas aumenta variância sem ganho médio).',
            'Em 10 questões com p = 0,70, o ganho líquido esperado é +4,0 pontos sobre deixar em branco.',
          ],
          conclusion: 'Treine a calibração da sua confiança nos simulados para saber exatamente quando p supera 0,50.',
        },
        freeTools: ['Template 3.2 (Edital Verticalizado)', 'Planilhas Google / Calc', 'Editais e Provas Oficiais'],
        mediaCodes: {
          img: 'IMG-2.3',
          imgDesc: 'Painel de concursos com progresso verticalizado e gráfico de evolução dos últimos 5 simulados.',
          vid: 'VID-2.3 (3 min)',
          vidDesc: 'Screencast convertendo um PDF oficial de edital em planilha verticalizada funcional em 10 passos.',
        },
      },
      {
        id: 'sec-2-4',
        number: '2.4 & 2.5',
        title: 'Universidade (OpenStax/MIT OCW) e Cursos (Regra 1-para-1)',
        lead: 'Transforme disciplinas acadêmicas e cursos online em ativos de portfólio concretos conectados aos capítulos de Artes e Engenharia.',
        deepDiveParagraphs: [
          'Na Universidade, cadastre no dia 1 do semestre todas as datas e pesos de provas/laboratórios no calendário, execute pré-leitura de 15 minutos antes de cada aula (apoiado em livros abertos do OpenStax e aulas do MIT OCW) e direcione trabalhos finais ou Iniciação Científica aos sistemas reais dos Capítulos 4 e 5.',
          'Em Cursos Técnicos, elimine o "tutorial hell" com a Regra 1-para-1 (Consumo → Entrega): nenhum curso pode ser iniciado sem a definição de um entregável público verificável (repositório GitHub, cena no ArtStation, simulação CFD ou protótipo físico).',
        ],
        protocols: [
          { step: 'Mapa de Pesos no Dia 1', detail: 'Lance provas, entregas e pesos no Kanban semestral com calculadora de média ponderada.' },
          { step: 'Pré-leitura de 15 Minutos', detail: 'Escaneie títulos, gráficos e equações no OpenStax/MIT OCW antes da aula expositiva.' },
          { step: 'Regra 1-para-1 em Cursos', detail: 'Pause aulas práticas a cada 5 minutos para reproduzir sem olhar e publique o artefato final.' },
        ],
        freeTools: ['OpenStax (livros técnicos abertos)', 'MIT OpenCourseWare', 'Obsidian Kanban / GitHub'],
        mediaCodes: {
          img: 'IMG-2.4 / IMG-2.5',
          imgDesc: 'Quadro Kanban semestral com pesos na média e Matriz de Cursos com links dos entregáveis públicos.',
          vid: 'VID-2.4 / VID-2.5 (3 min / 2 min)',
          vidDesc: 'Tour de pastas da graduação + tela dividida executando a pausa ativa de 5 min em cursos técnicos.',
        },
      },
    ],
  },
  {
    id: 'cap3',
    number: 'Capítulo 03',
    shortTitle: 'Empreender',
    title: 'Empreender: Estruturação, Operação e Vendas',
    subtitle: 'Centros de Custo Independentes, Sede 3D (NBR 9050), Estúdio Criativo, Hospedagem (Lei 8.245/91), Restaurante (CMV/ANVISA), CRM e Conteúdo.',
    scopeId: 'cap3',
    default3dPreset: 'headquarters',
    pillarConnection: 'Transforma competências técnicas, espaços físicos e produção visual em receita recorrente e caixa de P&D para financiar protótipos avançados.',
    checklist: [
      'Estruturar Business Model Canvas e DRE separada por centro de custo',
      'Modelar sede física em 3D validando NBR 9050 (portas ≥ 0,80 m, rampas ≤ 8,33%)',
      'Produtizar pacotes do Estúdio Criativo com 50% de sinal e backup 3-2-1',
      'Calcular Diária Mínima de Equilíbrio e conferir convenção/Lei 8.245/91 na hospedagem',
      'Fechar Ficha Técnica com Fator de Correção e CMV (28–35%) sob ANVISA RDC 216',
      'Operar CRM gratuito com metas de leads e Pirâmide de Conteúdo (-14 LUFS)',
    ],
    sections: [
      {
        id: 'sec-3-1-1',
        number: '3.1.1',
        title: 'Centros de Custo e Modelo 3D da Sede (ABNT NBR 9050)',
        lead: 'Cada vertical de negócio deve responder por sua própria DRE; e toda obra física precisa ser validada em gêmeo digital 3D antes do primeiro tijolo.',
        deepDiveParagraphs: [
          'Estruture a empresa com o Business Model Canvas e manuais gratuitos do SEBRAE (enquadramento MEI/ME/LTDA, emissão fiscal e alvarás). Segregue estritamente o resultado financeiro de cada vertical para impedir que uma operação deficitária mascare ou drene uma unidade saudável.',
          'Antes de assinar contrato de reforma ou locação comercial, modele a sede em escala 1:1 no Blender/FreeCAD verificando três critérios obrigatórios: separação limpa de fluxos (cliente, operação/produção e estoque), conformidade integral com acessibilidade ABNT NBR 9050 e extração do levantamento quantitativo de acabamentos e infraestrutura elétrica.',
        ],
        protocols: [
          { step: 'Segregação de Fluxos', detail: 'Evite cruzamento entre circulação de clientes (azul), produção/estúdio/cozinha (amarelo) e estoque/lixo (cinza).' },
          { step: 'Auditoria ABNT NBR 9050', detail: 'Valide vão livre de portas ≥ 0,80 m, corredores ≥ 0,90 m (curtos) / 1,20 m (uso comum) e rampas ≤ 8,33% (1:12).' },
          { step: 'Levantamento Quantitativo', detail: 'Extraia áreas de piso, contagem de luminárias e pontos de força diretamente do modelo 3D antes de orçar obra.' },
        ],
        freeTools: ['SEBRAE (Guias e BMC)', 'Blender / FreeCAD (Sede 3D)', 'Norma ABNT NBR 9050'],
        mediaCodes: {
          img: 'IMG-3.1.1',
          imgDesc: 'Planta humanizada 3D axonométrica com fluxos por cor e cotas NBR 9050 destacadas.',
          vid: 'VID-3.1.1 (3 min)',
          vidDesc: 'Órbita 360° da fachada seguida de corte arquitetônico revelando ergonomia e tabela quantitativa.',
        },
      },
      {
        id: 'sec-3-1-2',
        number: '3.1.2',
        title: 'Estúdio Criativo: Artes, Modelagem 3D e Animação',
        lead: 'Serviços criativos escalam com previsibilidade quando vendidos como pacotes produtizados com marcos formais de aprovação e versionamento industrial.',
        deepDiveParagraphs: [
          'Substitua orçamentos abertos por pacotes fechados com escopo, prazo e rodadas de revisão definidos (ex.: Pack 3D E-commerce, Personagem Game-Ready, Vídeo Animado 60s). Isso protege a margem contra alterações infinitas.',
          'Implemente uma esteira contratual rígida (Briefing → Contrato + 50% de sinal → Aprovação 1 Blockout/Storyboard → Aprovação 2 Lookdev/Animação → Entrega Final + 50% restantes), nomenclatura padronizada (Cliente_Proj_v001.blend) e política de backup 3-2-1 (3 cópias, 2 mídias distintas, 1 cópia externa/nuvem).',
        ],
        protocols: [
          { step: 'Produtização de Oferta', detail: 'Empacote entregáveis, resoluções, formatos (.glb/.mp4/.png) e limite de 2 rodadas de revisão.' },
          { step: 'Marcos de Aprovação (Gates)', detail: 'Não avance para texturização ou render final antes do aceite escrito do Blockout/Storyboard.' },
          { step: 'Versionamento e Backup 3-2-1', detail: 'Salve incrementos (v001, v002) e mantenha 3 cópias em 2 mídias sendo 1 fora do escritório.' },
        ],
        freeTools: ['Blender / Krita / DaVinci Resolve', 'Contrato de Prestação + Briefing', 'Git LFS / Nuvem (Backup 3-2-1)'],
        mediaCodes: {
          img: 'IMG-3.1.2',
          imgDesc: 'Esteira visual horizontal dos 5 marcos de aprovação com evolução real de um ativo 3D.',
          vid: 'VID-3.1.2 (2 min)',
          vidDesc: 'Showreel ritmado de 60–90 s seguido de tela comercial clara dos pacotes.',
        },
      },
      {
        id: 'sec-3-1-3',
        number: '3.1.3',
        title: 'Aluguel de Quartos — Hospedagem e Coliving',
        lead: 'Operações de hospedagem de alta margem combinam conformidade jurídica, automação de check-in e precificação rigorosa acima do ponto de equilíbrio.',
        deepDiveParagraphs: [
          'Verifique previamente a convenção condominial, posturas municipais e a Lei do Inquilinato (Lei nº 8.245/91), que separa locação por temporada (até 90 dias) de locação residencial. Padronize a experiência com fechaduras digitais de senha temporária, Wi-Fi redundante e protocolo de vistoria fotográfica + higienização em 45 minutos.',
          'Jamais precifique copiando concorrentes sem conhecer sua estrutura de custos: incorpore rateio fixo, taxa de ocupação realista, custo variável por troca de enxoval, taxas de plataforma/impostos e margem líquida desejada.',
        ],
        protocols: [
          { step: 'Conformidade Legal', detail: 'Confirme autorização condominial e enquadre contrato conforme Lei nº 8.245/91.' },
          { step: 'Automação Operacional', detail: 'Instale fechadura eletrônica com senha por hóspede e checklist fotográfico de 45 min.' },
          { step: 'Precificação por Equilíbrio', detail: 'Calcule o piso de prejuízo (m = 0) e a diária-alvo considerando ocupação realista (ex.: 65%).' },
        ],
        formulas: [
          {
            label: 'Diária Mínima de Equilíbrio e Alvo',
            expression: 'P_diária = [(CF / N_ocup) + CV_u] / (1 - t - m)',
            explanation: 'Onde t representa taxas de plataforma + impostos e m a margem líquida desejada.',
          },
        ],
        solvedExample: {
          title: 'Cálculo da Diária Mínima de Equilíbrio',
          context: '1 quarto mobiliado com custos fixos rateados CF = R$ 1.650/mês, ocupação de 65% (19 diárias), custo variável CV_u = R$ 22,00, taxas + impostos t = 18% e margem líquida alvo m = 25%.',
          steps: [
            'Custo fixo por diária ocupada: 1.650 / 19 = R$ 86,84.',
            'Custo unitário base: 86,84 + 22,00 = R$ 108,84.',
            'Diária alvo (m = 25%): 108,84 / (1 - 0,18 - 0,25) = 108,84 / 0,57 = R$ 190,95.',
            'Ponto de equilíbrio zero (m = 0%): 108,84 / 0,82 = R$ 132,73.',
          ],
          conclusion: 'Operar abaixo de R$ 132,73 gera prejuízo real; a tarifa saudável de referência é R$ 191,00.',
        },
        freeTools: ['Lei nº 8.245/91 (Planalto)', 'Checklist Digital de Vistoria', 'Simulador de Diária (Cap. 3)'],
        mediaCodes: {
          img: 'IMG-3.1.3',
          imgDesc: 'Fotografia arquitetônica 16–24 mm com verticais corrigidas, fechadura digital visível e checklist sobreposto.',
          vid: 'VID-3.1.3 (2 min)',
          vidDesc: 'Video tour contínuo em gimbal abrindo fechadura eletrônica até o checklist de 45 minutos.',
        },
      },
      {
        id: 'sec-3-1-4',
        number: '3.1.4',
        title: 'Restaurante: Ficha Técnica, CMV e ANVISA RDC 216/2004',
        lead: 'Cozinhas lucrativas funcionam como laboratórios de engenharia de processos: cada grama é medida pelo peso bruto corrigido e cada temperatura é auditada diariamente.',
        deepDiveParagraphs: [
          'A rentabilidade de um restaurante depende do controle rigoroso do Fator de Correção (FC = Peso Bruto / Peso Líquido) que absorve perdas de aparas, cascas e degelo, mantendo o Custo da Mercadoria Vendida (CMV) na faixa saudável de 28% a 35% do preço de venda.',
          'Operacionalmente, cumpra integralmente a Resolução ANVISA RDC nº 216/2004: registro diário de temperaturas (refrigeração ≤ 4 °C, congelamento ≤ -18 °C), rotulagem PVPS (Primeiro que Vence, Primeiro que Sai) e Procedimentos Operacionais Padronizados (POPs) de higienização.',
        ],
        protocols: [
          { step: 'Ficha Técnica por Peso Bruto', detail: 'Multiplique todo insumo pelo seu FC real medido na cozinha antes de calcular o custo do prato.' },
          { step: 'Teto de CMV (28% a 35%)', detail: 'Revise fornecedores, porcionamento ou preço sempre que o CMV ultrapassar 35%.' },
          { step: 'Conformidade ANVISA RDC 216', detail: 'Monitore geladeiras (≤ 4 °C), freezers (≤ -18 °C), validades PVPS e POPs documentados.' },
        ],
        table: {
          caption: 'Ficha Técnica Resolvida — Prato Executivo Proteico (1 Porção | Venda R$ 35,00)',
          headers: ['Insumo', 'Peso Líq. (g)', 'FC', 'Peso Bruto (g)', 'Preço/kg (R$)', 'Custo (R$)'],
          rows: [
            ['Peito de frango cru', '180', '1,15', '207', '24,00', '4,97'],
            ['Arroz integral cru', '70', '1,00', '70', '9,00', '0,63'],
            ['Mix legumes (brócolis/cenoura)', '150', '1,25', '188', '12,00', '2,26'],
            ['Azeite, temperos e condimentos', '—', '—', '—', '—', '2,94'],
            ['CMV Total (30,86% do Preço)', '—', '—', '—', 'Venda: 35,00', '10,80'],
          ],
        },
        criticalError: {
          title: 'Erro Crítico — Precificar pelo Peso Cozido ou Ignorar Fator de Correção',
          body: 'Calcular custos sobre o peso limpo sem aplicar o Fator de Correção subestima o CMV em 15% a 35%, levando o restaurante a faturar alto enquanto acumula prejuízo no fechamento mensal.',
        },
        freeTools: ['Resolução ANVISA RDC nº 216/2004', 'Planilha de Ficha Técnica & CMV', 'Etiquetas PVPS e Planilha Térmica'],
        mediaCodes: {
          img: 'IMG-3.1.4',
          imgDesc: 'Foto gastronômica a 45° em luz lateral difusa acompanhada do quadro da Ficha Técnica (CMV 30,86%).',
          vid: 'VID-3.1.4 (3 min)',
          vidDesc: 'Bastidores da linha cronometrados do mise en place PVPS à conferência térmica e expedição.',
        },
      },
      {
        id: 'sec-3-2',
        number: '3.2 & 3.3',
        title: 'Funil Comercial (CRM) e Pirâmide de Conteúdo (-14 LUFS)',
        lead: 'Vendas previsíveis nascem de matemática de funil combinada à documentação autêntica dos projetos que você já executa.',
        deepDiveParagraphs: [
          'Documente seu Perfil de Cliente Ideal (ICP) e gerencie oportunidades num funil gratuito (HubSpot CRM ou Trello): Lead → Contato → Diagnóstico → Proposta → Negociação → Fechado. Conhecendo as conversões intermediárias (ex.: 25% Lead→Proposta e 30% Proposta→Fechado = 7,5% global), você sabe exatamente quantos leads qualificados precisa gerar por mês (3 / 0,075 = 40 leads).',
          'Na Pirâmide de Conteúdo, em vez de inventar pautas artificiais, documente sua engenharia, arte e gestão: 1 vídeo longo semanal no YouTube se desdobra em 3–5 cortes verticais, 1 carrossel técnico e 1 artigo. Edite no DaVinci Resolve mantendo gancho visual nos 3 primeiros segundos e áudio normalizado em -14 LUFS.',
        ],
        protocols: [
          { step: 'Engenharia Reversa do Funil', detail: 'Calcule Leads_req = Meta_Contratos / (Conv_1 × Conv_2) e alimente o topo diariamente.' },
          { step: 'Reunião de Diagnóstico', detail: 'Descubra o custo real do problema do cliente com perguntas abertas antes de falar de preço.' },
          { step: 'Multiplicação de Conteúdo', detail: '1 vídeo pilar (16:9) → 3–5 cortes verticais (9:16) + 1 carrossel + 1 texto técnico.' },
          { step: 'Padrão Técnico de Exportação', detail: 'Normalize o mix de áudio em -14 LUFS no DaVinci Resolve com iluminação principal a 45°.' },
        ],
        freeTools: ['HubSpot CRM Free / Trello', 'DaVinci Resolve (edição e áudio -14 LUFS)', 'YouTube Studio (curva de retenção)'],
        mediaCodes: {
          img: 'IMG-3.2 / IMG-3.3',
          imgDesc: 'Funil CRM com taxas de conversão + proposta de 1 página; Grade de 3 thumbnails A/B + retenção anotada.',
          vid: 'VID-3.2 / VID-3.3 (4 min / 3 min)',
          vidDesc: 'Encenação de diagnóstico comercial e quebra de objeção; Bastidores de luz 45° e exportação 16:9 + 9:16.',
        },
      },
    ],
  },
  {
    id: 'cap4',
    number: 'Capítulo 04',
    shortTitle: 'Artes Gratuitas',
    title: 'Artes: Produção Digital 100% Gratuita',
    subtitle: 'Ilustração (Krita), Modelagem e Personagens 3D (Blender/Rigify), Animação, Jogos (Godot), VFX Matchmoving e Cinema (DaVinci Resolve).',
    scopeId: 'cap4',
    default3dPreset: 'character-studio',
    pillarConnection: 'Fornece visualização 3D, renders PBR, animações técnicas, jogos interativos, VFX e cinema para projetar, documentar e vender qualquer produto.',
    checklist: [
      'Montar painel de referências (PureRef) e 4–6 thumbnails de valores no Krita',
      'Aplicar Regra 2x1 no Blender com retopologia 100% quads e edge loops articulares',
      'Fazer UV unwrap com densidade uniforme, bake PBR e rigging via Rigify',
      'Animar em duas etapas: Blocking Stepped → Spline Bezier respeitando arcos e cinemática',
      'Validar Core Loop de jogo em Greybox antes do Vertical Slice (<16,67 ms @ 60 FPS)',
      'Executar camera tracking VFX com erro < 0,5 px e filmagem na regra do obturador 180°',
    ],
    sections: [
      {
        id: 'sec-4-1',
        number: '4.1',
        title: 'Ilustração Digital (PureRef + Krita)',
        lead: 'Composição forte nasce da leitura de silhueta e valores tonais antes de escolher qualquer cor ou pincel texturizado.',
        deepDiveParagraphs: [
          'Inicie coletando referências anatômicas, de iluminação e materiais no PureRef. Desenhe 4 a 6 miniaturas (thumbnails) em 4 valores de cinza para validar silhueta, contraste e ponto focal em menos de 15 minutos.',
          'No Krita, trabalhe em camadas rigorosamente separadas: rascunho gestual, lineart limpa, cores base chapadas, camada de sombra em modo Multiply (temperatura fria sob luz quente), luz direta e rim light de recorte. Desenvolva fundamentos construtivos gratuitamente com Drawabox e Ctrl+Paint.',
        ],
        protocols: [
          { step: '1. Curadoria PureRef', detail: 'Reúna referências reais de luz, textura e proporção na mesma tela.' },
          { step: '2. Thumbnails de Valor', detail: 'Valide leitura à distância em escala de cinza antes de avançar ao detalhamento.' },
          { step: '3. Pilha Não-Destrutiva no Krita', detail: 'Separe Lineart, Base Flat, Sombra (Multiply), Luz Direta e Rim Light.' },
        ],
        freeTools: ['PureRef', 'Krita (pintura e gravador timelapse)', 'Inkscape / Drawabox / Ctrl+Paint'],
        mediaCodes: {
          img: 'IMG-4.1',
          imgDesc: 'Folha de processo horizontal em 4 colunas: thumbnail cinza, lineart, cores/sombras e render final.',
          vid: 'VID-4.1 (3 min)',
          vidDesc: 'Speedpaint 10x gravado nativamente no Krita com narração sobre luz quente/sombra fria.',
        },
      },
      {
        id: 'sec-4-2',
        number: '4.2',
        title: 'Modelagem 3D e Personagens (Blender + Rigify)',
        lead: 'Topologia limpa em quads e densidade de texel uniforme separam modelos de estudo de ativos profissionais prontos para animação e motores de jogo.',
        deepDiveParagraphs: [
          'Adote a Regra do 2x1 ao estudar tutoriais: para cada aula assistida, crie um ativo original seu aplicando os mesmos modificadores. Em personagens, importe o Model Sheet ortográfico em escala humana real (1,75 m), faça o Blockout com primitivas, una com Voxel Remesh e esculpa anatomia high-poly.',
          'Na etapa decisiva de Retopologia, construa a malha exclusivamente em quads com edge loops concêntricos em olhos, boca, ombros, cotovelos e joelhos. Abra UVs com densidade de texel consistente, faça o bake dos mapas (Normal, Ambient Occlusion, Curvature), pinte PBR (Albedo, Roughness, Metallic) e gere o esqueleto completo via Rigify ajustando o Weight Painting.',
        ],
        protocols: [
          { step: '1. Escala Real e Blockout', detail: 'Alinhe Model Sheet em 1,75 m e valide proporções globais com primitivas simples.' },
          { step: '2. Escultura High-Poly', detail: 'Una formas via Voxel Remesh definindo planos anatômicos primários, secundários e terciários.' },
          { step: '3. Retopologia 100% Quads', detail: 'Garanta loops articulares limpos em ombros, cotovelos, joelhos e face para deformação suave.' },
          { step: '4. UV, Baking PBR e Rigify', detail: 'Asse Normal/AO, pinte Albedo/Roughness/Metallic e teste deformações extremas no Pose Mode.' },
        ],
        criticalError: {
          title: 'Erro Crítico — N-gons e Triângulos em Áreas de Deformação',
          body: 'Polígonos com 5 ou mais lados (N-gons) ou malhas densas sem edge loops concêntricos nas articulações provocam pinçamentos e artefatos de sombreamento irrecuperáveis durante a animação.',
        },
        freeTools: ['Blender (Sculpt, Retopo, UV, Cycles)', 'Rigify (Add-on nativo)', 'Poly Haven / AmbientCG'],
        mediaCodes: {
          img: 'IMG-4.2',
          imgDesc: 'Turntable sheet 4K: vistas Frente/Lado/Costas, busto wireframe azul e 3 mapas PBR (Albedo, Normal, Roughness).',
          vid: 'VID-4.2 (4 min)',
          vidDesc: '3 atos: timelapse blockout/escultura, retopo/UV e rotação 360° com teste real de deformação Rigify.',
        },
        references: [
          { label: 'Joey Carlino — Character Workflow', url: 'http://www.youtube.com/watch?v=O6HQhs-gk50' },
          { label: 'Kenny Praise — 3D Modeling', url: 'http://www.youtube.com/watch?v=daCR9IGILkw' },
          { label: 'Crashsune Academy — Rigify', url: 'http://www.youtube.com/watch?v=4O3OKhYxNx8' },
          { label: 'adiidiin — Stylized 3D Pipeline', url: 'http://www.youtube.com/watch?v=G9NfzpJvB_A' },
        ],
      },
      {
        id: 'sec-4-3',
        number: '4.3 a 4.6',
        title: 'Animação, Jogos (Godot), VFX e Cinema (DaVinci Resolve)',
        lead: 'Física balística, orçamento de 16,67 ms por quadro, tracking abaixo de 0,5 pixel e obturador a 180° unem arte e engenharia audiovisual.',
        deepDiveParagraphs: [
          'Em Animação (4.3), filme sempre referência real, construa o Blocking em interpolação Stepped (Key Poses e Breakdowns) e somente após validar tempo e silhueta converta para curvas Bezier no Graph Editor aplicando Ease In/Out, Anticipation e Overlapping Action. Em saltos e quedas, o espaçamento entre quadros obedece à cinemática real y(t) = y_0 + v_0y·t - ½gt².',
          'Em Jogos Digitais (4.4), redija um GDD de 1 página definindo o Core Loop de 30 segundos, prove a diversão no protótipo Greybox (blocos métricos) antes de produzir arte final, entregue um Vertical Slice (.glb, HUD, SFX via Audacity) mantendo frame budget abaixo de 16,67 ms (60 FPS) e publique no itch.io.',
          'Em VFX (4.5), filme sem estabilização digital, anote distância focal e capture HDRI 360° do ambiente; rastreie ≥ 8 pontos rígidos no Blender Movie Clip Editor buscando solve error < 0,5 pixel e integre CGI com Shadow Catcher, Motion Blur e granulação compatível. Em Vídeo e Filme (4.6), respeite a regra dos 180° de eixo, 3 pontos de luz, Waveform/False Color e obturador t = 1 / (2·FPS).',
        ],
        protocols: [
          { step: 'Animação em 2 Fases', detail: 'Filme referência real → Blocking Stepped → Spline Bezier com arcos físicos e overlap.' },
          { step: 'Jogos: Greybox → Vertical Slice', detail: 'Valide mecânica em blocos cinzas na Godot mantendo <16,67 ms/frame (60 FPS) antes de polir.' },
          { step: 'VFX Matchmoving (<0,5 px)', detail: 'Rastreie ≥ 8 pontos rígidos em planos distintos, ilumine com HDRI do local e componha com Shadow Catcher.' },
          { step: 'Cinema: Regra 180° e -14 LUFS', detail: 'Aplique obturador 1/(2·FPS) (ex.: 1/48 s em 24 fps), 3 pontos de luz e Color Grading em nós no DaVinci.' },
        ],
        formulas: [
          {
            label: 'Cinemática de Animação, Frame Budget e Regra do Obturador 180°',
            expression: 'y(t) = y_0 + v_0y·t - ½g·t²   |   t_frame ≤ 1000 / FPS (ms)   |   t_shutter = 1 / (2 · FPS)',
            explanation: 'Conecta física real ao espaçamento de quadros, performance em tempo real e motion blur cinematográfico.',
          },
        ],
        freeTools: ['Godot Engine (MIT)', 'Blender (Graph Editor + Compositor + Mantaflow)', 'DaVinci Resolve + Audacity + WriterSolo'],
        mediaCodes: {
          img: 'IMG-4.3 a IMG-4.6',
          imgDesc: 'Onion-skin + Graph Editor; Greybox vs Vertical Slice; Node Tree + wipe 4 faixas VFX; Storyboard + escopos RGB.',
          vid: 'VID-4.3 a VID-4.6',
          vidDesc: '3 janelas sincronizadas; Devlog + 90s gameplay 60 FPS; VFX breakdown 90s; Curta 60s + 2 min making-of.',
        },
        references: [
          { label: 'Brackeys — Godot Engine', url: 'http://www.youtube.com/watch?v=LOhfqjmasi0' },
          { label: 'Twan_Olig — Blender VFX', url: 'http://www.youtube.com/watch?v=vB07Bws8bmY' },
          { label: 'Jacob Zirkle — Matchmoving', url: 'http://www.youtube.com/watch?v=ui0JUHE12k8' },
          { label: 'Kenan Proffitt — Compositing', url: 'http://www.youtube.com/watch?v=LMU3yMQlZTw' },
        ],
      },
    ],
  },
];
