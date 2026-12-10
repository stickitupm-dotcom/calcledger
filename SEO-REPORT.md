# Calaura: 33-calculator update report

Date: 2026-10-10. Nothing was committed or pushed. The site is static HTML/CSS/JS with no new dependencies, libraries, trackers or external requests.

## What was added

| New calculator | URL | Category |
|---|---|---|
| Gold Jewellery Price Calculator | /gold-jewellery-price-calculator/ | Islamic Finance |
| Solar System Size & Payback Calculator | /solar-system-calculator/ | Utilities |
| Electricity Bill & Appliance Cost Calculator | /electricity-bill-calculator/ | Utilities |
| Pregnancy Due Date Calculator | /pregnancy-due-date-calculator/ | Health |
| Hijri ⇄ Gregorian Date Converter | /hijri-date-converter/ | Daily Tools |

Counts are now 33 total: Utilities 7, Daily Tools 6, Health 6, Education & Math 5, Islamic Finance 9.

## Test cases (all verified in a real browser)

- Gold: 10 g, 22K, 20,000/g, 10% making → gold value 183,333.33, making 18,333.33, total 201,666.67.
- Solar: 600 units/month → 20 kWh/day, 5.33 kW array, 10 panels of 550 W; payback 4.1 years on the example in the page.
- Electricity: 1,500 W AC × 8 h × 30 days → 360 units.
- Pregnancy: LMP 2026-01-01, 28-day cycle → Thursday, 8 October 2026 (35-day cycle → 15 October).
- Hijri: 1 Ramadan 1447 = 18 Feb 2026; 10 Dhul Hijjah 1447 = 27 May 2026; −1 day adjustment moves it to 28 May.

## SEO audit: problems found and fixes

| Problem | Fix |
|---|---|
| 20 titles over 60 characters and 22 descriptions outside 120–155 characters | Rewrote them; a script now checks every page. |
| Calculator schema used SoftwareApplication with OS "Web" | Now WebApplication with operatingSystem "Any" and a free offer on all 36 calculators. |
| No apple-touch-icon or theme-color | Added to every page; manifest start_url fixed and PNG icon added. |
| No vercel.json, so /page/index.html was also reachable (duplicate URL) | Added cleanUrls + trailingSlash (see decisions below). |
| WebPage JSON-LD sometimes differed from the page title/description | Synced on every page. |
| Mobile: header overflowed at 375 px; hub grids stayed 3 columns; result rows could not wrap | Fixed in CSS. |
| Homepage featured/recent lists and counts were stale | Updated to 33 and the new calculators. |

Checks that pass: 46 pages, 0 duplicate titles/descriptions, 0 broken internal links, 0 orphan pages, sitemap = exactly the 46 live pages, all JSON-LD parses, FAQ schema matches visible FAQs, every calculator article has 400+ words.

## Every page: title and meta description

