# WattScope – Complete Calculator, Formula & Benchmark Reference
> Canonical domain: https://wattscopehq.com/ | Supports 162 ISO 4217 currencies | 100% client-side formulas

## Appliance Electricity Cost Calculator (CH-01)
URL: https://wattscopehq.com/appliance-electricity-cost-calculator/
Summary: Free appliance electricity cost calculator. Enter watts, hours per day and your rate to see daily, monthly and yearly running costs instantly.

### Formula
```
kWh per day = (watts × quantity × hours per day) ÷ 1,000
Monthly cost = kWh per day × days per month × rate per kWh
```

### Common household appliance wattage & monthly kWh reference
| Appliance | Typical Watts | Usage / Day | kWh / Month | US ($0.17) | UK (£0.28) | India (₹8) |
| --- | --- | --- | --- | --- | --- | --- |
| LED light bulb | 10 W | 6 h | 1.8 kWh | $0.31 | £0.50 | ₹14 |
| Ceiling fan | 75 W | 10 h | 22.5 kWh | $3.83 | £6.30 | ₹180 |
| Refrigerator (35% duty) | 150 W rated | 24 h | 37.8 kWh | $6.43 | £10.58 | ₹302 |
| 55" LED / OLED TV | 110 W | 4 h | 13.2 kWh | $2.24 | £3.70 | ₹106 |
| Gaming PC + Monitor | 390 W | 3 h | 35.1 kWh | $5.97 | £9.83 | ₹281 |
| Space heater (75% duty) | 1,500 W rated | 6 h | 202.5 kWh | $34.43 | £56.70 | ₹1,620 |
| Electric water heater | 3,000 W | 1.7 h | 153.0 kWh | $26.01 | £42.84 | ₹1,224 |

### Key Answers
- **How do I convert watts to kWh?** Multiply watts by hours used, then divide by 1,000. A 100 W bulb running for 10 hours uses 1 kWh.
- **What is a typical electricity rate?** It varies by region and tariff. Roughly 0.17 USD, 0.28 GBP or 0.33 AUD per kWh, and about 8 INR per kWh. Use the rate printed on your latest bill.
- **Why is my real bill lower than the estimate?** Many appliances cycle on and off, so they draw less than their rated power on average. Lower the hours or wattage to reflect real usage.
- **Does this include standby power?** No. Add standby draw as its own entry, for example 5 W for 24 hours a day, because it can add up across many devices.

## AC Electricity Cost Calculator (CH-02)
URL: https://wattscopehq.com/ac-electricity-cost-calculator/
Summary: Estimate your air conditioner’s monthly electricity bill by tonnage, BTU, inverter or non-inverter type, daily runtime and your electricity rate.

### Formula
```
BTU/h = tons × 12,000
Rated watts = BTU/h ÷ EER
kWh per month = rated watts × load % × hours × days ÷ 1,000
Bill = kWh per month × rate
```

### AC monthly electricity usage by tonnage (8 hours/day, 30 days)
| AC Size | BTU/h | Inverter kWh/mo | Fixed-Speed kWh/mo | Inverter ($0.17) | Inverter (₹8) |
| --- | --- | --- | --- | --- | --- |
| 1.0 Ton | 12,000 | 144 kWh | 230 kWh | $24.48 | ₹1,152 |
| 1.5 Ton | 18,000 | 216 kWh | 346 kWh | $36.72 | ₹1,728 |
| 2.0 Ton | 24,000 | 288 kWh | 461 kWh | $48.96 | ₹2,304 |
| 3.0 Ton | 36,000 | 432 kWh | 691 kWh | $73.44 | ₹3,456 |

### Key Answers
- **Is an inverter AC really cheaper to run?** Usually yes. Inverter units modulate compressor speed instead of cycling, often using 20 to 40 percent less electricity than fixed-speed models.
- **How many BTUs is a 1.5 ton AC?** A 1.5 ton AC provides 18,000 BTU per hour, since one ton equals 12,000 BTU per hour.
- **What EER should I enter?** Check the energy label. Modern inverter models are often 11 to 14 EER, older fixed-speed units about 8 to 10. If unsure, keep the default.
- **How can I lower my AC bill?** Set the thermostat a few degrees higher, clean the filters, seal gaps, use a fan alongside, and service the unit yearly.

## Solar Payback Calculator (CH-03)
URL: https://wattscopehq.com/solar-payback-calculator/
Summary: Free solar payback calculator. Enter system size, sun hours, cost and tariff to get your payback period in years and 20-year estimated savings.

### Formula
```
Annual kWh = kW × peak sun hours × efficiency × 365
Year-1 savings = annual kWh × rate
Payback = installed cost ÷ yearly savings
```

### Annual solar generation by system size & peak sun hours (80% efficiency)
| System Size | 3.5 Sun Hours (UK/N.EU) | 4.5 Sun Hours (US/Med) | 5.5 Sun Hours (AU/IN/SW US) |
| --- | --- | --- | --- |
| 3 kW System | 3,066 kWh/yr | 3,942 kWh/yr | 4,818 kWh/yr |
| 5 kW System | 5,110 kWh/yr | 6,570 kWh/yr | 8,030 kWh/yr |
| 8 kW System | 8,176 kWh/yr | 10,512 kWh/yr | 12,848 kWh/yr |
| 10 kW System | 10,220 kWh/yr | 13,140 kWh/yr | 16,060 kWh/yr |

### Key Answers
- **What are peak sun hours?** One peak sun hour is one hour of sunlight at 1,000 watts per square metre. A location with 5 peak sun hours gets the same energy as 5 hours of full midday sun.
- **Why use 80% system efficiency?** Real systems lose energy to heat, cabling, dust, shading and inverter conversion. 75 to 85 percent is a common planning figure.
- **Does this include subsidies or net metering?** Subtract any rebate or tax credit from the installed cost. Savings assume every kWh offsets your full rate, so lower the rate if exports earn less.
- **How long do solar panels last?** Most come with a 25-year performance warranty and keep working longer, typically losing around 0.5 percent output per year.

## Inverter & Battery Backup Calculator (CH-04)
URL: https://wattscopehq.com/inverter-battery-backup-calculator/
Summary: Calculate inverter VA size and battery backup runtime by appliance load, battery Ah, voltage (12V/24V/48V) and Lead-Acid vs. LiFePO4.

### Formula
```
Usable Wh = Volts × Ah × DoD % × Inverter Efficiency %
Backup hours = Usable Wh ÷ Total Load (W)
Recommended VA = (Total Load ÷ 0.8) × 1.25
```

