/**
 * WattScope Open Energy & Electrical Engineering Formulas
 * Canonical interactive tools: https://wattscopehq.com/
 */
export const applianceMonthlyCost = ({ watts, qty = 1, hoursPerDay, daysPerMonth = 30, rate }) =>
  ((watts * qty * hoursPerDay * daysPerMonth) / 1000) * rate;

export const monthlyElectricBill = ({ kwh, rate, fixedFee = 0, taxPct = 0 }) =>
  (kwh * rate + fixedFee) * (1 + taxPct / 100);

export const timeOfUseSavings = ({ kwh, peakPct, peakRate, offPeakRate, flatRate }) => {
  const tou = kwh * (peakPct / 100) * peakRate + kwh * (1 - peakPct / 100) * offPeakRate;
  const flat = kwh * flatRate;
  return { touBill: tou, flatBill: flat, monthlySavings: flat - tou, blendedRate: kwh > 0 ? tou / kwh : 0 };
};

export const heatPumpMonthlyCost = ({ thermalKwh, cop = 3.2, electricityRate, gasRate = 0.06, gasEfficiency = 0.9 }) => ({
  heatPumpKwh: thermalKwh / cop,
  heatPumpCost: (thermalKwh / cop) * electricityRate,
  gasBoilerCost: (thermalKwh / gasEfficiency) * gasRate,
  electricResistanceCost: thermalKwh * electricityRate,
});

export const powerStationRuntimeHours = ({ wh, loadWatts, efficiency = 0.85 }) =>
  loadWatts > 0 ? (wh * efficiency) / loadWatts : 0;

export const kvaToKw = ({ kva, pf = 0.8 }) => kva * pf;
export const kwToKva = ({ kw, pf = 0.8 }) => kw / pf;

export const voltageDrop = ({ amps, oneWayMeters, areaMm2, volts, phase = 'ac1', material = 'cu' }) => {
  const rho = material === 'al' ? 0.0282 : 0.0175;
  const k = phase === 'ac3' ? Math.sqrt(3) : 2;
  const dropV = (k * rho * oneWayMeters * amps) / areaMm2;
  return { dropV, dropPct: (dropV / volts) * 100, loadVolts: Math.max(0, volts - dropV) };
};