| URL | Title | Description |
|---|---|---|
| / | Calaura – Free Online Calculators: Zakat, Health, Math | 36 free online calculators for zakat, Islamic finance, health, age, percentages and more. Formulas shown, no sign-up, and nothing leaves your browser. |
| /about/ | About Calaura – Free Calculators, No Sign-Up | Learn about Calaura, a free, privacy-first collection of 36 calculators that run in your browser, with formulas and worked examples on every page. |
| /age-calculator/ | Age Calculator – Calculate Your Exact Age | Calaura | Find your exact age in years, months and days from your date of birth, on today's date or any date you choose. Also shows total days and weeks lived. |
| /average-calculator/ | Average Calculator – Find the Mean of Numbers | Calaura | Paste or type a list of numbers to get their average (mean), plus the sum and count. Accepts commas, spaces or new lines. |
| /bmi-calculator/ | BMI Calculator – Check Your Body Mass Index | Calaura | Calculate your BMI from height and weight in metric or imperial units and see the standard adult weight category. Informational only, not medical advice. |
| /bmr-calculator/ | BMR Calculator – Basal Metabolic Rate | Calaura | Estimate your basal metabolic rate (calories burned at rest) with the Mifflin-St Jeor equation. A general estimate, not medical advice. |
| /body-fat-calculator/ | Body Fat Calculator – U.S. Navy Method | Calaura | Estimate your body fat percentage with the U.S. Navy tape-measure method from height, neck, waist and hip. A rough guide, not a medical assessment. |
| /calculators/ | All Calculators – Free Online Directory | Calaura | Browse all 36 free Calaura calculators: Islamic finance, health, daily tools, math and utilities. Every result is computed in your browser. |
| /calorie-calculator/ | Calorie Calculator – Daily Calorie Needs (TDEE) | Calaura | Estimate your daily calories to maintain, lose or gain weight from your BMR and activity level. A general estimate, not medical or dietary advice. |
| /contact/ | Contact Calaura – Get in Touch With Our Team | Have a question, suggestion, or found an issue? Contact the Calaura team — we'd love to hear from you and improve our free calculator tools. |
| /daily-tools/ | Daily Tools Calculators – Age, Dates, Percent | Calaura | Everyday calculators: exact age, percentages, days between dates, discounts and time arithmetic. Free, private and calculated in your browser. |
| /date-difference-calculator/ | Date Difference Calculator – Days Between Dates | Calaura | Find the exact number of years, months, weeks and days between two dates. Handy for deadlines, notice periods, contracts and countdowns. |
| /disclaimer/ | Disclaimer – Important Notice for Calaura Users | Calaura's disclaimer: our health, Islamic finance and other calculators give general estimates, not medical, religious, legal or financial advice. |
| /discount-calculator/ | Discount Calculator – Sale Price & Savings | Calaura | Enter an original price and a discount percentage, plus optional sales tax, to see the final sale price and exactly how much you save. Free and instant. |
| /education/ | Math & Education Calculators – GPA, Fractions | Calaura | Math and study calculators: GPA, average, fractions, percentage change and a scientific calculator, each with formulas and worked examples. |
| /electricity-bill-calculator/ | Electricity Bill & Appliance Cost Calculator | Calaura | Estimate your monthly electricity bill and see which appliances cost the most, using flat rates or your own editable unit slabs and taxes. |
| /fraction-calculator/ | Fraction Calculator – Add & Simplify Fractions | Calaura | Add, subtract, multiply or divide two fractions and get the answer in simplest form, with the steps explained. Free, accurate and instant to use. |
| /fuel-consumption-calculator/ | Fuel Consumption Calculator – L/100km & MPG | Calaura | Work out fuel economy in L/100 km and km/L from distance and fuel used, see the MPG (US) equivalent, and estimate trip fuel cost. |
| /gold-jewellery-price-calculator/ | Gold Jewellery Price Calculator | Calaura | Estimate the price of gold jewellery from weight, karat, your 24K rate, making charges, wastage and tax. Works in gram, tola, masha and ratti. |
| /gold-zakat-calculator/ | Gold Zakat Calculator – Calculate Zakat on Gold | Calaura | Calculate zakat on gold by weight, karat and current price. Compares your pure gold to the nisab and estimates the 2.5% due. Estimate only, not a fatwa. |
| /gpa-calculator/ | GPA Calculator – Grade Point Average | Calaura | Calculate your weighted GPA on the 4.0 scale from course grades and credit hours. Add as many courses as you need and see your result instantly. |
| /health/ | Health Calculators – BMI, BMR, Calories | Calaura | Health and fitness calculators for BMI, BMR, daily calories, water intake and ideal weight. General estimates for information only, not medical advice. |
| /hijri-date-converter/ | Hijri to Gregorian Date Converter | Calaura | Convert between Hijri and Gregorian dates with a ±1 day moon-sighting adjustment, see today’s Islamic date and the days to Ramadan and Eid. |
| /ideal-weight-calculator/ | Ideal Weight Calculator – Healthy Weight Range | Calaura | Estimate an ideal body weight from height and sex using the Devine, Robinson, Miller and Hamwi formulas, plus a BMI range. A rough guide only. |
| /islamic-finance-calculators/ | Islamic Finance Calculators – Zakat & More | Calaura | Free Islamic finance calculators: zakat, gold and silver zakat, sukuk, profit sharing, mudarabah, murabaha, gold jewellery and inheritance. Estimates only. |
| /islamic-inheritance-calculator/ | Islamic Inheritance Calculator – Shares | Calaura | Estimate Islamic inheritance shares for a spouse, parents, children and full siblings under classical Sunni rules. Estimate only; verify with a scholar. |
| /islamic-profit-sharing-calculator/ | Islamic Profit Sharing Calculator | Calaura | Split a profit between an investor and an entrepreneur using agreed percentages. Free Islamic profit sharing calculator with instant, clear results. |
| /mudarabah-profit-calculator/ | Mudarabah Profit Calculator – Profit Split | Calaura | Calculate investor and entrepreneur profit in a mudarabah partnership from capital, total profit and agreed ratios, with return on capital. Free. |
| /murabaha-calculator/ | Murabaha Calculator – Financing Payments | Calaura | Calculate murabaha sale price, amount financed and installments from cost, markup, down payment and term. A maths tool, not a Shariah compliance check. |
| /percentage-calculator/ | Percentage Calculator – Percent Change & More | Calaura | Six percentage tools in one: X% of Y, X is what percent of Y, increase or decrease by a percent, percentage change and percentage difference. |
| /percentage-increase-decrease-calculator/ | Percentage Increase & Decrease Calculator | Calaura | Enter an old and a new value to get the percentage change and see whether it is an increase or a decrease. Good for prices, pay and results. |
| /pregnancy-due-date-calculator/ | Pregnancy Due Date Calculator | Calaura | Estimate your pregnancy due date from your last period, conception date, IVF transfer or ultrasound, plus weeks, trimester and key milestone dates. |
| /privacy/ | Privacy Policy – How Calaura Handles Your Data | Read the Calaura privacy policy. Calculators run in your browser, your inputs are not sent to a server, and we only store a theme preference locally. |
| /random-number-generator/ | Random Number Generator – Any Range | Calaura | Generate one or many random numbers between a minimum and maximum, with or without repeats. Uses your browser's pseudo-random generator, not for security. |
| /scientific-calculator/ | Scientific Calculator – Trig, Logs & Roots | Calaura | Online scientific calculator with sin, cos, tan (in degrees), log, ln, square root, powers and π. Works on desktop and mobile. |
| /silver-zakat-calculator/ | Silver Zakat Calculator – Zakat on Silver | Calaura | Calculate zakat on silver by weight, purity and current price. Compare your pure silver with the nisab and estimate 2.5% due. Not a fatwa. |
| /sitemap/ | Sitemap – All Calaura Calculators & Pages | Browse a complete list of every calculator and page on Calaura, organized by category, to quickly find the exact free tool you're looking for. |
| /solar-system-calculator/ | Solar System Size & Payback Calculator | Calaura | Work out how many solar panels, what inverter and battery you need, and the payback period from your monthly units or appliance list. |
| /speed-calculator/ | Speed Calculator – Speed, Distance & Time | Calaura | Solve for speed, distance or time when you know the other two values. Works in km, hours and km/h, and shows mph for speed results. |
| /sukuk-profit-calculator/ | Sukuk Profit Calculator – Estimate Returns | Calaura | Estimate sukuk profit and total value from your investment, expected profit rate, duration and payment frequency. Illustrative, not guaranteed. |
| /terms/ | Terms & Conditions – Calaura | Read the Calaura terms of service for using our free online calculators, including how results should be used and our limits of liability. |
| /time-calculator/ | Time Calculator – Add & Subtract Hours | Calaura | Add or subtract two durations in hours, minutes and seconds. Carries over across 60 seconds and 60 minutes and shows negative results. |
| /unit-converter/ | Unit Converter – Length, Weight, Volume | Calaura | Convert length, weight, volume and temperature between metric and imperial units. Includes cups, tablespoons, litres, miles, pounds and Celsius/Fahrenheit. |
| /utilities/ | Utility Calculators – Units, Speed, Fuel | Calaura | Free utility calculators: unit converter for length, weight, volume and temperature, speed, fuel consumption, body fat and a random number generator. |
| /water-intake-calculator/ | Water Intake Calculator – Daily Hydration Goal | Calaura | Estimate your daily water target in litres from your body weight, exercise time and climate. A general hydration guide, not medical advice. |
| /zakat-calculator/ | Zakat Calculator – Calculate Your Zakat Online | Calaura | Free zakat calculator: add cash, bank savings, gold, silver, investments and debts to estimate zakat at 2.5% against the nisab. Estimate only, not a fatwa. |