### Battery backup runtime reference table (Lead-Acid vs. LiFePO4)
| Battery Bank | Total Wh | Lead-Acid @ 300W | LiFePO4 @ 300W | LiFePO4 @ 600W |
| --- | --- | --- | --- | --- |
| 12 V · 100 Ah | 1,200 Wh | 2h 23m | 3h 19m | 1h 39m |
| 12 V · 150 Ah | 1,800 Wh | 3h 34m | 4h 58m | 2h 29m |
| 12 V · 200 Ah | 2,400 Wh | 4h 46m | 6h 37m | 3h 19m |
| 24 V · 150 Ah | 3,600 Wh | 7h 08m | 9h 56m | 4h 58m |
| 48 V · 100 Ah | 4,800 Wh | 9h 31m | 13h 15m | 6h 37m |

### Key Answers
- **What inverter VA size do I need?** Divide your total running watts by a 0.8 power factor and add 20–25% headroom. A 300 W load needs roughly 470 VA, so a 600 VA or 850 VA unit works well.
- **Why does LiFePO4 last longer than Lead-Acid at the same Ah?** LiFePO4 batteries safely discharge 80–90% of capacity without voltage sag, whereas Lead-Acid batteries lose usable Ah quickly under heavy load.
- **Can a standard inverter run a refrigerator or pump?** Yes, if the inverter VA covers the brief startup surge (often 3× running watts). Check your fridge compressor rating before sizing.
- **How do 24V and 48V banks change backup time?** Doubling voltage from 12V to 24V using two 150 Ah batteries in series doubles stored watt-hours from 1,800 Wh to 3,600 Wh, doubling runtime.

## EV Home Charging Cost Calculator (CH-05)
URL: https://wattscopehq.com/ev-home-charging-cost-calculator/
Summary: Calculate EV home charging cost, charge time and petrol savings per km or mile using battery kWh, charger power and electricity tariff.

### Formula
```
Grid kWh = Battery kWh × (Target % − Start %) ÷ Efficiency %
Charging cost = Grid kWh × Electricity rate
EV cost per km = (Battery kWh ÷ Range ÷ Efficiency %) × Rate
```

### Home EV charger speed comparison (20% to 80% on 60 kWh battery)
| Charger Level | Power | 20%–80% Time | Range Added / Hour | Typical Supply |
| --- | --- | --- | --- | --- |
| Wall Outlet (Level 1) | 1.8–3.3 kW | 12h 07m (at 3.3 kW) | ~18–20 km/h | 120V–230V plug |
| Single-Phase Wallbox | 7.2 kW | 5h 33m | ~43 km/h (27 mph) | 230V/240V · 32A |
| Three-Phase Wallbox | 11 kW | 3h 38m | ~66 km/h (41 mph) | 400V 3-phase · 16A |
| Fast AC Wallbox | 22 kW | 1h 49m | ~132 km/h (82 mph) | 400V 3-phase · 32A |

### Key Answers
- **Why does the meter draw more kWh than the battery stores?** Around 8 to 12% of electricity is lost as heat in the cable, onboard charger, and battery thermal management while charging on AC power.
- **How fast does a 7.2 kW charger add range?** At 90% efficiency it delivers about 6.5 kW to the battery per hour—roughly 40 to 45 km (25 to 28 miles) of driving range per hour plugged in.
- **Should I charge to 80% or 100%?** For daily driving, 80% reduces lithium battery wear and finishes much faster. Save 100% charges for long road trips.
- **Can off-peak EV tariffs cut this further?** Yes. Entering an overnight off-peak kWh rate often lowers EV per-kilometre costs to a third or less of typical petrol prices.

## AC Tonnage & Room Size Calculator (CH-06)
URL: https://wattscopehq.com/ac-tonnage-calculator/
Summary: Calculate the ideal AC tonnage and BTU for your room size (sq ft or sq m), ceiling height, sun exposure and occupancy.

### Formula
```
Area (sq ft) = Length × Width
BTU/h = (Area × 25 × (Ceiling ft ÷ 8) × Sun Factor) + Extra Heat
Tons = BTU/h ÷ 12,000
```

### Room size to AC tonnage & BTU quick sizing chart
| Floor Area (sq ft) | Floor Area (sq m) | Cooling BTU/h | Recommended Tonnage |
| --- | --- | --- | --- |
| 100 – 180 sq ft | 9 – 17 sq m | 6,000 – 9,000 BTU/h | 0.75 Ton |
| 180 – 360 sq ft | 17 – 33 sq m | 9,000 – 12,000 BTU/h | 1.0 Ton |
| 360 – 550 sq ft | 33 – 51 sq m | 15,000 – 18,000 BTU/h | 1.5 Ton |
| 550 – 800 sq ft | 51 – 74 sq m | 21,000 – 24,000 BTU/h | 2.0 Ton |
| 800 – 1,200 sq ft | 74 – 111 sq m | 30,000 – 36,000 BTU/h | 2.5 – 3.0 Ton |

### Key Answers
- **What happens if I buy an AC that is too big?** An oversized non-inverter AC cools the air too quickly and short-cycles off before removing humidity, leaving the room clammy and wasting power.
- **How many sq ft can a 1.5 ton AC cool?** Under normal ceiling height and shade, a 1.5 ton (18,000 BTU/h) unit typically cools 500 to 700 sq ft (46 to 65 sq m).
- **Should I round up or down between sizes?** Round up if the room has west-facing windows, high ceilings, or sits on the top floor; round down only for shaded, well-insulated bedrooms.
- **Does ceiling height really matter?** Yes. A 12 ft ceiling holds 50% more air volume than an 8 ft ceiling, requiring extra BTU capacity to circulate and cool evenly.

## Space Heater Electricity Cost Calculator (CH-07)
URL: https://wattscopehq.com/space-heater-electricity-cost-calculator/
Summary: Calculate how much a 750W, 1500W or 2000W space heater costs per hour, month and winter season using thermostat duty cycle and your tariff.

### Formula
```
Average watts = Rated watts × Thermostat duty cycle %
Monthly kWh = Average watts × Hours/day × Days/month ÷ 1,000
Monthly cost = Monthly kWh × Rate per kWh
```

