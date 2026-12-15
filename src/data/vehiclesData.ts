import { GENERATED_PLATES } from './chaptersData';

export type VehicleId = 'aeronave' | 'formula' | 'foguete' | 'cubesat' | 'moto';

export interface VehicleTeamRole {
  area: string;
  role: string;
  responsibilities: string;
}

export interface VehiclePhase {
  phaseNumber: number;
  name: string;
  deliverable: string;
  details: string;
}

export interface FormulaCategory {
  sigla: string;
  name: string;
  architecture: string;
  safetySystems: string;
}

export interface VehicleDefinition {
  id: VehicleId;
  code: string;
  shortName: string;
  title: string;
  subtitle: string;
  scopeId: string;
  preset3d: 'aircraft' | 'formula' | 'rocket' | 'cubesat' | 'motorcycle';
  plateImage?: string;
  plateCaption?: string;
  primarySource: { label: string; url: string };
  visualStandard: string;
  legalNote: string;
  keySpecs: { label: string; value: string }[];
  team: VehicleTeamRole[];
  phases: VehiclePhase[];
  formulas: { label: string; expression: string; notes: string }[];
  solvedExample: {
    title: string;
    context: string;
    steps: string[];
    conclusion: string;
  };
  criticalError: {
    title: string;
    body: string;
  };
  bomItems: { subsystem: string; specification: string }[];
  mediaCodes: { img: string; imgDesc: string; vid: string; vidDesc: string };
  references: { label: string; url: string }[];
}

export const FORMULA_STUDENT_CATEGORIES: FormulaCategory[] = [
  {
    sigla: 'CV',
    name: 'Combustion Vehicle',
    architecture: 'Motor a combustão interna (gasolina ou E85), cilindrada regulada e restritor de admissão obrigatório (20 mm gasolina / 19 mm etanol).',
    safetySystems: 'Firewall antichama, teste de ruído, tilt test 45°/60° sem vazamento, Impact Attenuator e travamento simultâneo das 4 rodas.',
  },
  {
    sigla: 'HY',
    name: 'Hybrid Vehicle',
    architecture: 'Propulsão híbrida térmico-elétrica (integrada à classe CV na FSG 2026 e categoria dedicada Formula Hybrid+Electric na América do Norte).',
    safetySystems: 'Combina requisitos de segurança ICE com isolamento de alta tensão, BMS, regeneração controlada e circuito de Shutdown duplo.',
  },
  {
    sigla: 'EV',
    name: 'Electric Vehicle',
    architecture: 'Tração 100% elétrica por acumulador de alta tensão (≤ 600 V DC, potência máxima regulada em 80 kW).',
    safetySystems: 'TSAL (Tractive System Active Light), IMD (Insulation Monitoring Device), AMS/BMS, BSPD, teste de chuva e circuito de Shutdown.',
  },
  {
    sigla: 'DV / DC / FS-AI',
    name: 'Driverless / Autonomous',
    architecture: 'Direção autônoma por LiDAR, câmeras estéreo, IMU/GNSS, SLAM e planejamento de trajetória em ROS 2. Opera como Driverless Cup (DC) adicional na FSG 2026 ou classe dedicada FS-AI no Reino Unido.',
    safetySystems: 'EBS (Emergency Brake System) pneumático/hidráulico redundante, sinalizadores ASSI, RES remoto e validação de frenagem autônoma.',
  },
  {
    sigla: 'H2',
    name: 'Hydrogen (FCEV / H2CV / H2HY)',
    architecture: 'Propulsão a hidrogênio gasoso comprimido (típico 350 bar) em três formatos oficiais (Hydrogen Rules 2025/2026): célula a combustível elétrica (FCEV), combustão de H2 (H2CV) ou híbrido (H2HY).',
    safetySystems: 'Hydrogen Safety Circuit analógico dedicado, sensores de detecção de vazamento de H2, válvula de alívio TPRD e teste rigoroso de estanqueidade.',
  },
  {
    sigla: 'C2',
    name: 'Concept Class (Class 2)',
    architecture: 'Categoria conceitual voltada a equipes estreantes ou projetos em ciclo plurianual (FSUK, FS Romania, FS Balkans, Class II Rules 2026).',
    safetySystems: 'Compete exclusivamente nas provas estáticas (Engineering Design, Cost & Manufacturing e Business Plan) sem exigência de veículo completo em pista.',
  },
];