## Not done / needs your decision

- **Lighthouse was not run.** The sandbox has no Lighthouse or network. Please run PageSpeed Insights on the homepage and two calculators after deploying.
- **vercel.json** (cleanUrls + trailingSlash) is new. It should 308-redirect /page/index.html to /page/. Check it on a Vercel preview before production.
- **Per-category OG images** were not made. All pages share one og-image.png.
- **Tariff values:** the electricity slab table is pre-filled with clearly labelled example numbers (100@10, 200@15, 300@20, 700@28, then 35). Replace them if you want Pakistani tariffs as defaults, but they change often.
- **Search box:** the homepage search only filters calculator names, so no SearchAction schema was added.
- **Hijri converter** relies on the browser’s Umm al-Qura data (about 1900–2076); older browsers show a clear fallback message.
- **Pregnancy dates** use the standard Naegele rules; a doctor’s ultrasound dating takes precedence.
- **Solar:** no panel degradation, shading or tariff growth is modelled, and the page says so.

## Update 2026-10-18 – changes from Search Console / Bing data
- Percentage calculator: new title/description around "X out of Y" and fractions, quick-answer fraction table, four exact-phrase FAQs (2/45, 1/18, 120/180, 18/20).
- New page /fraction-to-percentage-calculator/.
- Fuel consumption calculator: new title/description, MPG ⇄ L/100km ⇄ km/L conversion tables, trip-fuel section, typical-consumption table, extra "Convert & Plan a Trip" calculator, six new FAQs.
- New page /land-area-converter/ (kanal, marla, sq ft, sq m, sq yd, acre, plot length × width).
- New page /concrete-calculator/ (cement bags, sand, aggregate by mix ratio).
- Speed, random number generator and sukuk pages: added worked-example sections and FAQs.
- Search dropdown fixed (hero overflow clipping), keyword-aware ranking added to search.
- Dark theme and theme toggle removed; single light theme.
- All three new pages added to sitemap.xml, HTML sitemap, /calculators/, category hubs, homepage list and the search index.