### Space heater electricity cost by wattage (6 hours/day, 75% thermostat duty)
| Heater Rating | Avg Draw (75%) | kWh / Month | US ($0.17) | UK (£0.28) | India (₹8) |
| --- | --- | --- | --- | --- | --- |
| 750 W (Low / Desk) | 563 W | 101.3 kWh | $17.21 | £28.35 | ₹810 |
| 1,200 W (Infrared) | 900 W | 162.0 kWh | $27.54 | £45.36 | ₹1,296 |
| 1,500 W (US Standard) | 1,125 W | 202.5 kWh | $34.43 | £56.70 | ₹1,620 |
| 2,000 W (UK/EU/IN 2kW) | 1,500 W | 270.0 kWh | $45.90 | £75.60 | ₹2,160 |
| 2,400 W (AU/EU Large) | 1,800 W | 324.0 kWh | $55.08 | £90.72 | ₹2,592 |

### Key Answers
- **Are oil-filled radiators cheaper to run than ceramic fan heaters?** At the same wattage and thermostat setting they use identical electricity per BTU of heat, though oil-filled units hold warmth gentler with zero fan noise.
- **How much electricity does a 1,500W heater use per hour?** At continuous full blast (100% duty cycle) it uses exactly 1.5 kWh per hour; with thermostat cycling at 75% it averages 1.125 kWh per hour.
- **Can I plug a space heater into an extension cord or power strip?** Avoid it. A 1,500 W heater draws 12.5 A continuously on a 120 V circuit, which can overheat undersized cords and power strips.
- **When does a space heater save money over central heating?** Zone heating saves money when you turn the whole-home thermostat down several degrees and warm only the single room you are occupying.

## Water Heater Electricity Cost Calculator (CH-08)
URL: https://wattscopehq.com/water-heater-electricity-cost-calculator/
Summary: Estimate monthly electricity cost for an electric storage tank, geyser or tankless water heater from daily hot water usage and temperature rise.

### Formula
```
Thermal kWh/day = Litres × (Target °C − Inlet °C) × 0.001163
Grid kWh/day = Thermal kWh/day ÷ Efficiency %
Monthly cost = Grid kWh/day × 30 × Rate
```

### Daily hot-water kWh & monthly cost by household usage (40 °C / 72 °F rise, 90% tank)
| Household Usage | US Equivalent | kWh / Day | kWh / Month | US ($0.17) | India (₹8) |
| --- | --- | --- | --- | --- | --- |
| 50 L / day (1 person) | 13 gal / day | 2.58 kWh | 77.5 kWh | $13.18 | ₹620 |
| 100 L / day (2 people) | 26 gal / day | 5.17 kWh | 155.1 kWh | $26.36 | ₹1,241 |
| 160 L / day (3–4 people) | 42 gal / day | 8.27 kWh | 248.1 kWh | $42.18 | ₹1,985 |
| 240 L / day (Large family) | 63 gal / day | 12.41 kWh | 372.2 kWh | $63.27 | ₹2,977 |

### Key Answers
- **Does a higher-wattage water heater use more electricity?** No. A 4,500 W element heats the same tank 50% faster than a 3,000 W element, consuming virtually the same total kWh for the same litres of hot water.
- **How much does tankless save over a storage tank?** Eliminating 24/7 tank standby heat loss typically trims 8% to 15% off electric water-heating bills, though tankless units require heavy-duty wiring.
- **What temperature should I set my electric water heater to?** 55 °C to 60 °C (130 °F to 140 °F) inside storage tanks inhibits Legionella growth; 49 °C (120 °F) is common on tankless systems.
- **Why do winter hot-water bills jump so much?** Incoming mains water can drop 10–15 °C colder in winter, forcing the heater to cover a 30–40% larger temperature rise on every shower.

## Refrigerator Electricity Cost Calculator (CH-09)
URL: https://wattscopehq.com/refrigerator-electricity-cost-calculator/
Summary: Calculate your refrigerator or freezer’s monthly and yearly electricity cost using compressor watts and duty cycle or its annual kWh energy label.

### Formula
```
24h Average Watts = Rated Watts × Duty Cycle % × Ambient Factor
kWh per day = Average Watts × 24 ÷ 1,000
Monthly cost = kWh per day × 30 × Rate
```

### Refrigerator & freezer electricity usage benchmarks
| Fridge Type | Compressor W | kWh / Day | kWh / Year | US ($0.17/mo) | UK (£0.28/mo) |
| --- | --- | --- | --- | --- | --- |
| Mini / Dorm Fridge | 90 W | 0.76 kWh | 276 kWh | $3.86 | £6.35 |
| Inverter Double-Door | 120 W | 1.01 kWh | 368 kWh | $5.14 | £8.47 |
| Standard Fridge-Freezer | 150 W | 1.26 kWh | 460 kWh | $6.43 | £10.58 |
| Chest Freezer | 180 W | 1.51 kWh | 552 kWh | $7.71 | £12.70 |
| Large French-Door + Ice | 220 W | 1.85 kWh | 675 kWh | $9.42 | £15.52 |

### Key Answers
- **How many kWh does a refrigerator use per day?** Most modern household refrigerators use between 1.0 and 2.0 kWh per day (365 to 730 kWh per year), depending on size, ice-makers and room heat.
- **What if my fridge sticker only lists amps, like 1.3 A?** Multiply amps by your mains voltage (120 V or 230 V) for peak startup/defrost draw, or use roughly 40–50% of that figure as running compressor watts.
- **Do older refrigerators cost much more to run?** Yes. A 15-to-20-year-old fridge with worn door seals or dusty coils can consume 800 to 1,200 kWh a year—more than double a modern inverter model.
- **Does a fuller fridge use less electricity?** A moderately full fridge (around three-quarters full, without blocking air vents) retains thermal mass and loses less cold air every time the door opens.

## Gaming PC Electricity Cost Calculator (CH-10)
URL: https://wattscopehq.com/gaming-pc-electricity-cost-calculator/
Summary: Calculate how much electricity your gaming PC and monitor use per month by splitting gaming load watts, desktop idle watts and daily hours.

### Formula
```
Daily kWh = [((Gaming W + Monitor W) × Gaming h) + ((Idle W + Monitor W) × Idle h)] ÷ 1,000
Monthly cost = Daily kWh × Days × Rate
```

### Gaming PC monthly electricity cost by GPU tier (3h gaming + 4h desktop/day)
| PC Build Tier | Gaming + Display | Idle + Display | kWh / Month | US ($0.17) | UK (£0.28) |
| --- | --- | --- | --- | --- | --- |
| Laptop / Handheld Docked | 110 W | 35 W | 14.1 kWh | $2.40 | £3.95 |
| Entry 1080p Gaming Rig | 260 W | 95 W | 34.8 kWh | $5.92 | £9.74 |
| Mid-Range 1440p Rig | 390 W | 115 W | 48.9 kWh | $8.31 | £13.69 |
| High-End 4K Rig | 590 W | 135 W | 69.3 kWh | $11.78 | £19.40 |
| Flagship Workstation / OC | 760 W | 155 W | 87.0 kWh | $14.79 | £24.36 |

