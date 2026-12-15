// Pure mathematical & engineering calculations decoupled from React UI.
// Covers Chapters 1 through 5 of the Advanced Technical Guide.

export interface WeeklyAllocationInput {
  sleepHoursPerDay: number;
  dailyFixedHours: number; // hygiene, meals, commute
  workStudyFixedHoursPerWeek: number;
  bufferRatio?: number; // default 0.15
  blockLengthHours?: number; // default 1.5
}

export interface WeeklyAllocationResult {
  totalWeekHours: number;
  fixedHours: number;
  availableHours: number;
  bufferHours: number;
  netAllocatableHours: number;
  deepWorkBlocks: number;
}

export function calculateWeeklyAllocation(input: WeeklyAllocationInput): WeeklyAllocationResult {
  const totalWeekHours = 168;
  const bufferRatio = input.bufferRatio ?? 0.15;
  const blockLengthHours = input.blockLengthHours ?? 1.5;
  const fixedHours =
    input.sleepHoursPerDay * 7 +
    input.dailyFixedHours * 7 +
    input.workStudyFixedHoursPerWeek;
  const availableHours = Math.max(0, totalWeekHours - fixedHours);
  const bufferHours = availableHours * bufferRatio;
  const netAllocatableHours = Math.max(0, availableHours - bufferHours);
  const deepWorkBlocks = Math.floor(netAllocatableHours / blockLengthHours);

  return {
    totalWeekHours,
    fixedHours,
    availableHours,
    bufferHours,
    netAllocatableHours,
    deepWorkBlocks,
  };
}

export interface ReserveProjectionResult {
  target6Months: number;
  target12Months: number;
  futureValue: number;
  monthsToReach6Months: number;
}

export function calculateEmergencyReserve(
  essentialFixedMonthly: number,
  monthlyContribution: number,
  monthlyRateDecimal: number,
  months: number
): ReserveProjectionResult {
  const target6Months = essentialFixedMonthly * 6;
  const target12Months = essentialFixedMonthly * 12;
  const futureValue =
    monthlyRateDecimal === 0
      ? monthlyContribution * months
      : monthlyContribution * ((Math.pow(1 + monthlyRateDecimal, months) - 1) / monthlyRateDecimal);

  let monthsToReach6Months = 0;
  if (monthlyContribution > 0 && target6Months > 0) {
    if (monthlyRateDecimal === 0) {
      monthsToReach6Months = Math.ceil(target6Months / monthlyContribution);
    } else {
      const inner = 1 + (target6Months * monthlyRateDecimal) / monthlyContribution;
      monthsToReach6Months = Math.ceil(Math.log(inner) / Math.log(1 + monthlyRateDecimal));
    }
  }

  return {
    target6Months,
    target12Months,
    futureValue,
    monthsToReach6Months,
  };
}

export interface NutritionInput {
  sex: 'male' | 'female';
  weightKg: number;
  heightCm: number;
  ageYears: number;
  activityFactor: number; // NAF
  proteinPerKg?: number;
  fatPerKg?: number;
}

export interface NutritionResult {
  tmb: number;
  get: number;
  proteinGrams: number;
  proteinKcal: number;
  fatGrams: number;
  fatKcal: number;
  carbsGrams: number;
  carbsKcal: number;
}

export function calculateNutritionPlan(input: NutritionInput): NutritionResult {
  const base = 10 * input.weightKg + 6.25 * input.heightCm - 5 * input.ageYears;
  const tmb = input.sex === 'male' ? base + 5 : base - 161;
  const get = tmb * input.activityFactor;
  const proteinGrams = Math.round(input.weightKg * (input.proteinPerKg ?? 2.0));
  const proteinKcal = proteinGrams * 4;
  const fatGrams = Math.round(input.weightKg * (input.fatPerKg ?? 0.9));
  const fatKcal = fatGrams * 9;
  const carbsKcal = Math.max(0, get - proteinKcal - fatKcal);
  const carbsGrams = Math.round(carbsKcal / 4);

  return {
    tmb,
    get,
    proteinGrams,
    proteinKcal,
    fatGrams,
    fatKcal,
    carbsGrams,
    carbsKcal,
  };
}

export interface Zone2Result {
  fcMax: number;
  fcReserve: number;
  zone2Low: number;
  zone2High: number;
}

export function calculateKarvonenZone2(ageYears: number, restingHr: number): Zone2Result {
  const fcMax = Math.round(208 - 0.7 * ageYears);
  const fcReserve = Math.max(0, fcMax - restingHr);
  const zone2Low = Math.round(restingHr + 0.6 * fcReserve);
  const zone2High = Math.round(restingHr + 0.7 * fcReserve);
  return { fcMax, fcReserve, zone2Low, zone2High };
}

