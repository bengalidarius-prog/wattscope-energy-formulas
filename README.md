# WattScope — Home Energy, Solar & Electrical Formulas

Open reference of household electricity, HVAC, solar ROI, EV charging, battery backup, and electrical sizing formulas powering **[WattScope](https://wattscopehq.com/)** — a free, zero-signup suite of 12 client-side calculators supporting 162 world currencies.

---

## 12 Calculators & Core Formulas

| # | Calculator | Core Formula | Interactive Tool |
|---|---|---|---|
| 1 | **Appliance Electricity Cost** | `kWh = (Watts × Hours) / 1,000` · `Cost = kWh × Rate` | [Open Calculator](https://wattscopehq.com/appliance-electricity-cost-calculator/) |
| 2 | **AC Electricity Cost** | `kWh/day = (Compressor W × Duty Cycle × Hours) / 1,000` | [Open Calculator](https://wattscopehq.com/ac-electricity-cost-calculator/) |
| 3 | **Solar Payback & ROI** | `Payback (yrs) = Net System Cost / Annual Bill Savings` | [Open Calculator](https://wattscopehq.com/solar-payback-calculator/) |
| 4 | **Inverter & Battery Backup** | `Runtime (h) = (V × Ah × DoD × Efficiency) / Load (W)` | [Open Calculator](https://wattscopehq.com/inverter-battery-backup-calculator/) |
| 5 | **EV Home Charging Cost** | `Grid kWh = (Battery kWh × ΔSoC%) / Charger Efficiency` | [Open Calculator](https://wattscopehq.com/ev-home-charging-cost-calculator/) |
| 6 | **AC Tonnage Sizing** | `Tons = Adjusted Room BTU/h / 12,000` | [Open Calculator](https://wattscopehq.com/ac-tonnage-calculator/) |
| 7 | **Space Heater Cost** | `kWh/day = (Watts × Thermostat Duty Cycle × Hours) / 1,000` | [Open Calculator](https://wattscopehq.com/space-heater-electricity-cost-calculator/) |
| 8 | **Water Heater Cost** | `Thermal Wh = Litres × ΔT (°C) × 1.163` + standby loss | [Open Calculator](https://wattscopehq.com/water-heater-electricity-cost-calculator/) |
| 9 | **Refrigerator Cost** | `kWh/day = (Compressor W × Duty Cycle × 24) / 1,000` | [Open Calculator](https://wattscopehq.com/refrigerator-electricity-cost-calculator/) |
| 10 | **Gaming PC Cost** | `Daily kWh = [((Gaming W + Monitor W) × Gaming h) + ((Idle W + Monitor W) × Idle h)] / 1,000` | [Open Calculator](https://wattscopehq.com/gaming-pc-electricity-cost-calculator/) |
| 11 | **Watts to kWh** | `kWh = (Watts × Hours) / 1,000` | [Open Calculator](https://wattscopehq.com/watts-to-kwh-calculator/) |
| 12 | **Watts to Amps & Breakers** | `I (1φ AC) = P / (V × PF)` · `I (3φ AC) = P / (√3 × V × PF)` | [Open Calculator](https://wattscopehq.com/watts-to-amps-calculator/) |

---

## Key Engineering Constants

- **Thermal Water Heating Constant:** `1.163 Wh` raises `1 L` of water by `1 °C` (specific heat `4.186 kJ/(kg·°C)`).
- **HVAC Cooling Tonnage:** `1 Ton = 12,000 BTU/h ≈ 3.517 kW` thermal cooling capacity.
- **Battery Depth of Discharge (DoD) Benchmarks:** LiFePO4 ~`90% DoD` (~92% round-trip efficiency) vs. Lead-Acid ~`50%–70% DoD` (~80%–85% efficiency).
- **Continuous Circuit Breaker Sizing (NEC 80% Rule):** `Recommended Breaker Amps ≥ Continuous Load Amps × 1.25`.

---

All calculators run 100% client-side in your browser at **[wattscopehq.com](https://wattscopehq.com/)**.
