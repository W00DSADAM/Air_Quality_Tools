# Air Quality Tools

Web calculators that apply EPA's Air Quality Index (AQI) rules the same way every time and show their work. There's nothing to install: open the live site in any web browser.

**Live site:** https://w00dsadam.github.io/Air_Quality_Tools/

## Tools

| Tool | What it does |
|---|---|
| [NowCast](https://w00dsadam.github.io/Air_Quality_Tools/nowcast.html) | 12 hours of PM2.5 or PM10 to a NowCast concentration and AQI, with every step shown |
| [AQI Calculator](https://w00dsadam.github.io/Air_Quality_Tools/aqi.html) | PM2.5, PM10, ozone (8-hour and 1-hour), SO2 (1-hour and 24-hour), CO (8-hour) and NO2 (1-hour) to AQI; overall AQI and the pollutant driving it; 8-hour ozone averaging |
| [AQI to Concentration](https://w00dsadam.github.io/Air_Quality_Tools/reverse.html) | One AQI value to the concentration of each pollutant that produces it, with the full range of readings that round to that AQI |
| [Unit Conversion](https://w00dsadam.github.io/Air_Quality_Tools/units.html) | Solar radiation, flow, standard flow (sccm/SLPM), pressure, wind speed and direction, temperature, actual-to-standard flow, and difference / percent difference checks (gas, sensors, BAM flow, temperature, pressure, solar, MFCs) |
| [Gas Phase Titration](https://w00dsadam.github.io/Air_Quality_Tools/gpt.html) | Starting NO, NO2 made, converter efficiency, and the reaction chamber check for an NO2 calibration (40 CFR Part 50, Appendix F) |
| [Air Quality Map](https://w00dsadam.github.io/Air_Quality_Tools/map.html) | Idaho DEQ's live air monitoring map and ALERTWest cameras, shown inside the site |

## Documentation

- [Overview](https://w00dsadam.github.io/Air_Quality_Tools/overview.html): what the tools do, how they were verified, and their limits
- [User guide](https://w00dsadam.github.io/Air_Quality_Tools/user-guide.txt): how to use each tool, use cases, and every test case with its result

## How the tools were checked

- **272 of 272 test cases pass.** Each one was run on the live pages and compared with an answer worked out separately from the EPA rules or exact unit definitions.
- **NowCast** matched AirNow on about 15,000 hours of PM2.5 data.
- **AQI to Concentration:** every value it shows converts back to exactly the AQI entered, which was checked for all 2,958 AQI and pollutant combinations. It matches AirNow's AQI to Concentration calculator, except where AirNow's own number would give a lower AQI (see section 3a of the user guide).
- **Difference / Percent Difference:** the MFC options match the MFC verification spreadsheet on every row checked, and the temperature and pressure options match the BAM calibration form.

## Limits
- The AQI calculator converts averages you enter; it does not average 24 hours of PM or SO2.
- These tools support analysis and checking. Official values come from AQS and AirNow.

## Files

| File | Purpose |
|---|---|
| `index.html` | Home page with links to every tool |
| `nowcast.html`, `aqi.html`, `reverse.html`, `units.html`, `gpt.html`, `map.html` | The tools |
| `overview.html` | One-page summary for sharing |
| `user-guide.txt` | Full instructions and test results |
| `style.css`, `favicon.svg` | Shared styles and site icon |

## Sources

- [40 CFR Part 58, Appendix G](https://www.ecfr.gov/current/title-40/part-58): AQI breakpoints (2024 update) and reporting rules
- [40 CFR Part 50, Appendix U](https://www.ecfr.gov/current/title-40/part-50): 8-hour ozone averages
- [40 CFR 50.3](https://www.ecfr.gov/current/title-40/section-50.3): standard conditions (25 °C, 760 mmHg)
- [EPA AirNow AQI calculators](https://www.airnow.gov/aqi/aqi-calculator/)
-  [40 CFR Part 50, Appendix F](https://www.ecfr.gov/current/title-40/part-50): gas phase titration for NO2 calibration
- [40 CFR Part 58, Appendix A](https://www.ecfr.gov/current/title-40/part-58): percent difference for QC checks
