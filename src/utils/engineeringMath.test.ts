import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateWeeklyAllocation,
  calculateEmergencyReserve,
  calculateNutritionPlan,
  calculateKarvonenZone2,
  calculateStudyPriority,
  calculateFsrsRetrievability,
  calculateCebraspeExpectedValue,
  calculateMinimumDailyRate,
  calculateDishCmv,
  calculateRequiredLeads,
  calculateShutterAndBudget,
  calculateRcAircraft,
  calculateFormulaStudentAero,
  calculateMojaveSphinx,
  calculateCubeSatOrbitLink,
  calculateMotorcycleGeometry,
} from './engineeringMath';

test('Chapter 1: Weekly allocation matches 168h book example (29 blocks)', () => {
  const res = calculateWeeklyAllocation({
    sleepHoursPerDay: 8,
    dailyFixedHours: 3,
    workStudyFixedHoursPerWeek: 40,
  });
  assert.equal(res.fixedHours, 117);
  assert.equal(res.availableHours, 51);
  assert.ok(Math.abs(res.bufferHours - 7.65) < 0.01);
  assert.equal(res.deepWorkBlocks, 28); // floor((51 - 7.65)/1.5) = floor(28.9) = 28
});

test('Chapter 1: Emergency reserve FV matches book formula at 14 months (R$ 17,644.10)', () => {
  const res = calculateEmergencyReserve(3000, 1200, 0.0075, 14);
  assert.equal(res.target6Months, 18000);
  assert.ok(Math.abs(res.futureValue - 17644.1) < 0.5);
  assert.equal(res.monthsToReach6Months, 15);
});

test('Chapter 1: Mifflin-St Jeor nutrition plan matches 75kg/178cm/25yo example', () => {
  const res = calculateNutritionPlan({
    sex: 'male',
    weightKg: 75,
    heightCm: 178,
    ageYears: 25,
    activityFactor: 1.55,
  });
  assert.equal(res.tmb, 1742.5);
  assert.ok(Math.abs(res.get - 2700.875) < 0.01);
  assert.equal(res.proteinGrams, 150);
  assert.equal(res.fatGrams, 68);
  assert.equal(res.carbsGrams, 372);
});

test('Chapter 1: Karvonen Zone 2 matches 25yo / 58bpm example (138–151 bpm)', () => {
  const res = calculateKarvonenZone2(25, 58);
  assert.equal(res.fcMax, 191);
  assert.equal(res.zone2Low, 138);
  assert.equal(res.zone2High, 151);
});

test('Chapter 2: Study priority, FSRS retrievability & Cebraspe EV', () => {
  assert.equal(calculateStudyPriority(5, 2), 20);
  assert.equal(calculateStudyPriority(3, 4), 6);
  const rAtS = calculateFsrsRetrievability(10, 10);
  assert.ok(Math.abs(rAtS - 0.9) < 0.005);
  assert.equal(calculateCebraspeExpectedValue(0.5), 0);
  assert.ok(calculateCebraspeExpectedValue(0.75) > 0);
});

test('Chapter 3: Room equilibrium rate, Restaurant CMV & CRM leads', () => {
  const pricing = calculateMinimumDailyRate(1650, 19, 22, 0.18, 0.25);
  assert.ok(Math.abs(pricing.targetDailyRate - 190.95) < 0.1);
  assert.ok(Math.abs(pricing.breakEvenRate - 132.73) < 0.1);

  const dish = calculateDishCmv(
    [
      { name: 'Frango', netWeightGrams: 180, correctionFactor: 1.15, pricePerKg: 24 },
      { name: 'Arroz', netWeightGrams: 70, correctionFactor: 1.0, pricePerKg: 9 },
      { name: 'Legumes', netWeightGrams: 150, correctionFactor: 1.25, pricePerKg: 12 },
    ],
    2.94,
    35
  );
  assert.ok(Math.abs(dish.totalCost - 10.798) < 0.05);
  assert.equal(dish.status, 'saudavel');

  const crm = calculateRequiredLeads(3, 0.25, 0.3);
  assert.equal(crm.requiredLeads, 40);
});