// Chapter 2: Study & FSRS
export function calculateStudyPriority(incidence: number, mastery: number): number {
  return incidence * (6 - mastery);
}

export function calculateFsrsRetrievability(daysElapsed: number, stabilityDays: number): number {
  if (stabilityDays <= 0) return 0;
  return Math.pow(1 + (19 / 81) * (daysElapsed / stabilityDays), -0.5);
}

export function calculateCebraspeExpectedValue(probabilityCorrect: number): number {
  return 2 * probabilityCorrect - 1;
}

// Chapter 3: Business & Cost Centers
export interface RoomPricingResult {
  breakEvenRate: number;
  targetDailyRate: number;
  fixedCostPerNight: number;
}

export function calculateMinimumDailyRate(
  monthlyFixedCost: number,
  expectedOccupiedNights: number,
  variableCostPerNight: number,
  taxAndPlatformFeeRate: number,
  targetNetMarginRate: number
): RoomPricingResult {
  const nights = Math.max(1, expectedOccupiedNights);
  const fixedCostPerNight = monthlyFixedCost / nights;
  const baseUnitCost = fixedCostPerNight + variableCostPerNight;
  const denomBreakEven = Math.max(0.05, 1 - taxAndPlatformFeeRate);
  const denomTarget = Math.max(0.05, 1 - taxAndPlatformFeeRate - targetNetMarginRate);
  return {
    fixedCostPerNight,
    breakEvenRate: baseUnitCost / denomBreakEven,
    targetDailyRate: baseUnitCost / denomTarget,
  };
}

export interface DishIngredient {
  name: string;
  netWeightGrams: number;
  correctionFactor: number;
  pricePerKg: number;
}

export interface DishCmvResult {
  totalCost: number;
  cmvPercent: number;
  grossMarginValue: number;
  status: 'saudavel' | 'atencao' | 'critico';
}

export function calculateDishCmv(
  ingredients: DishIngredient[],
  extraSeasoningCost: number,
  salePrice: number
): DishCmvResult {
  const ingredientsCost = ingredients.reduce((acc, item) => {
    const grossGrams = item.netWeightGrams * item.correctionFactor;
    return acc + (grossGrams / 1000) * item.pricePerKg;
  }, 0);
  const totalCost = ingredientsCost + extraSeasoningCost;
  const cmvPercent = salePrice > 0 ? (totalCost / salePrice) * 100 : 0;
  const grossMarginValue = salePrice - totalCost;
  let status: 'saudavel' | 'atencao' | 'critico' = 'saudavel';
  if (cmvPercent > 35) status = 'critico';
  else if (cmvPercent < 24 || cmvPercent > 33) status = 'atencao';

  return { totalCost, cmvPercent, grossMarginValue, status };
}

export function calculateRequiredLeads(
  targetContracts: number,
  leadToProposalRate: number,
  proposalToCloseRate: number
): { globalConversion: number; requiredLeads: number } {
  const globalConversion = leadToProposalRate * proposalToCloseRate;
  const requiredLeads = globalConversion > 0 ? Math.ceil(targetContracts / globalConversion) : 0;
  return { globalConversion, requiredLeads };
}

// Chapter 4: Arts, Animation & Cinema
export function calculateBallisticHeight(y0: number, v0y: number, t: number, g = 9.81): number {
  return Math.max(0, y0 + v0y * t - 0.5 * g * t * t);
}

export function calculateShutterAndBudget(fps: number): {
  shutterDenominator: number;
  frameBudgetMs: number;
} {
  const safeFps = Math.max(1, fps);
  return {
    shutterDenominator: Math.round(safeFps * 2),
    frameBudgetMs: 1000 / safeFps,
  };
}

// Chapter 5.1: RC Aircraft / UAV
export interface AircraftInput {
  massKg: number;
  wingLoadingKgM2: number;
  aspectRatio: number;
  taperRatio: number;
  cruiseSpeedMs: number;
  airDensityKgM3: number;
  clMax: number;
  specificPowerWKg: number;
  batteryVoltageV: number;
  batteryCapacityMah: number;
  loadFactorG: number;
  sparOuterDiameterMm: number;
  sparInnerDiameterMm: number;
}

export interface AircraftResult {
  weightN: number;
  wingAreaM2: number;
  wingspanM: number;
  rootChordMm: number;
  tipChordMm: number;
  macMm: number;
  cgFromMacLeMm: number;
  dynamicPressurePa: number;
  clCruise: number;
  stallSpeedMs: number;
  approachSpeedMs: number;
  motorPowerW: number;
  currentA: number;
  minBatteryC: number;
  recommendedEscA: number;
  rootBendingMomentNm: number;
  sparStressMpa: number;
  sparSafetyFactor: number;
}