## Update 2026-12-08
- Property & Construction pages (hub + 5 calculators) added to sitemap.xml, HTML sitemap, /calculators/, homepage, footer and search.
- Calculator count corrected to 41.
- Organization logo changed to PNG; 404 page now uses root-relative asset paths.
- Merged /concrete-cement-calculator/ into /concrete-calculator/ with a redirect; calculator count is now 40.

- Removed the pregnancy due date calculator (39 calculators now).
- Added FAQs with FAQ schema to six category pages.
- Restyled calculator inputs.

## Update 2026-12-09
- Added /staircase-calculator/ (40 calculators). Brick calculator now takes doors and windows by quantity and size. Concrete, tile and paint were already complete and were left as they were.

## 2026-12-09 pass: five new calculators and on-page fixes

- Added: Dimensional Weight, Import Landed Cost, Inventory Reorder, Break-Even (new "Business & Logistics" category at /business-logistics-calculators/) and Battery Backup (Utilities).
- Added to sitemap.xml, sitemap page, directory, homepage, search index, related-calculator links, nav and footer.
- Footer column headings changed from h4 to styled paragraphs to fix h2 to h4 heading skips; font stylesheet on info pages now loads without blocking render; staircase meta description shortened; old concrete-cement stub set to noindex, follow.
- Desktop header nav compacted so ten links fit on one line.
- Off-page: nothing could be verified from public sources (see the separate off-page report). No metrics are claimed.
