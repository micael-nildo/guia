import React, { useMemo, useState } from 'react';
import {
  calculateCubeSatOrbitLink,
  calculateFormulaStudentAero,
  calculateMojaveSphinx,
  calculateMotorcycleGeometry,
  calculateRcAircraft,
} from '../../utils/engineeringMath';
import { VehicleId } from '../../data/vehiclesData';

interface ParamSliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  unit: string;
  onChange: (val: number) => void;
}

const ParamSlider: React.FC<ParamSliderProps> = ({
  id,
  label,
  value,
  min,
  max,
  step,
  unit,
  onChange,
}) => (
  <div>
    <div className="flex items-center justify-between text-xs">
      <label htmlFor={id} className="font-medium text-[#334155] dark:text-[#CBD5E1]">
        {label}
      </label>
      <span className="font-mono font-semibold text-[#12263A] tabular-nums dark:text-[#F1F5F9]">
        {value} {unit}
      </span>
    </div>
    <input
      id={id}
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="mt-1.5 h-1.5 w-full accent-[#1E5F8A]"
    />
  </div>
);

const MetricBox: React.FC<{ label: string; value: string; tone?: 'default' | 'ok' | 'alert' | 'accent' }> = ({
  label,
  value,
  tone = 'default',
}) => {
  const color =
    tone === 'ok'
      ? 'text-[#1B6B46] dark:text-[#34D399]'
      : tone === 'alert'
      ? 'text-[#A61C1C] dark:text-[#F87171]'
      : tone === 'accent'
      ? 'text-[#1E5F8A] dark:text-[#60A5FA]'
      : 'text-[#12263A] dark:text-[#F1F5F9]';

  return (
    <div className="rounded-lg border border-[#EAE7DF] bg-[#FFFFFF] p-3.5 dark:border-[#253349] dark:bg-[#162033]">
      <p className="text-[11px] text-[#64748B] dark:text-[#94A3B8]">{label}</p>
      <p className={`mt-1 font-mono text-base font-semibold tabular-nums ${color}`}>{value}</p>
    </div>
  );
};