export const VEHICLES_DATA: VehicleDefinition[] = [
  {
    id: 'aeronave',
    code: '5.1',
    shortName: 'Aeronave RC / VANT',
    title: '5.1 Aeronave (Avião RC / VANT)',
    subtitle: 'Dimensionamento aerodinâmico completo, estabilidade longitudinal, regra antiespinho 60°/30°, propulsão elétrica LiPo 3S e análise estrutural de longarina a 6g.',
    scopeId: 'cap5-aeronave',
    preset3d: 'aircraft',
    primarySource: {
      label: 'Aircraft Design Toolbox — Steps to Design Your Own RC Plane',
      url: 'http://www.youtube.com/watch?v=akIrS6M-2PQ',
    },
    visualStandard: 'Pintura de alto contraste entre extradorso claro e intradorso escuro/listrado para leitura instantânea de atitude à distância, com LEDs de navegação (vermelho à esquerda, verde à direita).',
    legalNote: 'No Brasil, aeronaves acima de 250 g exigem cadastro no sistema SISANT da ANAC (RBAC-E 94) e solicitação de acesso ao espaço aéreo via SARPAS (DECEA).',
    keySpecs: [
      { label: 'Massa de Referência', value: '1,40 kg (13,73 N)' },
      { label: 'Envergadura / Área', value: '1,10 m / 0,241 m²' },
      { label: 'Perfil Alar / CG', value: 'NACA 2412 / 25% MAC (57 mm)' },
      { label: 'V_estol / Propulsão', value: '8,30 m/s / 339 W (LiPo 3S · ESC 40 A)' },
    ],
    team: [
      { area: 'Gestão de Sistemas', role: 'Capitão / Eng. Sistemas', responsibilities: 'Requisitos de missão, orçamento de massa, integração e revisões PDR/CDR' },
      { area: 'Aerodinâmica', role: 'Eng. de Aerodinâmica', responsibilities: 'Seleção de perfil, carga alar, arrasto, estabilidade e simulações no XFLR5' },
      { area: 'Estruturas', role: 'Eng. Estrutural', responsibilities: 'EPO/balsa/carbono, dimensionamento de longarinas (6g) e ensaio de carga' },
      { area: 'Propulsão & Aviônica', role: 'Eng. Elétrico/Controle', responsibilities: 'Casamento Motor/ESC/LiPo/hélice, dimensionamento de servos e telemetria' },
      { area: 'Operações de Voo', role: 'Piloto de Testes', responsibilities: 'Checklist pré-voo, envelope de ensaios, range check e conformidade ANAC/DECEA' },
    ],
    phases: [
      { phaseNumber: 1, name: 'Definição', deliverable: 'Requisitos de Missão & Massa Alvo', details: 'Defina classe esportiva (envergadura ≤ 1,5 m, propulsão elétrica), massa estimada m = 1,40 kg e carga alar alvo W/S = 5,81 kg/m² por benchmarking. Configuração: asa baixa trapezoidal, trem tail-dragger, hélice tratora.' },
      { phaseNumber: 2, name: 'Modelagem', deliverable: 'CAD 3D + Planilha Paramétrica', details: 'Calcule geometria (S, b, c_r, c_t, MAC), coeficientes de volume de cauda (V_H ≈ 0,45–0,55; V_V ≈ 0,035–0,045), diedro de 3° e regra antiespinho 60°/30° garantindo ≥ 1/3 do leme fora da esteira turbulenta.' },
      { phaseNumber: 3, name: 'Simulação', deliverable: 'Polares XFLR5 + Curva eCalc', details: 'Valide curva C_L × α, margem estática (8%–15% MAC) e modos dinâmicos no XFLR5/MachUp; confira empuxo estático, corrente de pico e temperatura do motor/ESC no eCalc.' },
      { phaseNumber: 4, name: 'Compra', deliverable: 'BOM Validada no Fundo P&D', details: 'Adquira motor brushless ~1300 KV (≥ 340 W), ESC 40 A com BEC, LiPo 3S 2200 mAh 30C+, 4 micro-servos metálicos, rádio 6ch, hélices 9×6/10×5, tubo carbono 8×6 mm e EPO/balsa.' },
      { phaseNumber: 5, name: 'Construção', deliverable: 'Protótipo Integrado e Balanceado', details: 'Corte núcleos em fio quente CNC ou nervuras a laser, cole longarina de carbono na espessura máxima do perfil, alinhe superfícies de comando e ajuste o CG a 25% MAC deslocando a bateria.' },
      { phaseNumber: 6, name: 'Testes', deliverable: 'Ensaio em Bancada + Voo Inaugural', details: 'Execute bancada com balança de empuxo e wattímetro (<35 A), range check do rádio, taxiamento e voo inaugural contra o vento com trimagem e teste de estol em altitude segura.' },
    ],
    formulas: [
      { label: 'Geometria Trapezoidal & MAC', expression: 'S = m/(W/S)  |  b = √(AR·S)  |  MAC = (2/3)·c_r·(1 + λ + λ²)/(1 + λ)', notes: 'Posicione o CG inicial rigorosamente a 25% da MAC a partir do bordo de ataque.' },
      { label: 'Aerodinâmica e Estol', expression: 'q = ½ρV²  |  C_L = mg/(q·S)  |  V_estol = √(2mg / (ρ·S·C_L,máx))', notes: 'Velocidade segura de aproximação/pouso: V_pouso ≈ 1,2 · V_estol.' },
      { label: 'Volumes de Cauda e Tensão na Longarina', expression: 'V_H = (S_h·l_h)/(S·MAC)  |  V_V = (S_v·l_v)/(S·b)  |  σ = M_raiz·(D_e/2)/I', notes: 'Para fator de carga n = 6g, verifique FS > 3,0 na fibra de carbono pultrudada.' },
    ],
    solvedExample: {
      title: 'Dimensionamento Completo da Aeronave RC de 1,40 kg',
      context: 'm = 1,40 kg (W = 13,734 N), W/S = 5,81 kg/m², AR = 5, λ = 0,5, NACA 2412 (C_L,máx = 1,35), cruzeiro V = 16 m/s, ρ = 1,225 kg/m³, 242 W/kg em LiPo 3S (11,1 V · 2200 mAh).',
      steps: [
        'Asa: S = 0,241 m², b = 1,10 m, c_r = 293 mm, c_t = 146 mm, MAC = 228 mm → CG em 57 mm do bordo de ataque da MAC.',
        'Aerodinâmica: q = 156,8 Pa → C_L,cruzeiro = 0,363; V_estol = 8,30 m/s (~30 km/h) e aproximação em 10,0 m/s.',
        'Propulsão: P = 339 W → I = 30,5 A (mínimo 13,9C → usar LiPo 30C–45C); com FS 1,2 selecione ESC de 40 A e motor ~1300 KV.',
        'Longarina (6g): F_semi = 41,2 N em y_cp = 0,231 m → M_raiz = 9,52 N·m; tubo carbono 8×6 mm gera σ = 277 MPa (FS > 3,6).',
      ],
      conclusion: 'Projeto aerodinâmica e estruturalmente fechado, pronto para validação no XFLR5 e corte CNC.',
    },
    criticalError: {
      title: 'Erro Crítico — CG Atrasado (Estabilidade Negativa)',
      body: 'Uma aeronave com nariz pesado voa mal, mas pousa; uma aeronave com cauda pesada (CG atrás do ponto neutro) torna-se instantaneamente incontrolável e cai segundos após a decolagem. Sempre confira o CG pronto para voo com bateria instalada.',
    },
    bomItems: [
      { subsystem: 'Propulsão', specification: 'Motor brushless 1300 KV (≥ 340 W), ESC 40 A c/ BEC, hélices 9×6 e 10×5' },
      { subsystem: 'Energia & Rádio', specification: 'Bateria LiPo 3S 2200 mAh 30C–45C, rádio transmissor/receptor 6 canais' },
      { subsystem: 'Atuação', specification: '4 micro-servos com engrenagem metálica (ailerons, profundor, leme)' },
      { subsystem: 'Estrutura', specification: 'Tubo carbono pultrudado 8×6 mm (longarina), EPO/Depron/balsa, epóxi e dobradiças' },
    ],
    mediaCodes: {
      img: 'IMG-5.1',
      imgDesc: 'Prancha 3 vistas cotadas (b=1,10 m, MAC=228 mm, CG 25%), zona 60°/30° da cauda e curva XFLR5.',
      vid: 'VID-5.1 (7 min)',
      vidDesc: 'Planilha + XFLR5 → montagem → bancada com wattímetro (<35 A) → voo inaugural (solo + onboard).',
    },
    references: [
      { label: 'Aircraft Design Toolbox — RC Plane Guide', url: 'http://www.youtube.com/watch?v=akIrS6M-2PQ' },
    ],
  },
  {
    id: 'formula',
    code: '5.2',
    shortName: 'Formula 1 & Student',
    title: '5.2 Carro: Formula 1 e Formula Student (Todas as 6 Categorias)',
    subtitle: 'Panorama FIA 2026 e cobertura integral das 6 classes globais de Formula Student/FSAE: CV, HY, EV, DV/DC/FS-AI, H2 e Concept Class (C2).',
    scopeId: 'cap5-formula',
    preset3d: 'formula',
    plateImage: GENERATED_PLATES.formulaAero,
    plateCaption: 'Prancha 5.2 — Monoposto Formula Student com pacote aerodinâmico de fibra de carbono, chassi tubular e linhas de escoamento CFD.',
    primarySource: {
      label: 'ETH Zurich (AMZ) — Formula Student EV Assembly & Engineering',
      url: 'http://www.youtube.com/watch?v=ITCft4dbjuM',
    },
    visualStandard: 'Pintura técnica respeitando contraste obrigatório dos números de competição, visibilidade limpa dos sinalizadores TSAL/ASSI (EV/DV) e botões vermelhos de Shutdown.',
    legalNote: 'Regulamentos vigentes obrigatórios: FSG Rules / FSAE Rules / Hydrogen Rules (2025–2026). Veículos de competição exclusivos para autódromo/pista fechada.',
    keySpecs: [
      { label: 'Categorias Oficiais', value: 'CV · HY · EV · DV/DC · H2 · C2' },
      { label: 'Limite EV / H2', value: '≤ 600 V DC (80 kW) / ~350 bar H2' },
      { label: 'Provas Estáticas', value: 'Design · Cost · Business Plan' },
      { label: 'Provas Dinâmicas', value: 'Accel · Skidpad · Autocross · Endurance' },
    ],
    team: [
      { area: 'Dinâmica Global', role: 'Chefe / Eng. Dinâmica', responsibilities: 'Lap Time Simulation (OptimumLap), metas de massa, centro de gravidade e balanço' },
      { area: 'Chassi & Compósitos', role: 'Eng. de Estruturas', responsibilities: 'Tubular aço SAE 4130 ou monocoque carbono, Impact Attenuator e gabarito rígido' },
      { area: 'Suspensão & Freios', role: 'Eng. de Suspensão', responsibilities: 'Double wishbone, push/pull-rod, geometria Ackermann e freio duplo circuito' },
      { area: 'Aerodinâmica', role: 'Eng. Aero / CFD', responsibilities: 'Asas dianteira/traseira, assoalho/difusor, sidepods e balanço de downforce' },
      { area: 'Powertrain', role: 'Eng. CV/HY/EV/H2', responsibilities: 'Motor/ECU (CV), acumulador/inversor/BMS (EV/HY) ou célula/tanque 350 bar (H2)' },
      { area: 'Eletrônica & Autônomo', role: 'Eng. Software/Percepção', responsibilities: 'Chicote motorsport, rede CAN-bus, LiDAR/visão, SLAM ROS 2 e frenagem EBS' },
    ],
    phases: [
      { phaseNumber: 1, name: 'Definição', deliverable: 'Leitura de Regulamento + Sensibilidade de Volta', details: 'Leia integralmente FSG/FSAE/Hydrogen Rules da categoria escolhida (CV, HY, EV, DV, H2 ou C2) e estabeleça sensibilidade massa × potência × C_L A no OptimumLap.' },
      { phaseNumber: 2, name: 'Modelagem', deliverable: 'Cinemática VSUSP + CAD Completo + Jig', details: 'Projete cinemática de suspensão no VSUSP; modele chassi, powertrain, aero e o gabarito rígido de soldagem (chassis jig) no FreeCAD/Onshape/SolidWorks.' },
      { phaseNumber: 3, name: 'Simulação', deliverable: 'FEA Rigidez Torcional + CFD + FSDS', details: 'Avalie rigidez torcional (Nm/grau) e impactos no PrePoMax/CalculiX ou Ansys Student; escoamento C_p/downforce no OpenFOAM/SimScale; percepção autônoma no FSDS + ROS 2.' },
      { phaseNumber: 4, name: 'Compra', deliverable: 'Materiais Certificados & Fixadores 10.9/12.9', details: 'Tubos SAE 4130 ou carbono pré-impregnado, amortecedores ajustáveis, slicks Hoosier/Avon, células Li-Ion + BMS/IMD (EV), tanque H2 certificado (H2) ou LiDAR/EBS (DV).' },
      { phaseNumber: 5, name: 'Construção', deliverable: 'Usinagem CNC + TIG no Gabarito + Laminação', details: 'Usine mangas e cubos em CNC, solde o chassi TIG preso ao gabarito minimizando empenamento, lamine asas a vácuo e monte chicote padrão motorsport com travamento positivo.' },
      { phaseNumber: 6, name: 'Testes', deliverable: 'Scrutineering Simulado + ≥ 300 km em Pista', details: 'Execute tilt test 45°/60°, teste de chuva (EV), ruído (CV), estanqueidade (H2), EBS (DV), travamento das 4 rodas e sessões de pista com telemetria e tinta flow-vis.' },
    ],
    formulas: [
      { label: 'Transferência Lateral de Carga', expression: 'ΔW_y = (m · a_y · h_CG) / t', notes: 'Reduzir h_CG e ampliar bitola t diminui transferência de carga e aumenta aderência total dos pneus.' },
      { label: 'Downforce Aerodinâmico', expression: 'F_downforce = ½ · ρ · V² · (C_L · A)', notes: 'Carga vertical extra eleva o limite lateral em Autocross e Endurance sem adicionar massa inercial.' },
    ],
    solvedExample: {
      title: 'Transferência Lateral de Carga e Downforce em Curva',
      context: 'Protótipo EV com massa total m = 280 kg (carro + piloto), h_CG = 0,29 m, bitola t = 1,20 m, curva em a_y = 1,6g (15,70 m/s²) a V = 20 m/s (72 km/h) com C_L·A = 2,8 m².',
      steps: [
        'Transferência lateral: ΔW_y = (280 × 15,70 × 0,29) / 1,20 = 1062,4 N (≈ 108,3 kgf).',
        'Downforce a 72 km/h: F_down = 0,5 × 1,225 × 20² × 2,8 = 686,0 N (≈ 70 kgf).',
        'Ganho sobre peso estático (2747 N): +25,0% de carga vertical adicional sobre os pneus.',
      ],
      conclusion: 'Mesmo em baixas velocidades típicas de Formula Student (72 km/h), um pacote aero bem projetado eleva em 25% a carga vertical disponível.',
    },
    criticalError: {
      title: 'Erro Crítico — Ignorar o Tempo de Testes e Reprovar no Scrutineering',
      body: 'Equipes que terminam a montagem uma semana antes do evento quase sempre reprovam na inspeção técnica ou abandonam no Enduro. Congele o projeto cedo para acumular pelo menos 300 km de testes reais em pista.',
    },
    bomItems: [
      { subsystem: 'Chassi & Segurança', specification: 'Tubos aço SAE 4130 ou monocoque carbono + honeycomb (Impact Attenuator), fixadores 10.9/12.9' },
      { subsystem: 'Suspensão & Freios', specification: '4 amortecedores coilover ajustáveis, pneus slick Hoosier/Avon, pinças/discos duplo circuito' },
      { subsystem: 'Powertrain (por classe)', specification: 'ICE+ECU+restritor (CV) | Acumulador Li-Ion + inversor + BMS + IMD + TSAL (EV/HY) | Tanque 350 bar + FC (H2)' },
      { subsystem: 'Autônomo (DV/DC)', specification: 'LiDAR 3D, câmeras estéreo, IMU/GNSS, computador ROS 2, atuador de direção e EBS' },
    ],
    mediaCodes: {
      img: 'IMG-5.2',
      imgDesc: 'Vista explodida CAD + mapa Cp de CFD no assoalho/asa + quadro comparativo das 6 categorias.',
      vid: 'VID-5.2 (8 min)',
      vidDesc: 'CFD/FEA → soldagem TIG no gabarito e laminação → scrutineering completo → volta rápida com telemetria.',
    },
    references: [
      { label: 'Driver61 — F1 & Motorsport Engineering', url: 'http://www.youtube.com/watch?v=SYxwbJKv3yA' },
      { label: 'KYLE.ENGINEERS — Motorsport Aerodynamics', url: 'http://www.youtube.com/watch?v=nyqOO0pTZ9Y' },
      { label: 'Fluxiss — Chassis Jigs', url: 'http://www.youtube.com/watch?v=EdTNCFKSpas' },
      { label: 'ETH Zurich — EV Assembly', url: 'http://www.youtube.com/watch?v=ITCft4dbjuM' },
    ],
  },
  {
    id: 'foguete',
    code: '5.3',
    shortName: 'Foguete Mojave Sphinx',
    title: '5.3 Foguete Líquido: Mojave Sphinx (Half Cat Rocketry)',
    subtitle: 'Arquitetura autogeneamente pressurizada (blowdown) em tanque único de Al 6061-T6 com pistão móvel interno, N₂O/álcool, teste hidrostático 1,5×MEOP e escalada segura.',
    scopeId: 'cap5-foguete',
    preset3d: 'rocket',
    plateImage: GENERATED_PLATES.aerospaceSuite,
    plateCaption: 'Prancha 5.3/5.4 — Conjunto aeroespacial: hardware 1U CubeSat e seção pressurizada de foguete líquido experimental.',
    primarySource: {
      label: 'Half Cat Rocketry — Mojave Sphinx & Manual HCR-5100',
      url: 'https://www.halfcatrocketry.com/mojave-sphinx',
    },
    visualStandard: 'Tanque pintado em branco refletivo (reduz aquecimento solar e sobrepressão de vapor do N₂O), coifa e aletas em laranja fluorescente de alta visibilidade e número de série gravado no corpo do tanque.',
    legalNote: 'Obrigatório cumprir manual HCR-5100, Tripoli Unified Safety Code, limpeza oxygen-clean absoluta, zona de exclusão e autorização de espaço aéreo (NOTAM / DECEA / ANAC).',
    keySpecs: [
      { label: 'Dimensões / Propelentes', value: 'Ø 4 in (101,6 mm) × 96 in (2,44 m) · N₂O / Álcool' },
      { label: 'Empuxo / Impulso', value: '250 lbf (~1.112 N) / 5.000 Ns (5 s)' },
      { label: 'Razão O/F / Apogeu', value: 'O/F = 2,1 · Apogeu 1,5–3,0 km' },
      { label: 'Custo Base (Ref.)', value: 'Foguete US$ 1.130 · GSE US$ 529 · 15–20 h usinagem' },
    ],
    team: [
      { area: 'Propulsão Líquida', role: 'Eng. de Propulsão', responsibilities: 'Tanque estrutural/pistão, injetor, câmara de combustão, bocal e limpeza oxygen-clean' },
      { area: 'Estruturas & Recovery', role: 'Eng. de Fuselagem', responsibilities: 'Airframe, aletas em fibra de vidro, paraquedas drogue/principal e shock cord Kevlar' },
      { area: 'Aviônica & Telemetria', role: 'Eng. de Aviônica', responsibilities: 'Altímetros redundantes (barômetro/IMU), dual deployment e rastreamento GPS/LoRa' },
      { area: 'GSE & Segurança', role: 'RSO / Eng. de Solo', responsibilities: 'Torre de lançamento, válvulas remotas, zona de exclusão e contagem regressiva' },
    ],
    phases: [
      { phaseNumber: 1, name: 'Definição e Segurança', deliverable: 'Análise HCR-5100 + Protocolo Oxygen-Clean', details: 'Estude o manual HCR-5100, Tripoli Unified Safety Code e autorizações DECEA/NOTAM. Defina limpeza química rigorosa em toda peça em contato com N₂O.' },
      { phaseNumber: 2, name: 'Modelagem', deliverable: 'CAD Adaptado (.step/.dxf) + P&ID', details: 'Adapte os desenhos abertos do Mojave Sphinx para tubos/roscas métricas disponíveis localmente e congele o diagrama P&ID do veículo e do GSE.' },
      { phaseNumber: 3, name: 'Simulação', deliverable: 'HalfCatSim v1.3.8 + OpenRocket', details: 'Gere curva de empuxo .eng no HalfCatSim e simule no OpenRocket assegurando margem estática SM ∈ [1,5; 2,5] calibres e saída do trilho > 20 m/s.' },
      { phaseNumber: 4, name: 'Compra', deliverable: 'Al 6061-T6 Certificado + Viton/PTFE', details: 'Tubo estrutural Al 6061-T6 certificado com laudo, vedações compatíveis (Viton/PTFE), conexões de alta pressão, válvulas remotas GSE e paraquedas ripstop.' },
      { phaseNumber: 5, name: 'Construção', deliverable: 'Usinagem Torno/Fresa + Desengraxe + GSE', details: 'Usine pistão, flanges, injetor e bocal; execute banho desengraxante oxygen-clean; monte painel de controle remoto do GSE e teste chicote de ignição.' },
      { phaseNumber: 6, name: 'Testes (Escalada Obrigatória)', deliverable: 'Hidrostático → Cold Flow → Hot Fire → Voo', details: '(a) Hidrostático com ÁGUA a 1,5×MEOP atrás de barreira; (b) Cold Flow para aferir C_d; (c) Hot Fire estático com célula de carga; (d) Lançamento remoto com dual deployment.' },
    ],
    formulas: [
      { label: 'Vazão Mássica Total e por Propelente', expression: 'ṁ = F_méd / (I_sp · g_0)   |   ṁ_comb = ṁ / (1 + O/F)   |   ṁ_ox = ṁ - ṁ_comb', notes: 'Define diretamente os orifícios do injetor e o dimensionamento da linha de alimentação.' },
      { label: 'Tensão Circunferencial (Parede Fina)', expression: 'σ_θ = (p · r_i) / t   |   FS = σ_y / σ_θ   |   p_hidro = 1,5 · MEOP', notes: 'Alumínio 6061-T6 possui limite de escoamento σ_y = 276 MPa; valide FS tanto em MEOP quanto no ensaio hidrostático.' },
    ],
    solvedExample: {
      title: 'Vazões Mássicas e Tensão no Tanque 6061-T6',
      context: 'Empuxo médio F_méd = 5000 Ns / 5 s = 1000 N, I_sp = 185 s, O/F = 2,1; tubo Al 6061-T6 com r_i = 47,6 mm, parede t = 3,175 mm, MEOP = 5,5 MPa (p_hidro = 8,25 MPa).',
      steps: [
        'Vazão total: ṁ = 1000 / (185 × 9,81) = 0,551 kg/s.',
        'Divisão O/F = 2,1: ṁ_comb = 0,178 kg/s (álcool) e ṁ_ox = 0,373 kg/s (N₂O).',
        'Tensão circunferencial em MEOP: σ_θ = (5,5 × 47,6) / 3,175 = 82,5 MPa.',
        'Fatores de segurança: FS_MEOP = 276 / 82,5 = 3,35 e FS_hidro (a 8,25 MPa) = 2,23.',
      ],
      conclusion: 'O tanque estrutural 6061-T6 oferece margem ampla acima de 2,2 mesmo durante o ensaio hidrostático a 1,5×MEOP.',
    },
    criticalError: {
      title: 'Erro Crítico — Contaminação com Hidrocarbonetos e Teste Pneumático',
      body: 'Jamais realize teste estrutural com gás comprimido (energia elástica explosiva armazenada); use sempre água (hidrostático). Traços de óleo ou graxa comum em contato com N₂O pressurizado podem iniciar decomposição exotérmica catastrófica.',
    },
    bomItems: [
      { subsystem: 'Tanque & Pistão', specification: 'Tubo Al 6061-T6 Ø 4 in × 1/8 in + tarugo Al 6061 para pistão móvel, flanges e injetor' },
      { subsystem: 'Câmara & Vedações', specification: 'Bocal grafite/ablativo, anéis O-ring Viton/PTFE certificados oxygen-clean' },
      { subsystem: 'Recuperação & Aviônica', specification: 'Fibra de vidro (aletas/coifa), 2 altímetros redundantes, GPS/LoRa, paraquedas ripstop + Kevlar' },
      { subsystem: 'GSE (Solo)', specification: 'Torre/trilho, válvulas atuadas remotamente, manômetros, transdutores e barreira de proteção' },
    ],
    mediaCodes: {
      img: 'IMG-5.3',
      imgDesc: 'P&ID completo normalizado + corte longitudinal destacando o pistão + curva de voo OpenRocket.',
      vid: 'VID-5.3 (7 min)',
      vidDesc: 'HalfCatSim/OpenRocket → usinagem e oxygen-clean → hidrostático 1,5×MEOP → Hot Fire 120fps → voo e recuperação.',
    },
    references: [
      { label: 'Half Cat Rocketry — Mojave Sphinx', url: 'https://www.halfcatrocketry.com/mojave-sphinx' },
      { label: 'The Anti-Gravity Group (Austin Sennott)', url: 'http://www.youtube.com/watch?v=x3Td4fccxgU' },
      { label: 'Derek Honkawa — Mojave Sphinx', url: 'http://www.youtube.com/watch?v=dcqkKIgYF2Y' },
      { label: 'Evolution of Nitrous Liquid Rockets', url: 'http://www.youtube.com/watch?v=7JvXUIdoMZY' },
    ],
  },
  {
    id: 'cubesat',
    code: '5.4',
    shortName: 'Satélite CubeSat 1U/3U',
    title: '5.4 Satélite: Padrão CubeSat 1U / 3U (CDS Rev. 14.1)',
    subtitle: 'Envelope mecânico exato de 100 × 100 × 113,5 mm, arquitetura PC/104, 3 inibidores + pino RBF, ASTM E595, simulação LEO no NASA GMAT e Link Budget UHF.',
    scopeId: 'cap5-cubesat',
    preset3d: 'cubesat',
    plateImage: GENERATED_PLATES.aerospaceSuite,
    plateCaption: 'Prancha 5.4 — Nanosatélite CubeSat 1U com trilhos anodizados duros, células solares GaAs e antenas desdobráveis.',
    primarySource: {
      label: 'UFSM — Simulação Orbital GMAT & Missão ITASAT-1',
      url: 'http://www.youtube.com/watch?v=eGOKogswLtk',
    },
    visualStandard: 'Trilhos estruturais em alumínio 6061/7075 anodizado duro (evita solda a frio no dispensador), células solares nas faces externas e marcação gravada dos eixos +X, +Y, +Z.',
    legalNote: 'Obedecer rigorosamente à CubeSat Design Specification Rev. 14.1 (Cal Poly), desgaseificação ASTM E595 (TML ≤ 1,0%, CVCM ≤ 0,1%) e licenciamento de espectro RF junto à ITU/IARU/ANATEL já na Fase 1.',
    keySpecs: [
      { label: 'Envelope 1U / 3U', value: '100 × 100 × 113,5 mm (≤ 2 kg) / 340,5 mm (≤ 6 kg)' },
      { label: 'Inibidores / Atrasos', value: '3 switches + RBF · 30 min deploy · 45 min RF' },
      { label: 'Órbita LEO 500 km', value: 'v = 7,617 km/s · T = 94,6 min (~35 min eclipse)' },
      { label: 'Link Budget UHF 437 MHz', value: 'FSPL = 149,82 dB · Margem +9,18 dB (> +6 dB)' },
    ],
    team: [
      { area: 'Sistemas & Missão', role: 'Gerente de Missão', responsibilities: 'ConOps, orçamentos de Massa/Potência/RF e coordenação de licenças ITU/ANATEL' },
      { area: 'Estrutura & Térmico', role: 'Eng. Mecânico Espacial', responsibilities: 'Chassi CDS 14.1, análise modal/vibração NASA GEVS e balanço térmico (-40 a +85 °C)' },
      { area: 'Potência (EPS)', role: 'Eng. de Energia', responsibilities: 'Painéis solares GaAs, MPPT, baterias Li-Ion qualificadas e kill switches' },
      { area: 'Computador (OBC)', role: 'Eng. Software Embarcado', responsibilities: 'Firmware em FreeRTOS / NASA cFS, watchdog de hardware e empacotamento de telemetria' },
      { area: 'Atitude (ADCS)', role: 'Eng. de Controle', responsibilities: 'Magnetômetros, sensores solares, magnetorquers e rodas de reação' },
      { area: 'Comunicações (COMMS)', role: 'Eng. de RF', responsibilities: 'Transceptor UHF/VHF ou Banda S, antena fita metálica e estação SatNOGS' },
      { area: 'Carga Útil (Payload)', role: 'Eng. de Payload', responsibilities: 'Câmera EO, sensor científico ou experimento embarcado da missão' },
    ],
    phases: [
      { phaseNumber: 1, name: 'Definição', deliverable: 'ConOps + Orçamentos + Protocolo ITU/ANATEL', details: 'Redija o Conceito de Operações (ConOps), feche orçamentos de Massa (margem ≥ 20%), Potência (balanço sol/eclipse) e Enlace RF (margem ≥ +6 dB) e protocole o licenciamento de frequência.' },
      { phaseNumber: 2, name: 'Modelagem', deliverable: 'Chassi CDS 14.1 (FreeCAD) + PCBs PC/104 (KiCad)', details: 'Modele estrutura respeitando 113,5 mm no eixo Z, trilhos chanfrados e 3 deployment switches; desenhe a pilha eletrônica padrão PC/104 no KiCad.' },
      { phaseNumber: 3, name: 'Simulação', deliverable: 'NASA GMAT + Vibração GEVS + Térmico', details: 'Simule órbita, tempo de eclipse e decaimento atmosférico no NASA GMAT; valide frequências naturais e vibração aleatória (NASA GEVS) no PrePoMax/CalculiX e casos extremos térmicos.' },
      { phaseNumber: 4, name: 'Compra', deliverable: 'COTS com Herança + Materiais ASTM E595', details: 'Adquira componentes COTS com histórico de voo (STM32/MSP430, transceptores RF, células GaAs) e polímeros/epóxis homologados ASTM E595 (baixa desgaseificação).' },
      { phaseNumber: 5, name: 'Construção', deliverable: 'FlatSat ESD → Modelo de Voo (ISO 8)', details: 'Valide 100% do firmware e protocolos em FlatSat sobre manta ESD; em seguida integre o Flight Model (FM) em sala limpa ISO Classe 8 travando parafusos com epóxi espacial.' },
      { phaseNumber: 6, name: 'Testes', deliverable: 'Fit Check + Shaker 3 Eixos + TVAC + SatNOGS', details: 'Realize Fit Check no dispensador, vibração senoidal/aleatória 3 eixos, ciclagem em câmara termovácuo (TVAC), teste de burn-wire das antenas e comunicação end-to-end com SDR/SatNOGS.' },
    ],
    formulas: [
      { label: 'Mecânica Orbital LEO Circular', expression: 'v = √(μ / r)   |   T = 2π · √(r³ / μ)', notes: 'Com R_E = 6371 km, r = R_E + h e μ = 3,986×10⁵ km³/s².' },
      { label: 'Free Space Path Loss e Margem de Enlace', expression: 'FSPL = 20·log₁₀(d_km) + 20·log₁₀(f_MHz) + 32,45   |   P_rx = P_tx + G_tx + G_rx - FSPL - L_ext', notes: 'Exija Margem = P_rx - Sensibilidade ≥ +6 dB no pior ângulo de elevação (10°).' },
    ],
    solvedExample: {
      title: 'Órbita LEO (500 km) e Link Budget UHF (437 MHz)',
      context: 'Órbita circular h = 500 km (r = 6871 km), downlink UHF 437 MHz a 10° de elevação (d = 1690 km), P_tx = 1 W (+30 dBm), G_tx = 0 dBi, G_rx = +12 dBi (Yagi), perdas L_ext = 5,0 dB e sensibilidade -122 dBm.',
      steps: [
        'Velocidade orbital: v = √(3,986×10⁵ / 6871) = 7,617 km/s.',
        'Período orbital: T = 2π√(6871³ / 3,986×10⁵) = 5677 s = 94,6 min (eclipse ≈ 35 min).',
        'Perda de espaço livre: FSPL = 64,56 + 52,81 + 32,45 = 149,82 dB.',
        'Potência recebida: P_rx = 30 + 0 + 12 - 149,82 - 5 = -112,82 dBm → Margem = +9,18 dB.',
      ],
      conclusion: 'Margem de enlace de +9,18 dB supera com folga o critério mínimo espacial de +6 dB.',
    },
    criticalError: {
      title: 'Erro Crítico — Ignorar 113,5 mm no Eixo Z e Esquecer Licenciamento RF',
      body: 'Usinar um 1U como cubo perfeito de 100 mm inviabiliza o acoplamento no dispensador (norma exige 113,5 mm). Além disso, o licenciamento RF na ITU/IARU/ANATEL leva meses e precisa começar na Fase 1.',
    },
    bomItems: [
      { subsystem: 'Estrutura & Segurança', specification: 'Chassi 1U Al 6061/7075 anodizado duro (100×100×113,5 mm), 3 deployment switches + pino RBF' },
      { subsystem: 'Pilha PC/104', specification: 'EPS (MPPT + Li-Ion), OBC (STM32/MSP430), ADCS (magnetorquers + IMU), COMMS UHF/VHF' },
      { subsystem: 'Geração & RF', specification: 'Células solares GaAs, antena fita metálica com atuador burn-wire e sensores térmicos' },
      { subsystem: 'Estação Terrena', specification: 'Rádio SDR (RTL-SDR/HackRF), antena Yagi 437 MHz, LNA e integração rede SatNOGS' },
    ],
    mediaCodes: {
      img: 'IMG-5.4',
      imgDesc: 'Vista explodida PC/104 no chassi 1U + órbita LEO no NASA GMAT + foto do FlatSat em bancada ESD.',
      vid: 'VID-5.4 (6 min)',
      vidDesc: 'Simulação GMAT → telemetria no FlatSat → integração limpa (3 inibidores + RBF) → burn-wire e TVAC/vibração.',
    },
    references: [
      { label: 'Mark Rober — Satellite TVAC & Vibration Testing', url: 'http://www.youtube.com/watch?v=6KcV1C1Ui5s' },
      { label: 'UFSM — NASA GMAT & ITASAT-1', url: 'http://www.youtube.com/watch?v=eGOKogswLtk' },
      { label: 'NovAtel — CubeSat GNSS Architecture', url: 'http://www.youtube.com/watch?v=3gRqdP0g3uo' },
    ],
  },
  {
    id: 'moto',
    code: '5.5',
    shortName: 'Motocicleta Esportiva',
    title: '5.5 Motocicleta Esportiva (Combustão ou Elétrica / MotoStudent)',
    subtitle: 'Geometria de dirigibilidade (rake/trail/anti-squat), chassi treliçado em aço 4130, análise FEA sob frenagem stoppie (1,23g) e alinhamento em gabarito < 0,2°.',
    scopeId: 'cap5-moto',
    preset3d: 'motorcycle',
    primarySource: {
      label: 'SolidWorks Trellis Frame & Motorcycle Chassis Engineering',
      url: 'http://www.youtube.com/watch?v=goQ73bv1n5c',
    },
    visualStandard: 'Carenagem aerodinâmica limpa deixando parte do chassi treliçado (trellis) ou perimetral visível, integrando o triângulo ergonômico pedaleira–banco–guidão.',
    legalNote: 'Protótipos de pista fechada seguem o regulamento MotoStudent (Petrol/Electric). Para uso em via pública no Brasil, exige-se homologação artesanal CAT/CCT junto à SENATRAN/INMETRO.',
    keySpecs: [
      { label: 'Rake (ε) / Trail (c)', value: '23°–25° (ref. 24°) / 90–105 mm (ref. 102,9 mm)' },
      { label: 'Entre-eixos / Balanço', value: '1350–1430 mm (ref. 1380 mm) · 50/50 a 52/48' },
      { label: 'Limite Stoppie (FEA)', value: '1,23g na coluna de direção + 3g impacto' },
      { label: 'Tolerância de Gabarito', value: 'Coaxialidade coluna/balança < 0,2° · Sag 30%' },
    ],
    team: [
      { area: 'Dinâmica & Chassi', role: 'Eng. de Chassi', responsibilities: 'Geometria rake/trail, balanço de rigidez torcional vs. lateral e projeto da balança' },
      { area: 'Suspensão & Freios', role: 'Eng. de Suspensão', responsibilities: 'Garfo invertido, link progressivo traseiro, pinças radiais e flexíveis aeroquip' },
      { area: 'Powertrain', role: 'Eng. de Propulsão', responsibilities: 'Motor térmico/ECU (Petrol) ou motor síncrono + inversor + pack Li-Ion (Electric)' },
      { area: 'Carenagem & Ergonomia', role: 'Designer / Aero', responsibilities: 'Redução de C_d·A em CFD e ajuste do triângulo ergonômico do piloto' },
      { area: 'Manufatura & Testes', role: 'Técnico / Piloto', responsibilities: 'Gabarito de alinhamento, notching, soldagem TIG, dinamômetro e testes dinâmicos' },
    ],
    phases: [
      { phaseNumber: 1, name: 'Definição', deliverable: 'Geometria Dinâmica & Distribuição de Massa', details: 'Defina rake ε ∈ [23°; 25°], trail c ∈ [90; 105] mm, entre-eixos L ∈ [1350; 1430] mm, distribuição 50/50–52/48 e linha de corrente para anti-squat ideal.' },
      { phaseNumber: 2, name: 'Modelagem', deliverable: '3D Sketch Trellis + Carenagem + Folgas', details: 'Construa esqueleto tubular 3D no FreeCAD/SolidWorks/Inventor, mesas CNC e superfícies de carenagem verificando folgas totais de esterçamento e curso máximo do garfo.' },
      { phaseNumber: 3, name: 'Simulação', deliverable: 'FEA 3 Casos Críticos + CFD Baixo Arrasto', details: 'Execute FEA para frenagem dianteira (1,2–1,4g), impacto vertical (3g) e carga lateral a 50° de inclinação (evitando excesso de rigidez lateral que causa chatter); otimize C_d·A em CFD.' },
      { phaseNumber: 4, name: 'Compra', deliverable: 'Tubos 4130 + Al 6061/7075 + Ciclística', details: 'Tubos aço 4130, tarugos Al 6061/7075 para mesas CNC, garfo invertido, monoamortecedor, discos flutuantes, pinças radiais, relação e powertrain.' },
      { phaseNumber: 5, name: 'Construção', deliverable: 'Gabarito < 0,2° + Notching + TIG + Mesas CNC', details: 'Construa gabarito rígido travando coluna de direção e pivô da balança (< 0,2°), execute tube notching, ponteamento simétrico, soldagem TIG, mesas CNC e linhas de freio aeroquip.' },
      { phaseNumber: 6, name: 'Testes', deliverable: 'Laser + Sag 30% + Dinamômetro + Pista', details: 'Faça alinhamento a laser das rodas, ajuste de sag dinâmico (≈ 30% do curso com piloto), calibração em dinamômetro e pista (frenagem reta, slalom, verificação de weave/wobble).' },
    ],
    formulas: [
      { label: 'Equação Exata do Trail', expression: 'Trail = (R_w · sin(ε) - d) / cos(ε)', notes: 'Controla estabilidade em reta versus agilidade de entrada em curva (faixa esportiva: 90–105 mm).' },
      { label: 'Limite Teórico de Frenagem (Stoppie)', expression: '(a_x / g)_stoppie = L_f / h_CG', notes: 'Define a desaceleração máxima que ergue a roda traseira e o carregamento de pico na coluna de direção.' },
    ],
    solvedExample: {
      title: 'Cálculo de Trail e Limite de Frenagem (Stoppie)',
      context: 'Roda dianteira R_w = 300 mm, rake ε = 24°, offset das mesas d = 28 mm, entre-eixos L = 1380 mm, 52% de peso dianteiro (L_f = 0,48·L = 662,4 mm do CG ao eixo dianteiro) e h_CG = 540 mm.',
      steps: [
        'Numerador do Trail: 300 × sin(24°) - 28 = 122,02 - 28 = 94,02 mm.',
        'Trail = 94,02 / cos(24°) = 94,02 / 0,9135 = 102,9 mm (dentro da faixa esportiva 90–105 mm).',
        'Limite de stoppie: (a_x / g)_stoppie = 662,4 / 540 = 1,23g.',
      ],
      conclusion: 'Geometria esportiva equilibrada (102,9 mm) com carregamento estrutural de projeto definido em 1,23g de frenagem.',
    },
    criticalError: {
      title: 'Erro Crítico — Soldar sem Gabarito Rígido e Superdimensionar Rigidez Lateral',
      body: 'Empenamento térmico na coluna de direção gera moto desalinhada e instável. Em motos esportivas, a rigidez torcional deve ser alta, mas rigidez lateral excessiva impede o chassi de absorver irregularidades a 50° de inclinação, causando chatter.',
    },
    bomItems: [
      { subsystem: 'Chassi & Direção', specification: 'Tubos aço SAE 4130 (treliça) + tarugos Al 6061/7075 para mesas CNC e rolamentos cônicos' },
      { subsystem: 'Suspensão & Freios', specification: 'Garfo invertido, monoamortecedor traseiro, rodas, discos flutuantes, pinças radiais e aeroquip' },
      { subsystem: 'Propulsão', specification: 'Motor térmico + ECU (Petrol) ou motor síncrono + inversor + pack Li-Ion (Electric), transmissão' },
      { subsystem: 'Carenagem', specification: 'Fibra de vidro/carbono laminada, bolha acrílica e subquadro traseiro leve' },
    ],
    mediaCodes: {
      img: 'IMG-5.5',
      imgDesc: 'Perfil técnico com vetores de rake (24°), trail (102,9 mm), CG e anti-squat + mapa Von Mises a 1,23g.',
      vid: 'VID-5.5 (6 min)',
      vidDesc: 'CAD + FEA → entalhe/solda no gabarito → sag 30% e dinamômetro → pista (externa + câmera no garfo).',
    },
    references: [
      { label: 'SolidWorks Trellis Frame', url: 'http://www.youtube.com/watch?v=goQ73bv1n5c' },
      { label: 'Inventor Motorcycle Frame Tutorial', url: 'http://www.youtube.com/watch?v=G6679sLorJA' },
      { label: 'FreeCAD Scrambler Frame', url: 'http://www.youtube.com/watch?v=AwDLbiVIxmE' },
      { label: 'Building My First Motorcycle Frame', url: 'http://www.youtube.com/watch?v=pX8ELH9nAYQ' },
    ],
  },
];