### Key Answers
- **Does an 850W or 1000W PSU use more electricity than a 650W PSU?** No. If your components need 350 W, both PSUs deliver 350 W; a higher-rated 80 Plus Gold PSU often runs slightly cooler and more efficiently at 40–50% load.
- **How much power does leaving my PC on overnight use?** Idling at 75 W for 8 hours overnight wastes 0.6 kWh per night (18 kWh/month). Enabling S3 Sleep drops draw to 2–4 W, saving over 95% of idle energy.
- **Do high-refresh 144Hz or OLED monitors use much power?** A 27-inch IPS 144Hz monitor typically draws 30–45 W; large 34–49 inch ultrawide or bright HDR OLED displays draw 55–90 W.
- **Can undervolting my GPU lower my electricity bill and room heat?** Yes. A mild GPU undervolt or FPS cap often cuts gaming power draw by 15% to 25%—and every watt saved is one less watt of heat dumped into your room.

## Watts to kWh & Cost Calculator (CH-11)
URL: https://wattscopehq.com/watts-to-kwh-calculator/
Summary: Convert watts (W) and hours into kilowatt-hours (kWh) and electricity cost instantly. Includes formula, daily/monthly/annual totals and reference chart.

### Formula
```
Kilowatts (kW) = Watts ÷ 1,000
kWh per day = (Watts × Hours per day) ÷ 1,000
Total kWh = kWh per day × Days
```

### Watts to kWh quick conversion table
| Power (Watts) | Kilowatts (kW) | 1 Hour (kWh) | 5 Hours (kWh) | 30 Days @ 5h/day |
| --- | --- | --- | --- | --- |
| 60 W | 0.06 kW | 0.06 kWh | 0.30 kWh | 9.0 kWh |
| 250 W | 0.25 kW | 0.25 kWh | 1.25 kWh | 37.5 kWh |
| 500 W | 0.50 kW | 0.50 kWh | 2.50 kWh | 75.0 kWh |
| 1,000 W | 1.00 kW | 1.00 kWh | 5.00 kWh | 150.0 kWh |
| 1,500 W | 1.50 kW | 1.50 kWh | 7.50 kWh | 225.0 kWh |
| 3,000 W | 3.00 kW | 3.00 kWh | 15.00 kWh | 450.0 kWh |

### Key Answers
- **Can you convert watts to kWh without knowing time?** No. Watts are a speed (like km/h) and kWh is a total amount (like km travelled), so you must multiply watts by hours before dividing by 1,000.
- **How many watts is 1 kWh?** One kWh equals 1,000 watts running for 1 hour—or 100 watts running for 10 hours, or 2,000 watts running for 30 minutes.
- **How do I convert kWh back into average watts?** Multiply kWh by 1,000 to get watt-hours, then divide by the number of hours. For example, 12 kWh over 24 hours averages 500 W.
- **Is watt-hours (Wh) on a portable power station the same thing?** Yes. Divide a power station’s Wh capacity by 1,000 to get kWh—a 1,024 Wh LiFePO4 battery stores 1.024 kWh before inverter losses.

## Watts to Amps & Breaker Calculator (CH-12)
URL: https://wattscopehq.com/watts-to-amps-calculator/
Summary: Convert watts to amps (A) for DC (12V/24V/48V), single-phase AC (120V/230V/240V) and 3-phase circuits, including 125% recommended breaker size.

### Formula
```
DC Amps = Watts ÷ Volts
AC 1-Phase Amps = Watts ÷ (Volts × PF)
AC 3-Phase Amps = Watts ÷ (1.732 × Volts × PF)
```

### Watts to amps quick chart across 12V DC, 120V AC and 230V/240V AC (PF 1.0)
| Power (Watts) | 12 V DC | 24 V DC | 120 V AC (US) | 230 V AC (UK/EU/IN) | 240 V AC (AU/US) |
| --- | --- | --- | --- | --- | --- |
| 300 W | 25.00 A | 12.50 A | 2.50 A | 1.30 A | 1.25 A |
| 1,000 W | 83.33 A | 41.67 A | 8.33 A | 4.35 A | 4.17 A |
| 1,500 W | 125.00 A | 62.50 A | 12.50 A | 6.52 A | 6.25 A |
| 2,000 W | 166.67 A | 83.33 A | 16.67 A | 8.70 A | 8.33 A |
| 3,000 W | 250.00 A | 125.00 A | 25.00 A | 13.04 A | 12.50 A |

### Key Answers
- **How many amps is 1,500 watts at 120V vs. 230V?** At 120 V (North America) 1,500 W draws 12.50 A—the continuous limit of a 15 A circuit. At 230 V (UK, Europe, India) 1,500 W draws just 6.52 A.
- **Why do 12V inverters draw so many amps on the DC battery cables?** At 12 V DC, a 1,500 W load pulls 125 A from the battery—over ten times the current on the 120 V AC side—requiring thick copper battery cables.
- **What is the 125% circuit breaker rule?** Electrical codes limit continuous loads (3 hours or longer, such as heaters or EV chargers) to 80% of breaker capacity—equivalent to multiplying amps by 1.25.
- **When does power factor change amps?** Heaters, kettles and incandescent bulbs have PF 1.0. Inductive loads like pumps, fridges and older power supplies (PF 0.8) draw 25% more amps for the same watts.

## Monthly Electricity Bill Calculator (CH-13)
URL: https://wattscopehq.com/electricity-bill-calculator/
Summary: Free monthly electricity bill calculator. Enter kWh usage or meter readings, tariff rate, fixed standing charges and taxes to estimate your bill.

### Formula
```
kWh used = Current reading − Previous reading (or direct kWh)
Subtotal = (kWh used × Rate per kWh) + Fixed monthly charge
Total bill = Subtotal × (1 + Tax % ÷ 100)
```

### Typical household monthly electricity usage & bill benchmarks
| Region / Profile | Avg Monthly kWh | Tariff Rate | Fixed Fee | Est. Monthly Bill |
| --- | --- | --- | --- | --- |
| United States (Avg Home) | 880 kWh | $0.17 / kWh | $14 / mo | $171.78 (incl. 5% tax) |
| United Kingdom (Dual-Fuel Home) | 250 kWh | £0.25 / kWh | £18 / mo | £84.53 (incl. 5% VAT) |
| European Union (Apartment) | 260 kWh | €0.30 / kWh | €12 / mo | €107.10 (incl. 19% VAT) |
| Australia (3-Bed House) | 550 kWh | A$0.33 / kWh | A$32 / mo | A$234.85 (incl. 10% GST) |
| India (Urban 2-BHK) | 300 kWh | ₹8.00 / kWh | ₹150 / mo | ₹2,678 (incl. 5% duty) |