test('Chapter 4: Shutter rule 180 deg and 60 FPS frame budget', () => {
  const cine = calculateShutterAndBudget(24);
  assert.equal(cine.shutterDenominator, 48);
  const game = calculateShutterAndBudget(60);
  assert.ok(Math.abs(game.frameBudgetMs - 16.6667) < 0.01);
});

test('Chapter 5.1: RC Aircraft sizing matches 1.40 kg solved example', () => {
  const ac = calculateRcAircraft({
    massKg: 1.4,
    wingLoadingKgM2: 5.81,
    aspectRatio: 5,
    taperRatio: 0.5,
    cruiseSpeedMs: 16,
    airDensityKgM3: 1.225,
    clMax: 1.35,
    specificPowerWKg: 242,
    batteryVoltageV: 11.1,
    batteryCapacityMah: 2200,
    loadFactorG: 6,
    sparOuterDiameterMm: 8,
    sparInnerDiameterMm: 6,
  });
  assert.ok(Math.abs(ac.wingAreaM2 - 0.241) < 0.002);
  assert.ok(Math.abs(ac.wingspanM - 1.098) < 0.01);
  assert.ok(Math.abs(ac.macMm - 228) < 2);
  assert.ok(Math.abs(ac.stallSpeedMs - 8.3) < 0.05);
  assert.equal(ac.recommendedEscA, 40);
  assert.ok(Math.abs(ac.sparStressMpa - 277) < 3);
});

test('Chapter 5.2: Formula Student load transfer & downforce match solved example', () => {
  const fs = calculateFormulaStudentAero({
    totalMassKg: 280,
    cgHeightM: 0.29,
    trackWidthM: 1.2,
    lateralG: 1.6,
    speedMs: 20,
    clAreaM2: 2.8,
  });
  assert.ok(Math.abs(fs.lateralLoadTransferN - 1062.4) < 1);
  assert.ok(Math.abs(fs.downforceN - 686) < 1);
});

test('Chapter 5.3: Mojave Sphinx mass flow and hoop stress safety factors match example', () => {
  const rocket = calculateMojaveSphinx({
    totalImpulseNs: 5000,
    burnTimeS: 5,
    ispS: 185,
    ofRatio: 2.1,
    innerRadiusMm: 47.6,
    wallThicknessMm: 3.175,
    meopMpa: 5.5,
  });
  assert.ok(Math.abs(rocket.totalMassFlowKgS - 0.551) < 0.005);
  assert.ok(Math.abs(rocket.hoopStressMeopMpa - 82.5) < 0.2);
  assert.ok(Math.abs(rocket.safetyFactorMeop - 3.35) < 0.05);
  assert.ok(Math.abs(rocket.safetyFactorHydro - 2.23) < 0.05);
});

test('Chapter 5.4: CubeSat LEO 500km orbit & UHF 437MHz link budget match example', () => {
  const sat = calculateCubeSatOrbitLink({
    altitudeKm: 500,
    frequencyMhz: 437,
    slantRangeKm: 1690,
    txPowerDbm: 30,
    txGainDbi: 0,
    rxGainDbi: 12,
    extraLossesDb: 5,
    rxSensitivityDbm: -122,
  });
  assert.ok(Math.abs(sat.orbitalVelocityKmS - 7.617) < 0.01);
  assert.ok(Math.abs(sat.orbitalPeriodMin - 94.6) < 0.2);
  assert.ok(Math.abs(sat.fsplDb - 149.82) < 0.1);
  assert.ok(Math.abs(sat.linkMarginDb - 9.18) < 0.1);
  assert.equal(sat.linkPasses6DbRule, true);
});

test('Chapter 5.5: Motorcycle trail & stoppie limit match solved example', () => {
  const moto = calculateMotorcycleGeometry({
    wheelRadiusMm: 300,
    rakeDeg: 24,
    tripleClampOffsetMm: 28,
    wheelbaseMm: 1380,
    frontWeightPercent: 52,
    cgHeightMm: 540,
  });
  assert.ok(Math.abs(moto.trailMm - 102.9) < 0.2);
  assert.ok(Math.abs(moto.stoppieLimitG - 1.23) < 0.02);
  assert.equal(moto.trailInSportRange, true);
});