export function calculateRcAircraft(input: AircraftInput): AircraftResult {
  const g = 9.81;
  const weightN = input.massKg * g;
  const wingAreaM2 = input.massKg / input.wingLoadingKgM2;
  const wingspanM = Math.sqrt(input.aspectRatio * wingAreaM2);
  const rootChordM = (2 * wingAreaM2) / (wingspanM * (1 + input.taperRatio));
  const tipChordM = rootChordM * input.taperRatio;
  const lambda = input.taperRatio;
  const macM = ((2 / 3) * rootChordM * (1 + lambda + lambda * lambda)) / (1 + lambda);
  const cgFromMacLeMm = 0.25 * macM * 1000;
  const dynamicPressurePa = 0.5 * input.airDensityKgM3 * input.cruiseSpeedMs * input.cruiseSpeedMs;
  const clCruise = weightN / (dynamicPressurePa * wingAreaM2);
  const stallSpeedMs = Math.sqrt((2 * weightN) / (input.airDensityKgM3 * wingAreaM2 * input.clMax));
  const approachSpeedMs = 1.2 * stallSpeedMs;
  const motorPowerW = input.massKg * input.specificPowerWKg;
  const currentA = motorPowerW / input.batteryVoltageV;
  const capacityAh = input.batteryCapacityMah / 1000;
  const minBatteryC = capacityAh > 0 ? currentA / capacityAh : 0;
  const recommendedEscA = Math.ceil((currentA * 1.2) / 5) * 5;

  const semiWingForceN = (input.loadFactorG * weightN) / 2;
  const yCpM = 0.42 * (wingspanM / 2);
  const rootBendingMomentNm = semiWingForceN * yCpM;
  const dOuterM = input.sparOuterDiameterMm / 1000;
  const dInnerM = Math.min(input.sparInnerDiameterMm, input.sparOuterDiameterMm - 0.5) / 1000;
  const inertiaM4 = (Math.PI / 64) * (Math.pow(dOuterM, 4) - Math.pow(dInnerM, 4));
  const sparStressPa = (rootBendingMomentNm * (dOuterM / 2)) / inertiaM4;
  const sparStressMpa = sparStressPa / 1e6;
  // Typical pultruded carbon fiber tensile/bending strength ~1000 MPa
  const sparSafetyFactor = sparStressMpa > 0 ? 1000 / sparStressMpa : 0;

  return {
    weightN,
    wingAreaM2,
    wingspanM,
    rootChordMm: rootChordM * 1000,
    tipChordMm: tipChordM * 1000,
    macMm: macM * 1000,
    cgFromMacLeMm,
    dynamicPressurePa,
    clCruise,
    stallSpeedMs,
    approachSpeedMs,
    motorPowerW,
    currentA,
    minBatteryC,
    recommendedEscA,
    rootBendingMomentNm,
    sparStressMpa,
    sparSafetyFactor,
  };
}

// Chapter 5.2: Formula Student / F1
export interface FormulaStudentInput {
  totalMassKg: number;
  cgHeightM: number;
  trackWidthM: number;
  lateralG: number;
  speedMs: number;
  clAreaM2: number;
  airDensityKgM3?: number;
}

export interface FormulaStudentResult {
  lateralLoadTransferN: number;
  lateralLoadTransferKgf: number;
  downforceN: number;
  downforceKgf: number;
  downforceWeightPercent: number;
  speedKmh: number;
}

export function calculateFormulaStudentAero(input: FormulaStudentInput): FormulaStudentResult {
  const g = 9.81;
  const rho = input.airDensityKgM3 ?? 1.225;
  const ay = input.lateralG * g;
  const lateralLoadTransferN = (input.totalMassKg * ay * input.cgHeightM) / input.trackWidthM;
  const downforceN = 0.5 * rho * input.speedMs * input.speedMs * input.clAreaM2;
  const staticWeightN = input.totalMassKg * g;

  return {
    lateralLoadTransferN,
    lateralLoadTransferKgf: lateralLoadTransferN / g,
    downforceN,
    downforceKgf: downforceN / g,
    downforceWeightPercent: (downforceN / staticWeightN) * 100,
    speedKmh: input.speedMs * 3.6,
  };
}

// Chapter 5.3: Mojave Sphinx Liquid Rocket
export interface RocketInput {
  totalImpulseNs: number;
  burnTimeS: number;
  ispS: number;
  ofRatio: number;
  innerRadiusMm: number;
  wallThicknessMm: number;
  meopMpa: number;
  yieldStrengthMpa?: number; // Al 6061-T6 = 276 MPa
}