### Key Answers
- **Why is my effective kWh rate higher than my tariff rate?** Fixed monthly connection fees, daily standing charges and utility taxes spread across your kWh raise the true all-in price per unit, especially in low-usage months.
- **How do I read a digital or smart electricity meter?** Read the main cumulative kWh register (ignoring decimals after the point) and subtract last month’s reading from today’s reading to get exact kWh used.
- **What is the average monthly household electricity usage?** Typical consumption is around 850–900 kWh/month in the US, 220–270 kWh/month in the UK and Europe, 500–600 kWh/month in Australia, and 200–350 kWh/month in India.
- **How do tiered or slab electricity tariffs work?** Some utilities bill the first block of kWh at a lower rate and higher blocks at a steeper rate. Enter your blended average rate from your last bill for quick estimates.

## Time-of-Use Electricity Tariff Calculator (CH-14)
URL: https://wattscopehq.com/time-of-use-electricity-calculator/
Summary: Compare Time-of-Use (peak vs. off-peak / Economy 7) electricity tariffs against a flat rate to calculate your blended kWh rate and annual savings.

### Formula
```
TOU bill = (kWh × Peak % × Peak rate) + (kWh × Off-peak % × Off-peak rate)
Flat bill = kWh × Flat rate
Blended rate = TOU bill ÷ Total kWh
```

### Blended Time-of-Use rate by off-peak load share ($0.28 peak / $0.10 off-peak)
| Off-Peak Share | Peak Share | Blended Rate | TOU Monthly Bill | Annual vs. $0.17 Flat |
| --- | --- | --- | --- | --- |
| 40% Off-Peak | 60% Peak | $0.208 / kWh | $145.60 | -$319.20 / yr (loss) |
| 60% Off-Peak | 40% Peak | $0.172 / kWh | $120.40 | -$16.80 / yr (break-even) |
| 70% Off-Peak | 30% Peak | $0.154 / kWh | $107.80 | +$134.40 / yr saved |
| 85% Off-Peak (EV) | 15% Peak | $0.127 / kWh | $88.90 | +$361.20 / yr saved |

### Key Answers
- **How much electricity do I need off-peak to save on TOU?** Find the break-even point with (Peak rate − Flat rate) ÷ (Peak rate − Off-peak rate). With 0.28 peak, 0.10 off-peak and 0.17 flat, putting more than 61% off-peak saves money.
- **Which appliances are easiest to shift to off-peak hours?** EV wallboxes, storage water heaters, dishwashers, washing machines, pool pumps and home battery charging can run automatically overnight on built-in timers.
- **What are typical peak electricity hours?** Most utilities define peak hours on weekdays between 4:00 PM and 9:00 PM (or 7:00 AM–11:00 PM on legacy UK Economy 7 day/night meters).
- **Does home battery storage work with Time-of-Use rates?** Yes. Charging a LiFePO4 battery overnight at off-peak rates and discharging during evening peak hours arbitrages the spread even without rooftop solar.

## Heat Pump Electricity Cost Calculator (CH-15)
URL: https://wattscopehq.com/heat-pump-electricity-cost-calculator/
Summary: Calculate heat pump electricity usage and monthly cost from heating demand and COP, and compare directly against gas furnaces and electric heaters.

### Formula
```
Heat pump electricity (kWh) = Thermal heat demand ÷ COP
Heat pump cost = Heat pump kWh × Electricity rate
Gas boiler cost = (Thermal heat demand ÷ Boiler efficiency) × Gas rate
```

### Heat pump vs. gas boiler vs. electric resistance (1,200 kWh monthly heat)
| Heating System | Efficiency / COP | Energy Drawn | Monthly Cost ($0.17 / $0.06) |
| --- | --- | --- | --- |
| Electric Baseboard / Space Heater | COP 1.0 (100%) | 1,200 kWh elec | $204.00 |
| Air-Source Heat Pump (Cold Snap) | COP 2.4 (240%) | 500 kWh elec | $85.00 |
| 90% Condensing Gas Furnace | 90% AFUE | 1,333 kWh gas | $80.00 |
| Air-Source Heat Pump (Seasonal) | COP 3.2 (320%) | 375 kWh elec | $63.75 |
| Ground-Source / Geothermal HP | COP 4.2 (420%) | 286 kWh elec | $48.57 |

### Key Answers
- **What is a realistic seasonal COP (SCOP) for an air-source heat pump?** Modern cold-climate inverter heat pumps typically average a seasonal SCOP between 3.0 and 3.8, dropping toward 2.0–2.4 during sub-freezing cold snaps.
- **How do I convert US gas therms into kWh of heat?** Multiply therms by 29.307 to get raw fuel kWh, then multiply by your furnace AFUE efficiency (for example, 50 therms × 29.3 × 0.90 = 1,319 kWh of delivered heat).
- **When is a heat pump cheaper to run than a gas boiler?** Divide your electricity price per kWh by your gas price per kWh. If your heat pump’s COP multiplied by boiler efficiency exceeds that price ratio, the heat pump costs less.
- **Does lowering radiator flow temperature improve heat pump bills?** Yes. Running weather-compensated flow temperatures of 35–45 °C instead of 55 °C can lift COP by 20–30%, cutting electricity use immediately.

## Portable Power Station Runtime Calculator (CH-16)
URL: https://wattscopehq.com/portable-power-station-runtime-calculator/
Summary: Calculate portable power station runtime (Wh to hours), usable AC/DC capacity, solar panel recharge time and wall charging cost for any load.

### Formula
```
Usable Wh = Rated Wh × Output Efficiency %
Runtime (hours) = Usable Wh ÷ Device Watts
Solar recharge hours = Rated Wh ÷ (Solar Panel Watts × 0.75)
```