export const VehicleSimulator: React.FC<{ vehicleId: VehicleId }> = ({ vehicleId }) => {
  // 5.1 Aircraft
  const [acMass, setAcMass] = useState(1.4);
  const [acWs, setAcWs] = useState(5.81);
  const [acAr, setAcAr] = useState(5.0);
  const [acV, setAcV] = useState(16.0);
  const [acG, setAcG] = useState(6);

  // 5.2 Formula Student
  const [fsMass, setFsMass] = useState(280);
  const [fsCg, setFsCg] = useState(0.29);
  const [fsTrack, setFsTrack] = useState(1.2);
  const [fsLatG, setFsLatG] = useState(1.6);
  const [fsV, setFsV] = useState(20);
  const [fsClA, setFsClA] = useState(2.8);

  // 5.3 Mojave Sphinx
  const [rkImp, setRkImp] = useState(5000);
  const [rkBurn, setRkBurn] = useState(5);
  const [rkIsp, setRkIsp] = useState(185);
  const [rkOf, setRkOf] = useState(2.1);
  const [rkMeop, setRkMeop] = useState(5.5);

  // 5.4 CubeSat
  const [csAlt, setCsAlt] = useState(500);
  const [csFreq, setCsFreq] = useState(437);
  const [csRange, setCsRange] = useState(1690);
  const [csTxDbm, setCsTxDbm] = useState(30);
  const [csRxGain, setCsRxGain] = useState(12);

  // 5.5 Motorcycle
  const [mtRake, setMtRake] = useState(24);
  const [mtOff, setMtOff] = useState(28);
  const [mtWb, setMtWb] = useState(1380);
  const [mtFrontPct, setMtFrontPct] = useState(52);
  const [mtCgH, setMtCgH] = useState(540);

  const acRes = useMemo(
    () =>
      calculateRcAircraft({
        massKg: acMass,
        wingLoadingKgM2: acWs,
        aspectRatio: acAr,
        taperRatio: 0.5,
        cruiseSpeedMs: acV,
        airDensityKgM3: 1.225,
        clMax: 1.35,
        specificPowerWKg: 242,
        batteryVoltageV: 11.1,
        batteryCapacityMah: 2200,
        loadFactorG: acG,
        sparOuterDiameterMm: 8,
        sparInnerDiameterMm: 6,
      }),
    [acMass, acWs, acAr, acV, acG]
  );

  const fsRes = useMemo(
    () =>
      calculateFormulaStudentAero({
        totalMassKg: fsMass,
        cgHeightM: fsCg,
        trackWidthM: fsTrack,
        lateralG: fsLatG,
        speedMs: fsV,
        clAreaM2: fsClA,
      }),
    [fsMass, fsCg, fsTrack, fsLatG, fsV, fsClA]
  );

  const rkRes = useMemo(
    () =>
      calculateMojaveSphinx({
        totalImpulseNs: rkImp,
        burnTimeS: rkBurn,
        ispS: rkIsp,
        ofRatio: rkOf,
        innerRadiusMm: 47.6,
        wallThicknessMm: 3.175,
        meopMpa: rkMeop,
      }),
    [rkImp, rkBurn, rkIsp, rkOf, rkMeop]
  );

  const csRes = useMemo(
    () =>
      calculateCubeSatOrbitLink({
        altitudeKm: csAlt,
        frequencyMhz: csFreq,
        slantRangeKm: csRange,
        txPowerDbm: csTxDbm,
        txGainDbi: 0,
        rxGainDbi: csRxGain,
        extraLossesDb: 5.0,
        rxSensitivityDbm: -122,
      }),
    [csAlt, csFreq, csRange, csTxDbm, csRxGain]
  );

  const mtRes = useMemo(
    () =>
      calculateMotorcycleGeometry({
        wheelRadiusMm: 300,
        rakeDeg: mtRake,
        tripleClampOffsetMm: mtOff,
        wheelbaseMm: mtWb,
        frontWeightPercent: mtFrontPct,
        cgHeightMm: mtCgH,
      }),
    [mtRake, mtOff, mtWb, mtFrontPct, mtCgH]
  );

  return (
    <section
      aria-label="Simulador de Engenharia do Veículo"
      className="mt-8 rounded-xl border border-[#DCD8CF] bg-[#FAF9F6] p-6 dark:border-[#253349] dark:bg-[#111927]"
    >
      <div className="border-b border-[#EAE7DF] pb-3.5 dark:border-[#253349]">
        <p className="text-xs font-medium text-[#1E5F8A] dark:text-[#60A5FA]">
          Simulador Paramétrico em Tempo Real
        </p>
        <h4 className="mt-0.5 font-serif text-lg font-semibold text-[#12263A] dark:text-[#F1F5F9]">
          {vehicleId === 'aeronave' && 'Dimensionamento Aerodinâmico, Propulsão e Longarina (6g)'}
          {vehicleId === 'formula' && 'Dinâmica Lateral (ΔW_y) e Pacote Aerodinâmico (Downforce)'}
          {vehicleId === 'foguete' && 'Vazões Mássicas e Vaso de Pressão 6061-T6 (MEOP & Hidrostático)'}
          {vehicleId === 'cubesat' && 'Mecânica Orbital LEO e Link Budget de Telemetria RF'}
          {vehicleId === 'moto' && 'Geometria Direcional (Rake/Trail) e Limite de Frenagem (Stoppie)'}
        </h4>
      </div>

      {vehicleId === 'aeronave' && (
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-5">
            <ParamSlider id="ac-m" label="Massa total (m)" value={acMass} min={0.6} max={3.0} step={0.1} unit="kg" onChange={setAcMass} />
            <ParamSlider id="ac-ws" label="Carga alar (W/S)" value={acWs} min={3.5} max={9.0} step={0.1} unit="kg/m²" onChange={setAcWs} />
            <ParamSlider id="ac-ar" label="Razão de aspecto (AR)" value={acAr} min={4.0} max={9.0} step={0.5} unit="" onChange={setAcAr} />
            <ParamSlider id="ac-v" label="Velocidade de cruzeiro (V)" value={acV} min={10} max={28} step={1} unit="m/s" onChange={setAcV} />
            <ParamSlider id="ac-g" label="Fator de carga estrutural" value={acG} min={3} max={10} step={1} unit="g" onChange={setAcG} />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
            <MetricBox label="Área Alar (S)" value={`${acRes.wingAreaM2.toFixed(3)} m²`} />
            <MetricBox label="Envergadura (b)" value={`${acRes.wingspanM.toFixed(2)} m`} />
            <MetricBox label="MAC / CG (25%)" value={`${Math.round(acRes.macMm)} / ${Math.round(acRes.cgFromMacLeMm)} mm`} tone="accent" />
            <MetricBox label="C_L Cruzeiro" value={acRes.clCruise.toFixed(3)} />
            <MetricBox label="V_estol / Pouso" value={`${acRes.stallSpeedMs.toFixed(1)} / ${acRes.approachSpeedMs.toFixed(1)} m/s`} />
            <MetricBox label="Potência / ESC" value={`${Math.round(acRes.motorPowerW)} W · ${acRes.recommendedEscA} A`} tone="ok" />
            <MetricBox
              label="Tensão Longarina 8×6 mm"
              value={`${Math.round(acRes.sparStressMpa)} MPa`}
              tone={acRes.sparSafetyFactor >= 2.0 ? 'ok' : 'alert'}
            />
            <MetricBox
              label="Fator de Segurança (Carbono)"
              value={`FS ${acRes.sparSafetyFactor.toFixed(2)}`}
              tone={acRes.sparSafetyFactor >= 2.0 ? 'ok' : 'alert'}
            />
            <MetricBox label="Descarga Mín. LiPo 3S" value={`${acRes.minBatteryC.toFixed(1)} C (usar 30C+)`} />
          </div>
        </div>
      )}

      {vehicleId === 'formula' && (
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-5">
            <ParamSlider id="fs-m" label="Massa total (carro + piloto)" value={fsMass} min={200} max={380} step={5} unit="kg" onChange={setFsMass} />
            <ParamSlider id="fs-cg" label="Altura do CG (h_CG)" value={fsCg} min={0.22} max={0.42} step={0.01} unit="m" onChange={setFsCg} />
            <ParamSlider id="fs-tr" label="Bitola (t)" value={fsTrack} min={1.05} max={1.35} step={0.05} unit="m" onChange={setFsTrack} />
            <ParamSlider id="fs-g" label="Aceleração lateral (a_y)" value={fsLatG} min={0.8} max={2.4} step={0.1} unit="g" onChange={setFsLatG} />
            <ParamSlider id="fs-v" label="Velocidade em curva (V)" value={fsV} min={10} max={35} step={1} unit="m/s" onChange={setFsV} />
            <ParamSlider id="fs-cla" label="Coeficiente C_L·A" value={fsClA} min={0.5} max={4.5} step={0.1} unit="m²" onChange={setFsClA} />
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-7">
            <MetricBox label="Transferência Lateral (ΔW_y)" value={`${fsRes.lateralLoadTransferN.toFixed(1)} N`} tone="accent" />
            <MetricBox label="Equivalente em kgf" value={`${fsRes.lateralLoadTransferKgf.toFixed(1)} kgf`} />
            <MetricBox label="Downforce a V" value={`${fsRes.downforceN.toFixed(1)} N (${fsRes.downforceKgf.toFixed(1)} kgf)`} tone="ok" />
            <MetricBox label="Ganho de Carga Vertical" value={`+${fsRes.downforceWeightPercent.toFixed(1)}% @ ${Math.round(fsRes.speedKmh)} km/h`} tone="ok" />
          </div>
        </div>
      )}

      {vehicleId === 'foguete' && (
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-5">
            <ParamSlider id="rk-imp" label="Impulso total" value={rkImp} min={2500} max={9000} step={250} unit="Ns" onChange={setRkImp} />
            <ParamSlider id="rk-burn" label="Tempo de queima" value={rkBurn} min={2.5} max={9} step={0.5} unit="s" onChange={setRkBurn} />
            <ParamSlider id="rk-isp" label="Impulso específico (I_sp)" value={rkIsp} min={150} max={230} step={5} unit="s" onChange={setRkIsp} />
            <ParamSlider id="rk-of" label="Razão O/F (N₂O / Álcool)" value={rkOf} min={1.5} max={3.5} step={0.1} unit="" onChange={setRkOf} />
            <ParamSlider id="rk-meop" label="MEOP do tanque" value={rkMeop} min={3.5} max={8.0} step={0.25} unit="MPa" onChange={setRkMeop} />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
            <MetricBox label="Empuxo Médio" value={`${Math.round(rkRes.avgThrustN)} N`} tone="accent" />
            <MetricBox label="Vazão Total (ṁ)" value={`${rkRes.totalMassFlowKgS.toFixed(3)} kg/s`} />
            <MetricBox label="N₂O / Álcool" value={`${rkRes.oxidizerMassFlowKgS.toFixed(3)} / ${rkRes.fuelMassFlowKgS.toFixed(3)} kg/s`} />
            <MetricBox label="Teste Hidrostático (1,5×)" value={`${rkRes.hydroPressureMpa.toFixed(2)} MPa (Água)`} />
            <MetricBox label="Tensão σ_θ em MEOP" value={`${rkRes.hoopStressMeopMpa.toFixed(1)} MPa`} />
            <MetricBox
              label="FS MEOP / FS Hidro (6061-T6)"
              value={`${rkRes.safetyFactorMeop.toFixed(2)} / ${rkRes.safetyFactorHydro.toFixed(2)}`}
              tone={rkRes.safetyFactorHydro >= 1.8 ? 'ok' : 'alert'}
            />
          </div>
        </div>
      )}

      {vehicleId === 'cubesat' && (
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-5">
            <ParamSlider id="cs-alt" label="Altitude orbital LEO (h)" value={csAlt} min={350} max={750} step={25} unit="km" onChange={setCsAlt} />
            <ParamSlider id="cs-f" label="Frequência RF" value={csFreq} min={145} max={2400} step={1} unit="MHz" onChange={setCsFreq} />
            <ParamSlider id="cs-d" label="Distância inclinada (10° elev.)" value={csRange} min={600} max={2400} step={30} unit="km" onChange={setCsRange} />
            <ParamSlider id="cs-tx" label="Potência TX (P_tx)" value={csTxDbm} min={20} max={36} step={1} unit="dBm" onChange={setCsTxDbm} />
            <ParamSlider id="cs-rx" label="Ganho Antena Solo (G_rx)" value={csRxGain} min={6} max={20} step={1} unit="dBi" onChange={setCsRxGain} />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:col-span-7">
            <MetricBox label="Velocidade Orbital (v)" value={`${csRes.orbitalVelocityKmS.toFixed(3)} km/s`} />
            <MetricBox label="Período Orbital (T)" value={`${csRes.orbitalPeriodMin.toFixed(1)} min`} />
            <MetricBox label="Perda FSPL" value={`${csRes.fsplDb.toFixed(2)} dB`} />
            <MetricBox label="Potência Recebida (P_rx)" value={`${csRes.receivedPowerDbm.toFixed(2)} dBm`} />
            <MetricBox
              label="Margem de Enlace"
              value={`${csRes.linkMarginDb >= 0 ? '+' : ''}${csRes.linkMarginDb.toFixed(2)} dB`}
              tone={csRes.linkPasses6DbRule ? 'ok' : 'alert'}
            />
            <MetricBox
              label="Critério Espacial (≥ +6 dB)"
              value={csRes.linkPasses6DbRule ? 'APROVADO' : 'ABAIXO DA META'}
              tone={csRes.linkPasses6DbRule ? 'ok' : 'alert'}
            />
          </div>
        </div>
      )}

      {vehicleId === 'moto' && (
        <div className="mt-5 grid gap-6 lg:grid-cols-12">
          <div className="space-y-3.5 lg:col-span-5">
            <ParamSlider id="mt-rake" label="Ângulo de cáster (Rake ε)" value={mtRake} min={21} max={28} step={0.5} unit="°" onChange={setMtRake} />
            <ParamSlider id="mt-off" label="Offset das mesas (d)" value={mtOff} min={20} max={40} step={1} unit="mm" onChange={setMtOff} />
            <ParamSlider id="mt-wb" label="Entre-eixos (L)" value={mtWb} min={1300} max={1480} step={10} unit="mm" onChange={setMtWb} />
            <ParamSlider id="mt-fw" label="Distribuição dianteira" value={mtFrontPct} min={46} max={56} step={1} unit="%" onChange={setMtFrontPct} />
            <ParamSlider id="mt-cg" label="Altura do CG (h_CG)" value={mtCgH} min={460} max={640} step={10} unit="mm" onChange={setMtCgH} />
          </div>
          <div className="grid grid-cols-2 gap-3 lg:col-span-7">
            <MetricBox
              label="Trail Calculado"
              value={`${mtRes.trailMm.toFixed(1)} mm`}
              tone={mtRes.trailInSportRange ? 'ok' : 'alert'}
            />
            <MetricBox
              label="Faixa Esportiva (90–105 mm)"
              value={mtRes.trailInSportRange ? 'DENTRO DA FAIXA' : 'FORA DA FAIXA'}
              tone={mtRes.trailInSportRange ? 'ok' : 'alert'}
            />
            <MetricBox label="Distância CG ao Eixo Diant. (L_f)" value={`${mtRes.cgToFrontAxleMm.toFixed(1)} mm`} />
            <MetricBox label="Limite de Frenagem (Stoppie FEA)" value={`${mtRes.stoppieLimitG.toFixed(2)} g`} tone="accent" />
          </div>
        </div>
      )}
    </section>
  );
};