export interface RocketResult {
  avgThrustN: number;
  totalMassFlowKgS: number;
  fuelMassFlowKgS: number;
  oxidizerMassFlowKgS: number;
  hydroPressureMpa: number;
  hoopStressMeopMpa: number;
  safetyFactorMeop: number;
  safetyFactorHydro: number;
}

export function calculateMojaveSphinx(input: RocketInput): RocketResult {
  const g0 = 9.81;
  const yieldStrengthMpa = input.yieldStrengthMpa ?? 276;
  const avgThrustN = input.totalImpulseNs / input.burnTimeS;
  const totalMassFlowKgS = avgThrustN / (input.ispS * g0);
  const fuelMassFlowKgS = totalMassFlowKgS / (1 + input.ofRatio);
  const oxidizerMassFlowKgS = totalMassFlowKgS - fuelMassFlowKgS;
  const hydroPressureMpa = 1.5 * input.meopMpa;
  const hoopStressMeopMpa = (input.meopMpa * input.innerRadiusMm) / input.wallThicknessMm;
  const hoopStressHydroMpa = (hydroPressureMpa * input.innerRadiusMm) / input.wallThicknessMm;

  return {
    avgThrustN,
    totalMassFlowKgS,
    fuelMassFlowKgS,
    oxidizerMassFlowKgS,
    hydroPressureMpa,
    hoopStressMeopMpa,
    safetyFactorMeop: yieldStrengthMpa / hoopStressMeopMpa,
    safetyFactorHydro: yieldStrengthMpa / hoopStressHydroMpa,
  };
}

// Chapter 5.4: CubeSat 1U/3U
export interface CubeSatInput {
  altitudeKm: number;
  frequencyMhz: number;
  slantRangeKm: number;
  txPowerDbm: number;
  txGainDbi: number;
  rxGainDbi: number;
  extraLossesDb: number;
  rxSensitivityDbm: number;
}

export interface CubeSatResult {
  orbitalVelocityKmS: number;
  orbitalPeriodMin: number;
  fsplDb: number;
  receivedPowerDbm: number;
  linkMarginDb: number;
  linkPasses6DbRule: boolean;
}

export function calculateCubeSatOrbitLink(input: CubeSatInput): CubeSatResult {
  const earthRadiusKm = 6371;
  const mu = 3.986e5; // km^3 / s^2
  const rKm = earthRadiusKm + input.altitudeKm;
  const orbitalVelocityKmS = Math.sqrt(mu / rKm);
  const orbitalPeriodS = 2 * Math.PI * Math.sqrt(Math.pow(rKm, 3) / mu);
  const orbitalPeriodMin = orbitalPeriodS / 60;

  const fsplDb =
    20 * Math.log10(input.slantRangeKm) +
    20 * Math.log10(input.frequencyMhz) +
    32.45;
  const receivedPowerDbm =
    input.txPowerDbm + input.txGainDbi + input.rxGainDbi - fsplDb - input.extraLossesDb;
  const linkMarginDb = receivedPowerDbm - input.rxSensitivityDbm;

  return {
    orbitalVelocityKmS,
    orbitalPeriodMin,
    fsplDb,
    receivedPowerDbm,
    linkMarginDb,
    linkPasses6DbRule: linkMarginDb >= 6.0,
  };
}

// Chapter 5.5: Sport Motorcycle
export interface MotorcycleInput {
  wheelRadiusMm: number;
  rakeDeg: number;
  tripleClampOffsetMm: number;
  wheelbaseMm: number;
  frontWeightPercent: number; // e.g. 52 -> L_f = (1 - 0.52) * L
  cgHeightMm: number;
}

export interface MotorcycleResult {
  trailMm: number;
  cgToFrontAxleMm: number;
  stoppieLimitG: number;
  trailInSportRange: boolean;
}

export function calculateMotorcycleGeometry(input: MotorcycleInput): MotorcycleResult {
  const rakeRad = (input.rakeDeg * Math.PI) / 180;
  const trailMm =
    (input.wheelRadiusMm * Math.sin(rakeRad) - input.tripleClampOffsetMm) / Math.cos(rakeRad);
  const cgToFrontAxleMm = (1 - input.frontWeightPercent / 100) * input.wheelbaseMm;
  const stoppieLimitG = cgToFrontAxleMm / input.cgHeightMm;

  return {
    trailMm,
    cgToFrontAxleMm,
    stoppieLimitG,
    trailInSportRange: trailMm >= 90 && trailMm <= 105,
  };
}