### Portable power station runtime chart by battery size (85% AC / 92% DC)
| Device Load | 300 Wh Station | 512 Wh Station | 1,024 Wh Station | 2,048 Wh Station |
| --- | --- | --- | --- | --- |
| Wi-Fi Router (15 W DC) | 18h 24m | 31h 24m | 62h 48m | 125h 36m |
| CPAP Machine (40 W DC) | 6h 54m | 11h 47m | 23h 33m | 47h 06m |
| 12V Portable Fridge (45 W avg) | 6h 08m | 10h 28m | 20h 56m | 41h 52m |
| Home Refrigerator (65 W AC avg) | 3h 55m | 6h 42m | 13h 23m | 26h 47m |
| Gaming Laptop / TV (150 W AC) | 1h 42m | 2h 54m | 5h 48m | 11h 36m |

### Key Answers
- **Why didn’t my 1,000 Wh power station run a 100 W load for 10 hours?** Between BMS cell protection (~5%) and AC inverter heat losses (~10%), a 1,000 Wh station delivers roughly 820–860 Wh at the AC wall sockets, or about 8.5 hours at 100 W.
- **How long will a 1,000 Wh power station run a full-size refrigerator?** Most modern refrigerators average 50–70 W over 24 hours (cycling on and off), so a 1,024 Wh station typically keeps food cold for 12 to 17 hours.
- **Why use 75% of solar panel wattage for recharge time?** Portable panels rarely sit at perfect 90° midday irradiance; heat, clouds and MPPT conversion mean a 200 W panel typically averages 140–160 W across peak sun hours.
- **Should I switch the AC button off when only using USB-C?** Yes. Leaving the AC inverter switched on burns 8 to 15 W continuously even with nothing plugged in, draining a 500 Wh pack overnight.

## Clothes Dryer Electricity Cost Calculator (CH-17)
URL: https://wattscopehq.com/clothes-dryer-electricity-cost-calculator/
Summary: Calculate clothes dryer electricity cost per load, month and year. Compare vented, condenser and heat-pump tumble dryers in any currency.

### Formula
```
kWh per load = Watts × Duty Cycle % × (Minutes ÷ 60) ÷ 1,000
Cost per load = kWh per load × Rate per kWh
Yearly cost = Cost per load × Loads per week × 52
```

### Clothes dryer cost per load by technology (4 loads/week)
| Dryer Type | Typical Power | Cycle | kWh / Load | US ($0.17) | UK (£0.28) |
| --- | --- | --- | --- | --- | --- |
| Heat-Pump Tumble Dryer | 900 W (80% duty) | 90 min | 1.08 kWh | $0.18 | £0.30 |
| EU / UK Condenser Dryer | 2,500 W (80% duty) | 65 min | 2.17 kWh | $0.37 | £0.61 |
| Standard Vented Dryer | 3,000 W (80% duty) | 60 min | 2.40 kWh | $0.41 | £0.67 |
| US 240V Electric Dryer | 4,500 W (75% duty) | 50 min | 2.81 kWh | $0.48 | £0.79 |

### Key Answers
- **How many kWh does a clothes dryer use per load?** A standard electric vented or condenser dryer uses 2.2 to 3.5 kWh per load, whereas an A+++ heat-pump tumble dryer uses only 0.9 to 1.3 kWh for the same laundry weight.
- **Why do heat-pump dryers take longer yet cost less?** They dry fabrics gently at ~50 °C using a closed-loop heat pump (~900 W) instead of blasting 3,000–5,000 W resistive air out a vent, cutting kWh per load by roughly 55%.
- **Does cleaning the lint filter actually lower my electric bill?** Yes. A clogged lint screen or blocked exhaust duct restricts airflow, forcing moisture sensors to extend heated runtime by 15 to 30 minutes per load.
- **Is spinning clothes faster in the washer cheaper than tumble drying?** Much cheaper. Spinning water out mechanically uses under 0.05 kWh, saving 0.5 kWh or more of thermal evaporation energy in the dryer.

## Air Fryer vs. Oven Electricity Cost Calculator (CH-18)
URL: https://wattscopehq.com/air-fryer-vs-oven-electricity-cost-calculator/
Summary: Compare air fryer vs. electric oven electricity usage (kWh) and cost per meal to see how much switching saves per month and year.

### Formula
```
Air fryer kWh = Air fryer W × (Minutes ÷ 60) ÷ 1,000
Oven kWh = Oven W × Duty % × (Preheat + Cook Minutes ÷ 60) ÷ 1,000
Yearly savings = (Oven kWh − Air fryer kWh) × Rate × Meals/wk × 52
```

### Kitchen cooking appliance energy & cost per meal benchmark
| Cooking Method | Power & Time | kWh / Meal | US ($0.17) | UK (£0.28) | EU (€0.30) |
| --- | --- | --- | --- | --- | --- |
| Microwave (Reheat) | 1,100 W · 5 min | 0.09 kWh | $0.016 | £0.026 | €0.028 |
| Slow Cooker (Low) | 130 W · 6 hours | 0.78 kWh | $0.133 | £0.218 | €0.234 |
| Single-Basket Air Fryer | 1,500 W · 20 min | 0.50 kWh | $0.085 | £0.140 | €0.150 |
| Dual-Zone Air Fryer | 2,200 W · 22 min | 0.81 kWh | $0.137 | £0.226 | €0.242 |
| Built-In Electric Oven | 2,500 W · 45 min (65%) | 1.22 kWh | $0.207 | £0.341 | €0.366 |

### Key Answers
- **Does an air fryer draw full watts the entire time?** At high crisp temperatures (200 °C / 400 °F) single-basket air fryers run close to 85–100% duty, so using full wattage gives a safe, realistic upper-bound cost.
- **When is a conventional fan oven more efficient than an air fryer?** If you are roasting a large Sunday dinner or baking three trays simultaneously, running the oven once uses less power than running an air fryer for three separate 25-minute batches.
- **How does a microwave compare with an air fryer on electricity?** A 1,000 W microwave reheating food for 5 minutes uses just 0.08 kWh—about six times less than a 20-minute air-fryer cycle—though it cannot crisp food.
- **Do air fryers also reduce summer AC bills?** Yes. Dumping 0.7 kWh less waste heat into your kitchen per dinner means your air conditioner works noticeably less on hot evenings.

## Dehumidifier Electricity Cost Calculator (CH-19)
URL: https://wattscopehq.com/dehumidifier-electricity-cost-calculator/
Summary: Calculate dehumidifier running cost per day, month and year by pint/litre size, wattage, humidistat duty cycle and your electricity tariff.

### Formula
```
Average watts = Rated watts × Duty cycle %
Monthly kWh = Average watts × Hours/day × Days/month ÷ 1,000
Monthly cost = Monthly kWh × Electricity rate
```

### Dehumidifier electricity usage by size (12 hours/day, 65% duty, 30 days)
| Dehumidifier Class | Rated Watts | Monthly kWh | US ($0.17) | UK (£0.28) | AU (A$0.33) |
| --- | --- | --- | --- | --- | --- |
| 10–12 L Bedroom Compressor | 185 W | 43.3 kWh | $7.36 | £12.12 | A$14.29 |
| 20 L / 35-Pint Family Unit | 280 W | 65.5 kWh | $11.14 | £18.35 | A$21.62 |
| 25 L / 50-Pint Basement Unit | 480 W | 112.3 kWh | $19.09 | £31.45 | A$37.07 |
| 8 L Desiccant (Cold Room) | 620 W | 145.1 kWh | $24.66 | £40.62 | A$47.88 |

### Key Answers
- **Is drying clothes with a dehumidifier cheaper than a tumble dryer?** Yes. A 185–280 W compressor dehumidifier running for 6 hours uses about 1.0–1.4 kWh, roughly half the electricity of a 2.4 kWh vented tumble dryer cycle.
- **Compressor vs. desiccant dehumidifier: which costs less to run?** Above 15 °C (59 °F), compressor dehumidifiers use 40–55% less electricity per litre extracted. Desiccant models draw 550–650 W but excel in cold 5–12 °C garages and conservatories.
- **What humidity setting saves the most electricity?** Set the humidistat to 50–55% RH. Forcing humidity down to 35–40% makes the compressor run near 100% duty non-stop for minimal extra comfort.
- **Does a dehumidifier warm the room slightly?** Yes. All electrical energy drawn plus the latent heat released as water vapour condenses enters the room as gentle warmth—helpful in winter, slightly extra load for summer AC.

## Pool Pump Electricity Cost Calculator (CH-20)
URL: https://wattscopehq.com/pool-pump-electricity-cost-calculator/
Summary: Calculate swimming pool pump electricity cost per day, month and swim season, and see how much a variable-speed pool pump saves.

### Formula
```
Monthly kWh = Pump watts × Hours/day × Days/month ÷ 1,000
Season cost = Monthly kWh × Rate × Active months
```

### Single-speed vs. variable-speed pool pump monthly cost (30 days)
| Pump Configuration | Avg Watts | Runtime | kWh / Month | US ($0.17) | AU (A$0.33) |
| --- | --- | --- | --- | --- | --- |
| Variable-Speed (Low Clean) | 350 W | 12 h/day | 126 kWh | $21.42 | A$41.58 |
| Variable-Speed (Mixed Schedule) | 450 W | 10 h/day | 135 kWh | $22.95 | A$44.55 |
| 1.0 HP Single-Speed | 1,400 W | 8 h/day | 336 kWh | $57.12 | A$110.88 |
| 1.5 HP Single-Speed | 1,800 W | 8 h/day | 432 kWh | $73.44 | A$142.56 |
| 2.0 HP Single-Speed | 2,300 W | 8 h/day | 552 kWh | $93.84 | A$182.16 |

### Key Answers
- **How many watts does a 1.5 HP pool pump actually draw?** Horsepower on pool pumps includes a Service Factor, and motor efficiency is ~70–80%, so a 1.5 HP single-speed pump typically draws 1,600 to 2,100 electrical watts.
- **How long does a variable-speed pool pump take to pay for itself?** Saving $300–$650 per year in electricity, most variable-speed upgrades pay back their hardware cost within 1.5 to 3 swim seasons.
- **How many hours a day should a pool pump run?** Aim for one full pool-volume turnover every 24 hours—typically 6–8 hours on a single-speed pump, or 10–14 quiet low-wattage hours on a variable-speed pump.
- **Should I run my pool pump at night or midday?** Without solar, run it during overnight off-peak tariff hours; with rooftop solar, run it between 10 AM and 4 PM to self-consume free PV generation.

## Hot Tub & Spa Electricity Cost Calculator (CH-21)
URL: https://wattscopehq.com/hot-tub-electricity-cost-calculator/
Summary: Estimate monthly and yearly hot tub or spa electricity cost from cabinet insulation, climate temperature, soaking hours and heater wattage.

### Formula
```
Standby kWh = Standby watts × Climate factor × 24 × 30 ÷ 1,000
Active kWh = Heater &amp; jets watts × Soaking hours/month ÷ 1,000
Monthly bill = (Standby kWh + Active kWh) × Rate per kWh
```

### Monthly hot tub electricity consumption by tub type & season (16 soak hrs/mo)
| Spa Type & Weather | Monthly kWh | US ($0.17) | UK (£0.28) | CA (C$0.16) |
| --- | --- | --- | --- | --- |
| Full-Foam Acrylic (Summer) | 114 kWh | $19.38 | £31.92 | C$18.24 |
| Full-Foam Acrylic (Mild Autumn) | 142 kWh | $24.21 | £39.87 | C$22.78 |
| Full-Foam Acrylic (Freezing Winter) | 203 kWh | $34.49 | £56.81 | C$32.46 |
| Inflatable Spa (Mild Weather) | 234 kWh | $39.71 | £65.41 | C$37.38 |
| Inflatable Spa (Freezing Winter) | 375 kWh | $63.70 | £104.92 | C$59.95 |

### Key Answers
- **Is it cheaper to leave a hot tub hot 24/7 or turn it off between uses?** If you soak 2+ times a week, keeping a well-insulated acrylic tub at temperature (or dropping 2–3 °C between uses) costs roughly the same as reheating 1,400 litres from cold. Turn inflatable spas off if unused for 4+ days.
- **Why do inflatable hot tubs cost twice as much to run?** Thin air-filled vinyl walls and uninsulated floors lose 250–350 W continuously, forcing the 1,500–2,000 W heater to run 10 to 18 hours a day in cool weather.
- **How can I cut my hot tub electric bill fast?** Add a floating thermal blanket under the main vinyl lid, drop water temperature from 40 °C to 38 °C (104 °F to 100 °F), and close air-blower valves when not soaking.
- **Can an air-source heat pump heat a hot tub?** Yes. Dedicated spa heat pumps achieve a COP of 3 to 4, cutting both standby and reheat electricity consumption by 50–65%.

## Amps to Watts & kW Calculator (CH-22)
URL: https://wattscopehq.com/amps-to-watts-calculator/
Summary: Convert amps to watts, kilowatts (kW) and VA instantly for 12V–48V DC, 120V/230V/240V single-phase AC and 3-phase circuits, plus 80% continuous load.

### Formula
```
DC: Watts = Amps × Volts
AC Single-Phase: Watts = Amps × Volts × PF
AC Three-Phase: Watts = √3 × Amps × Volts × PF
80% Continuous Safe Watts = Watts × 0.80
```

### Amps to watts circuit capacity chart (12V DC, 120V AC, 230V AC & 240V AC)
| Breaker Amps | 12 V DC | 120 V AC (Peak / 80%) | 230 V AC (UK/EU/IN) | 240 V AC (Peak / 80%) |
| --- | --- | --- | --- | --- |
| 10 A | 120 W | 1,200 W / 960 W | 2,300 W | 2,400 W / 1,920 W |
| 13 A (UK Plug) | 156 W | 1,560 W / 1,248 W | 2,990 W | 3,120 W / 2,496 W |
| 15 A | 180 W | 1,800 W / 1,440 W | 3,450 W | 3,600 W / 2,880 W |
| 20 A | 240 W | 2,400 W / 1,920 W | 4,600 W | 4,800 W / 3,840 W |
| 30 A | 360 W | 3,600 W / 2,880 W | 6,900 W | 7,200 W / 5,760 W |
| 50 A | 600 W | 6,000 W / 4,800 W | 11,500 W | 12,000 W / 9,600 W |

### Key Answers
- **How many watts can a 15 amp or 20 amp 120V breaker handle?** A 15 A 120V breaker handles 1,800 W peak (1,440 W continuous for 3+ hours). A 20 A 120V breaker handles 2,400 W peak (1,920 W continuous).
- **How many watts is a UK 13A 230V plug or EU 16A 230V socket?** A UK BS 1363 13 A fused plug at 230 V supports up to 2,990 W (~3 kW), while a European 16 A 230 V Schuko circuit supports 3,680 W peak.
- **Why is continuous load capped at 80% of breaker amps?** Thermal-magnetic breakers heat up internally over prolonged multi-hour loads; limiting continuous draw to 80% prevents nuisance tripping and terminal overheating.
- **How many watts is 50 amps at 240 volts?** 50 A × 240 V equals 12,000 W (12 kW) peak, or 9,600 W (9.6 kW / 40 A) continuous—the standard sizing for a 40 A Level 2 home EV charger.

## kVA to kW & Generator Calculator (CH-23)
URL: https://wattscopehq.com/kva-to-kw-calculator/
Summary: Convert kVA to kW and kW to kVA using power factor (PF). Calculate reactive kVAR and full-load amps for single-phase and 3-phase generators and UPS.

### Formula
```
Real Power (kW) = Apparent Power (kVA) × Power Factor
Required kVA = Real Power (kW) ÷ Power Factor
3-Phase Amps = (kVA × 1,000) ÷ (√3 × Line Volts)
```

### Standard generator kVA to kW & full-load amps table (PF = 0.80)
| Generator kVA | Real Power (kW) | 1-Phase 240V | 3-Phase 400V (EU/UK/IN) | 3-Phase 480V (US) |
| --- | --- | --- | --- | --- |
| 10 kVA | 8.0 kW | 41.7 A | 14.4 A | 12.0 A |
| 25 kVA | 20.0 kW | 104.2 A | 36.1 A | 30.1 A |
| 50 kVA | 40.0 kW | 208.3 A | 72.2 A | 60.1 A |
| 100 kVA | 80.0 kW | 416.7 A | 144.3 A | 120.3 A |
| 250 kVA | 200.0 kW | — | 360.8 A | 300.7 A |

### Key Answers
- **Why are generators rated in kVA instead of kW?** Alternator windings are thermally limited by total current (volts × amps = kVA), and the manufacturer cannot know in advance what power factor your connected motors will have.
- **What power factor should I use for kVA to kW?** Use 0.80 for diesel and gas generators, 0.90 to 1.00 for modern double-conversion server UPS systems, and 0.85 for mixed commercial building loads.
- **How many kW is a 10 kVA or 50 kVA generator?** At the standard 0.8 power factor, a 10 kVA generator delivers 8 kW of real power, and a 50 kVA generator delivers 40 kW.
- **What is kVAR and why does it matter?** kVAR (kilovolt-amperes reactive) magnetizes induction motors and transformers without performing shaft work, forming the third side of the power triangle: kVA² = kW² + kVAR².

## Voltage Drop & Wire Size Calculator (CH-24)
URL: https://wattscopehq.com/voltage-drop-calculator/
Summary: Calculate electrical cable voltage drop (V and %), load voltage and line watt loss for copper or aluminum wire across AWG and mm² sizes in feet or metres.

### Formula
```
1-Phase / DC Drop (V) = (2 × ρ × Length_m × Amps) ÷ Area_mm²
3-Phase Drop (V) = (√3 × ρ × Length_m × Amps) ÷ Area_mm²
Drop % = (Drop V ÷ Source V) × 100
```

### Maximum one-way copper wire run for ≤ 3% voltage drop
| Copper Wire Size | 15A @ 120V (3.6V) | 20A @ 120V (3.6V) | 16A @ 230V (6.9V) | 40A @ 240V (7.2V) |
| --- | --- | --- | --- | --- |
| 14 AWG / 2.08 mm² | 47 ft (14 m) | — | 89 ft (27 m) | — |
| 2.5 mm² (IEC) | 56 ft (17 m) | 42 ft (13 m) | 107 ft (33 m) | — |
| 12 AWG / 3.31 mm² | 74 ft (23 m) | 56 ft (17 m) | 142 ft (43 m) | — |
| 10 AWG / 5.26 mm² | 118 ft (36 m) | 89 ft (27 m) | 226 ft (69 m) | 89 ft (27 m) |
| 6 AWG / 13.3 mm² | 299 ft (91 m) | 224 ft (68 m) | 571 ft (174 m) | 224 ft (68 m) |

### Key Answers
- **What is the maximum acceptable voltage drop?** Both the US NEC and IEC/BS 7671 guidelines recommend keeping branch-circuit voltage drop at or below 3% (and feeder plus branch combined at or below 5%).
- **Do I enter one-way distance or round-trip wire length?** Enter the one-way distance from panel to load. The formula automatically multiplies by 2 for single-phase/DC out-and-back conductors (or √3 for balanced 3-phase).
- **Why is voltage drop much worse on 12V DC solar and camper wiring?** Losing just 1.2 V on a 240 V circuit is only 0.5%, whereas losing 1.2 V on a 12 V DC battery cable is a massive 10% drop that trips inverters early.
- **When do I need to upsize aluminum wire compared with copper?** Aluminum has ~61% of copper’s conductivity, so you typically step up two AWG sizes (for example 6 AWG aluminum in place of 8 AWG copper) for equal voltage drop.
