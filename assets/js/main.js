/* ==========================================================================
   Calaura — main.js
   Site-wide behaviour: mobile nav, search, toast, helpers.
   No external libraries. No data is ever sent anywhere — everything below
   runs locally in the visitor's browser.
   ========================================================================== */

/* ---- Calculator index used for the live search box (kept tiny & static) ----
   NOTE: urls are stored RELATIVE TO THE SITE ROOT (no leading slash). The
   previous version hard-coded a leading "/", which broke every search
   result link unless the site was hosted exactly at a domain root — opening
   the site locally or from a subfolder/subpath made every click 404. The
   click handler below now resolves these against the page's actual depth. */
const CALC_INDEX = [
  { name: "Zakat Calculator", url: "zakat-calculator/", kw: "zakat nisab 2.5% wealth sadaqah", cat: "Islamic Finance" },
  { name: "Gold Zakat Calculator", url: "gold-zakat-calculator/", kw: "gold nisab tola", cat: "Islamic Finance" },
  { name: "Silver Zakat Calculator", url: "silver-zakat-calculator/", kw: "silver nisab tola", cat: "Islamic Finance" },
  { name: "Sukuk Profit Calculator", url: "sukuk-profit-calculator/", kw: "sukuk bond profit rate islamic", cat: "Islamic Finance" },
  { name: "Islamic Profit Sharing Calculator", url: "islamic-profit-sharing-calculator/", cat: "Islamic Finance" },
  { name: "Mudarabah Profit Calculator", url: "mudarabah-profit-calculator/", cat: "Islamic Finance" },
  { name: "Murabaha Calculator", url: "murabaha-calculator/", cat: "Islamic Finance" },
  { name: "Islamic Inheritance Calculator", url: "islamic-inheritance-calculator/", kw: "inheritance faraid mirath will heirs", cat: "Islamic Finance" },
  { name: "Gold Jewellery Price Calculator", url: "gold-jewellery-price-calculator/", cat: "Islamic Finance" },
  { name: "Age Calculator", url: "age-calculator/", kw: "birthday years months days dob", cat: "Daily Tools" },
  { name: "Percentage Calculator", url: "percentage-calculator/", kw: "percent percentage fraction out of ratio", cat: "Daily Tools" },
  { name: "Fraction to Percentage Calculator", url: "fraction-to-percentage-calculator/", kw: "fraction to percent out of 2/45 1/18 ratio convert", cat: "Daily Tools" },
  { name: "Date Difference Calculator", url: "date-difference-calculator/", kw: "days between dates duration", cat: "Daily Tools" },
  { name: "Discount Calculator", url: "discount-calculator/", kw: "sale price off savings", cat: "Daily Tools" },
  { name: "Time Calculator", url: "time-calculator/", kw: "hours minutes add subtract", cat: "Daily Tools" },
  { name: "Hijri ⇄ Gregorian Date Converter", url: "hijri-date-converter/", kw: "hijri islamic calendar gregorian", cat: "Daily Tools" },
  { name: "BMI Calculator", url: "bmi-calculator/", kw: "body mass index weight height", cat: "Health" },
  { name: "BMR Calculator", url: "bmr-calculator/", cat: "Health" },
  { name: "Water Intake Calculator", url: "water-intake-calculator/", cat: "Health" },
  { name: "Calorie Calculator", url: "calorie-calculator/", cat: "Health" },
  { name: "Ideal Weight Calculator", url: "ideal-weight-calculator/", cat: "Health" },
  
  { name: "GPA Calculator", url: "gpa-calculator/", kw: "grade point average marks", cat: "Education" },
  { name: "Average Calculator", url: "average-calculator/", kw: "mean median mode data", cat: "Education" },
  { name: "Percentage Increase & Decrease Calculator", url: "percentage-increase-decrease-calculator/", kw: "percent change growth", cat: "Education" },
  { name: "Scientific Calculator", url: "scientific-calculator/", kw: "sin cos tan log math", cat: "Education" },
  { name: "Fraction Calculator", url: "fraction-calculator/", kw: "fractions add multiply divide", cat: "Education" },
  { name: "Unit Converter", url: "unit-converter/", kw: "length weight volume temperature convert", cat: "Utilities" },
  { name: "Land Area Converter", url: "land-area-converter/", kw: "kanal marla plot sqft area acre sq m land converter", cat: "Utilities" },
  { name: "Speed Calculator", url: "speed-calculator/", kw: "speed distance time velocity km/h m/s", cat: "Utilities" },
  { name: "Fuel Consumption Calculator", url: "fuel-consumption-calculator/", kw: "fuel mpg l/100km km/l petrol diesel mileage", cat: "Utilities" },
  { name: "Body Fat Calculator", url: "body-fat-calculator/", kw: "fat percentage", cat: "Utilities" },
  { name: "Random Number Generator", url: "random-number-generator/", kw: "random numbers dice lottery", cat: "Utilities" },
  { name: "Solar System Size & Payback Calculator", url: "solar-system-calculator/", kw: "solar panel payback kw", cat: "Utilities" },
  { name: "Electricity Bill & Appliance Cost Calculator", url: "electricity-bill-calculator/", kw: "electricity units appliance cost watts", cat: "Utilities" },
  { name: "Concrete Calculator", url: "concrete-calculator/", kw: "cement sand gravel aggregate slab footing mix construction cum beam column", cat: "Utilities" },
  { name: "Paint Calculator", url: "paint-calculator/", kw: "paint litres room wall coats", cat: "Property" },
  { name: "Tile Calculator", url: "tile-calculator/", kw: "tiles floor wall boxes grout", cat: "Property" },
  { name: "Brick Calculator", url: "brick-calculator/", kw: "bricks wall mortar cement sand", cat: "Property" },
  { name: "Staircase Calculator", url: "staircase-calculator/", kw: "stairs steps riser tread rise run angle stringer staircase", cat: "Property" },
  { name: "Dimensional Weight Calculator", url: "dimensional-weight-calculator/", kw: "dimensional volumetric weight billable chargeable shipping parcel courier divisor freight", cat: "Business" },
  { name: "Import Landed Cost Calculator", url: "import-landed-cost-calculator/", kw: "landed cost import customs duty tax freight insurance cost per unit", cat: "Business" },
  { name: "Inventory Reorder Calculator", url: "inventory-reorder-calculator/", kw: "inventory reorder point safety stock lead time stock-out order quantity", cat: "Business" },
  { name: "Battery Backup Calculator", url: "battery-backup-calculator/", kw: "battery backup ups inverter ah wh runtime load watts power cut", cat: "Utilities" },
  { name: "Break-Even Calculator", url: "break-even-calculator/", kw: "break even point fixed costs variable cost contribution margin profit units revenue", cat: "Business" },
  { name: "Rent vs Buy Calculator", url: "rent-vs-buy-calculator/", kw: "rent buy house property loan", cat: "Property" }
];

/* All non-home pages now live one folder below the root (e.g. /age-calculator/),
   so the index page is always reachable with a single "../" hop from there. */
function resolveCalcUrl(url){
  const segments = window.location.pathname.split("/").filter(Boolean);
  const atRoot = segments.length === 0 || segments[0] === "index.html";
  return atRoot ? url : "../" + url;
}

/* ---- Toast ---- */
let toastTimer = null;
function showToast(message){
  let el = document.querySelector(".toast");
  if(!el){
    el = document.createElement("div");
    el.className = "toast";
    document.body.appendChild(el);
  }
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> el.classList.remove("show"), 2200);
}

/* ---- Copy-to-clipboard helper used by every calculator ---- */
function copyResultText(text){
  if(!text){ return; }
  if(navigator.clipboard && navigator.clipboard.writeText){
    navigator.clipboard.writeText(text).then(()=> showToast("Result copied to clipboard"))
      .catch(()=> fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}
function fallbackCopy(text){
  const ta = document.createElement("textarea");
  ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
  document.body.appendChild(ta); ta.select();
  try{ document.execCommand("copy"); showToast("Result copied to clipboard"); }catch(e){ showToast("Could not copy — please copy manually"); }
  document.body.removeChild(ta);
}

/* ---- Field errors ---- */
function errorSlot(field){
  const wrap = field.closest(".field, .app-cell") || field.closest(".slab-row") || field.parentElement;
  let slot = wrap.querySelector(".error-msg");
  if(!slot){
    slot = document.createElement("span");
    slot.className = "error-msg";
    wrap.appendChild(slot);
  }
  slot.setAttribute("role", "alert");
  return { wrap, slot };
}
function showFieldError(field, message, source){
  if(!message && !field.hasAttribute("aria-invalid")) return;
  const { wrap, slot } = errorSlot(field);
  if(message){
    wrap.classList.add("invalid");
    field.setAttribute("aria-invalid", "true");
    field.dataset.errorSource = source || "page";
    slot.textContent = message;
  } else {
    field.removeAttribute("aria-invalid");
    delete field.dataset.errorSource;
    if(!wrap.querySelector('[aria-invalid="true"]')){
      wrap.classList.remove("invalid");
      slot.textContent = "";
    }
  }
}
function setFieldError(fieldId, message){
  const field = document.getElementById(fieldId);
  if(field) showFieldError(field, message, "page");
}
function clearAllErrors(formEl){
  formEl.querySelectorAll(".invalid").forEach(el => el.classList.remove("invalid"));
  formEl.querySelectorAll("[aria-invalid]").forEach(el => el.removeAttribute("aria-invalid"));
  formEl.querySelectorAll(".error-msg").forEach(el => el.textContent = "");
}

/* ---- Input validation shared by every calculator ----
   Rules are listed per form. Number fields are non-negative unless marked
   neg; step="1" fields must be whole numbers. Checks run while typing, on
   paste, on leaving a field and again before any calculation. Nothing the
   visitor types is ever rewritten: bad input is refused or flagged. */
(function(){
  const LIMIT = 1e15;
  const pos = max => max === undefined ? { gt: 0 } : { gt: 0, max };
  const upto = max => ({ max });
  const signed = { neg: true };
  const body = { weight: pos(500), height: pos(300), age: pos(120) };
  const dates = { min: "1000-01-01", max: "9999-12-31" };
  const shares = { invp: upto(100), entp: upto(100), mudp: upto(100) };
  const RULES = {
    "age-form": { dob: { min: "1850-01-01", max: "9999-12-31" }, asof: dates },
    "date-difference-form": { start: dates, end: dates },
    "average-form": { "avg-numbers": { list: true } },
    "bmi-form": { weight: pos(1000), height: pos(300) },
    "bmr-form": body,
    "calorie-form": body,
    "ideal-weight-form": { height: { min: 50, max: 272 } },
    "water-intake-form": { weight: pos(500), exercise: { optional: true, max: 1440 } },
    "bf-form": { "bf-height": pos(300), "bf-neck": pos(500), "bf-waist": pos(500), "bf-hip": pos(500) },
    "discount-form": { discount: upto(100), tax: { optional: true, max: 100 } },
    "fraction-form": { n1: { neg: true, int: true }, d1: { neg: true, int: true }, n2: { neg: true, int: true }, d2: { neg: true, int: true } },
    "frac-form": { "fr-n": signed, "fr-d": signed },
    "percentage-form": { x: { neg: true, sci: true }, y: { neg: true, sci: true } },
    "percentage-increase-decrease-form": { old: signed, new_: signed },
    "fuel-form": { "f-distance": pos(), "f-fuel": pos() },
    "fuel-tools-form": { "ft-a": pos(), "ft-b": pos() },
    "rng-form": { "rng-min": { neg: true, int: true, min: -1000000000, max: 1000000000 }, "rng-max": { neg: true, int: true, min: -1000000000, max: 1000000000 }, "rng-count": { int: true, min: 1, max: 1000 } },
    "speed-form": { "s-distance": { sci: true }, "s-time": { sci: true }, "s-speed": { sci: true } },
    "unit-form": { "u-value": { neg: true, sci: true } },
    "time-form": { h1: { optional: true }, m1: { optional: true }, s1: { optional: true }, h2: { optional: true }, m2: { optional: true }, s2: { optional: true } },
    "conc-form": { "c-vol": pos(), "c-dia": pos(), "c-hgt": pos(), "c-len": pos(), "c-wid": pos(), "c-thk": pos(), "c-waste": upto(100), "c-dry": pos(5) },
    "land-form": { "l-len": pos(), "l-wid": pos() },
    "brick-form": { len: pos(), ht: pos(), bl: pos(), bw: pos(), bh: pos(), waste: upto(50), bdn: upto(1000), bwn: upto(1000) },
    "paint-form": { l: pos(), w: pos(), h: pos(), coats: pos(6), cov: pos(), waste: upto(50) },
    "tile-form": { l: pos(), w: pos(), tl: pos(), tw: pos(), gap: upto(30), waste: upto(50) },
    "rvb-form": { price: pos(), down: upto(100), rate: upto(100), term: pos(40), buycost: upto(20), sellcost: upto(20), maint: upto(10), growth: { neg: true, min: -20, max: 30 }, rent: pos(), rise: upto(30), invest: upto(30), years: pos(40) },
    "elec-form": { fixed: {}, tax: upto(100), rate: pos(), "a-hours": upto(24), "a-days": upto(31) },
    "solar-form": { units: pos(), sun: pos(12), eff: pos(100), panelw: pos(), bhours: upto(72), rate: pos(), "a-hours": upto(24), "a-days": upto(31) },
    "hijri-form": { gdate: { min: "1900-01-01", max: "2076-12-31" }, hy: { min: 1318, max: 1500 }, hd: { min: 1, max: 30 } },
    "inh-form": { estate: pos(), wives: { min: 1, max: 4 }, sons: upto(100), daughters: upto(100), brothers: upto(100), sisters: upto(100) },
    "mur-form": { cost: pos(), n: pos(600) },
    "mud-form": Object.assign({ capital: pos() }, shares),
    "share-form": shares,
    "gold-form": { w: pos(), price: pos(), nisab: pos() },
    "silver-form": { w: pos(), price: pos(), nisab: pos(), purity: pos(100) },
    "gj-form": { w: pos(), rate: pos(), wastage: upto(100), tax: upto(100) },
    "sukuk-form": { amount: pos(), rate: upto(100), dur: pos(1200) },
    "stair-form": { h: pos(), riser: pos(), steps: { int: true, min: 1, max: 200 }, tread: pos(), space: { optional: true, gt: 0 }, "g-riser": pos(), "g-tread": pos(), "g-cmin": pos(), "g-cmax": pos() },
    "dw-form": { l: pos(), w: pos(), h: pos(), aw: { gt: undefined }, pieces: { int: true, min: 1, max: 100000 }, divisor: pos() },
    "lc-form": { price: pos(), qty: { int: true, min: 1 }, duty: upto(1000), tax: upto(1000) },
    "ir-form": { d: pos(), lead: pos(), pack: { int: true, min: 1 } },
    "battery-form": { cap: pos(), volt: pos(1000), count: { int: true, min: 1, max: 1000 }, eff: pos(100), dod: pos(100), target: { optional: true, gt: 0 }, "a-qty": { int: true } },
    "be-form": { fixed: pos(), price: pos(), vc: {} },
    "zakat-form": { custom: pos() }
  };

  const isField = el => el && el.matches && el.matches("main form input, main form textarea") &&
    !/^(checkbox|radio|hidden|submit|button|search)$/.test(el.type);
  const visible = el => !el.closest("[hidden]") && el.getClientRects().length > 0;

  function rulesFor(el){
    const table = RULES[el.form && el.form.id] || {};
    const key = table[el.id] ? el.id : [...el.classList].find(c => table[c]);
    const r = Object.assign({}, table[key]);
    if(el.type === "number"){
      const min = el.getAttribute("min"), max = el.getAttribute("max");
      if(r.min === undefined && min !== null) r.min = Number(min);
      if(r.max === undefined && max !== null) r.max = Number(max);
      if(el.getAttribute("step") === "1") r.int = true;
      if(r.neg !== true && !(r.min > 0)) r.min = 0;
    }
    if(el.id === "cur") r.currency = true;
    r.required = !r.optional && el.required;
    return r;
  }

  function labelOf(el){
    const wrap = el.closest(".field, .app-cell");
    const node = wrap && wrap.querySelector("label, .field-title, span");
    const text = (node ? node.textContent : el.getAttribute("aria-label") || "").replace(/\s*\(.*?\)\s*/g, " ").trim();
    return text || "This field";
  }

  const numberPattern = r => r.sci ? /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/ : /^[+-]?(\d+(\.\d*)?|\.\d+)$/;

  /* stage: "input" while typing, "blur" on leaving, "submit" before calculating */
  function check(el, stage){
    const r = rulesFor(el), v = el.value.trim(), done = stage !== "input";
    const needed = r.required && (stage === "submit" || (el.form.dataset.tried && stage === "input"));
    if(el.validity.badInput) return el.type === "date" ? "Enter a complete, valid date." : "Enter a valid number, such as 12 or 12.5.";
    if(v === "") return needed ? labelOf(el) + " is required." : "";
    if(el.type === "number"){
      const n = Number(v);
      if(!isFinite(n) || Math.abs(n) > LIMIT) return "That number is too large.";
      if(r.int && !Number.isInteger(n)) return "Enter a whole number.";
      if(!r.neg && n < 0) return "Value cannot be negative.";
      if(r.max !== undefined && n > r.max) return "Enter " + r.max + " or less.";
      if(done && r.min !== undefined && n < r.min) return "Enter " + r.min + " or more.";
      if(done && r.gt !== undefined && n <= r.gt) return "Enter a value greater than " + r.gt + ".";
    } else if(el.type === "date"){
      if(done && r.min && v < r.min) return "Enter a date on or after " + r.min + ".";
      if(done && r.max && v > r.max) return "Enter a date on or before " + r.max + ".";
    } else if(r.currency){
      if(!/^[A-Za-z$€£¥₨₹. ]{0,5}$/.test(v)) return "Use up to 5 letters or a currency symbol, such as PKR.";
    } else if(r.list){
      const parts = el.value.split(/[\s,]+/);
      if(!done) parts.pop();
      const bad = parts.filter(t => t && !(numberPattern({ sci: true }).test(t) && isFinite(Number(t))));
      if(bad.length) return "Not a number: " + bad.slice(0, 3).join(", ") + ". Separate numbers with commas, spaces or new lines.";
    }
    return "";
  }

  function refusedChar(text, r){
    for(const c of text){
      if(/\d/.test(c)) continue;
      if(c === "." && !r.int) continue;
      if(c === "-" && (r.neg || r.sci)) continue;
      if((c === "+" || c === "e" || c === "E") && r.sci) continue;
      if(c === ",") return "Use a dot for decimals and leave out commas.";
      if(c === ".") return "Enter a whole number, without decimals.";
      if(c === "-") return "Negative values are not allowed here.";
      if(/[a-z]/i.test(c)) return "Letters are not allowed here. Enter numbers only.";
      return "That character is not allowed in a number.";
    }
    return "";
  }

  function blockTyping(e, text){
    const el = e.target;
    if(!isField(el) || el.type !== "number" || !text) return;
    const message = refusedChar(text, rulesFor(el));
    if(message){ e.preventDefault(); showFieldError(el, message, "typed"); }
  }
  document.addEventListener("keydown", e => {
    if(e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) blockTyping(e, e.key);
  }, true);
  document.addEventListener("beforeinput", e => {
    if(e.inputType === "insertText") blockTyping(e, e.data);
  }, true);

  function blockPaste(e, data){
    const el = e.target;
    if(!isField(el) || el.type !== "number" || !data) return;
    const text = data.getData("text").trim();
    if(!numberPattern(rulesFor(el)).test(text)){
      e.preventDefault();
      const shown = text.length > 20 ? text.slice(0, 20) + "…" : text;
      showFieldError(el, "“" + shown + "” was not pasted: it is not a plain number.", "typed");
    }
  }
  document.addEventListener("paste", e => blockPaste(e, e.clipboardData), true);
  document.addEventListener("drop", e => blockPaste(e, e.dataTransfer), true);

  function onEdit(e){
    const el = e.target;
    if(!el.form || !el.closest("main")) return;
    if(isField(el)) showFieldError(el, check(el, "input"), "rule");
    /* Other flagged fields (including cross-field ones) clear once they are fine. */
    el.form.querySelectorAll('[aria-invalid="true"]').forEach(other => {
      if(other !== el && isField(other) && !check(other, "submit")) showFieldError(other, "");
    });
  }
  document.addEventListener("input", onEdit);
  document.addEventListener("change", onEdit);

  document.addEventListener("focusout", e => {
    const el = e.target;
    if(!isField(el)) return;
    const message = check(el, "blur");
    if(message) showFieldError(el, message, "rule");
    else if(el.dataset.errorSource === "typed" || (el.dataset.errorSource === "rule" && el.value !== "")) showFieldError(el, "");
  });

  /* Keyboards on phones. Signed fields keep the default so "-" is available. */
  function setKeyboard(el){
    if(!isField(el) || el.type !== "number") return;
    const r = rulesFor(el);
    if(r.neg || r.sci) el.removeAttribute("inputmode");
    else el.setAttribute("inputmode", r.int ? "numeric" : "decimal");
  }
  document.addEventListener("focusin", e => setKeyboard(e.target));
  document.addEventListener("DOMContentLoaded", () => document.querySelectorAll("main form input").forEach(setKeyboard));

  /* Checks that involve more than one field. Return [element, message] or null. */
  const $ = id => document.getElementById(id);
  const FORM_CHECKS = {
    "time-form": () => ["h1","m1","s1","h2","m2","s2"].every(id => $(id).value === "") ? [$("h1"), "Enter at least one time value."] : null,
    "unit-form": () => {
      const el = $("u-value"), v = Number(el.value);
      if($("u-category").value !== "temperature") return v < 0 ? [el, "Length, weight and volume cannot be negative."] : null;
      const zero = { c: -273.15, f: -459.67, k: 0 }[$("u-from").value];
      return v < zero ? [el, "That is below absolute zero (" + zero + ")."] : null;
    },
    "gpa-form": form => {
      const all = [...form.querySelectorAll(".gpa-credits")];
      return all.some(i => Number(i.value) > 0) ? null : [all[0], "Enter credit hours above 0 for at least one course."];
    },
    "rng-form": () => $("rng-unique").value === "no" && Number($("rng-max").value) - Number($("rng-min").value) >= 1000000
      ? [$("rng-max"), "For unique numbers, keep the range within 1,000,000."] : null
  };

  function hideResult(form){
    const panel = form.closest(".calc-panel") || form.parentElement;
    panel.querySelectorAll(".result-box.show").forEach(box => box.classList.remove("show"));
  }

  /* Capture phase on document: runs before each calculator's own handler. */
  document.addEventListener("submit", e => {
    const form = e.target;
    if(!form.closest("main")) return;
    form.dataset.tried = "1";
    clearAllErrors(form);
    let first = null;
    form.querySelectorAll("input, textarea").forEach(el => {
      if(!isField(el) || !visible(el)) return;
      const message = check(el, "submit");
      if(message){ showFieldError(el, message, "rule"); first = first || el; }
    });
    if(!first && FORM_CHECKS[form.id]){
      const problem = FORM_CHECKS[form.id](form);
      if(problem){ showFieldError(problem[0], problem[1], "page"); first = problem[0]; }
    }
    if(first){
      e.preventDefault();
      e.stopImmediatePropagation();
      hideResult(form);
      first.focus();
    }
  }, true);

  /* Last line of defence: never show NaN, Infinity or undefined as an answer. */
  document.addEventListener("submit", e => {
    const form = e.target;
    if(!form.closest("main")) return;
    const panel = form.closest(".calc-panel") || form.parentElement;
    const box = panel.querySelector(".result-box.show");
    if(box && /NaN|Infinity|undefined|∞/.test(box.textContent)){
      hideResult(form);
      showToast("Those values can’t be calculated. Please check them.");
    }
  });
})();

/* ---- DOM ready: header behaviour shared by every page ---- */
document.addEventListener("DOMContentLoaded", function(){
  const menuBtn = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if(menuBtn && nav){
    menuBtn.addEventListener("click", ()=>{
      const open = nav.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  /* Search — a page can have more than one search box (e.g. the homepage
     header AND hero section), so every box found is wired up individually
     instead of only the first match. */
  document.querySelectorAll(".search-box").forEach(box=>{
    const searchInput = box.querySelector("[data-search-input]");
    const searchResults = box.querySelector("[data-search-results]");
    if(!searchInput || !searchResults) return;
    let active = -1;
    const esc = s => String(s).replace(/[&<>"]/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[ch]));
    const close = ()=>{ searchResults.classList.remove("open"); active = -1; };
    const setActive = (i)=>{
      const items = searchResults.querySelectorAll("a");
      items.forEach(a=>a.classList.remove("active"));
      if(!items.length) return;
      active = (i + items.length) % items.length;
      items[active].classList.add("active");
      items[active].scrollIntoView({block:"nearest"});
    };
    const score = (c, q)=>{
      const name = c.name.toLowerCase(), cat = c.cat.toLowerCase(), kw = (c.kw||"").toLowerCase();
      let s = 0;
      q.split(/\s+/).forEach(t=>{
        if(!t) return;
        if(name.startsWith(t)) s += 6;
        else if(name.includes(t)) s += 4;
        else if(kw.split(/\s+/).some(w=>w.startsWith(t))) s += 3;
        else if(kw.includes(t)) s += 2;
        else if(cat.includes(t)) s += 1;
        else s = -1000;
      });
      return s;
    };
    searchInput.addEventListener("input", ()=>{
      const q = searchInput.value.trim().toLowerCase();
      if(!q){ close(); searchResults.innerHTML=""; return; }
      const matches = CALC_INDEX.map(c=>({c, s:score(c,q)})).filter(x=>x.s>0)
        .sort((a,b)=>b.s-a.s).slice(0,8).map(x=>x.c);
      searchResults.innerHTML = matches.length
        ? matches.map(c => `<a href="${resolveCalcUrl(c.url)}">${esc(c.name)} <span style="color:var(--ink-soft);font-size:.78rem;">— ${esc(c.cat)}</span></a>`).join("")
        : `<div class="sr-empty">No calculators match “${esc(q)}”.</div>`;
      searchResults.classList.add("open");
      active = -1;
    });
    searchInput.addEventListener("keydown", (e)=>{
      if(!searchResults.classList.contains("open")) return;
      if(e.key === "ArrowDown"){ e.preventDefault(); setActive(active + 1); }
      else if(e.key === "ArrowUp"){ e.preventDefault(); setActive(active - 1); }
      else if(e.key === "Enter"){
        const items = searchResults.querySelectorAll("a");
        const target = items[active >= 0 ? active : 0];
        if(target){ e.preventDefault(); window.location.href = target.getAttribute("href"); }
      }
      else if(e.key === "Escape"){ close(); }
    });
    document.addEventListener("click", (e)=>{
      if(!box.contains(e.target)) close();
    });
  });

  /* Homepage category filter chips */
  const chips = document.querySelectorAll("[data-filter-chip]");
  const cards = document.querySelectorAll("[data-cat]");
  if(chips.length && cards.length){
    chips.forEach(chip=>{
      chip.addEventListener("click", ()=>{
        chips.forEach(c=>c.classList.remove("active"));
        chip.classList.add("active");
        const val = chip.getAttribute("data-filter-chip");
        cards.forEach(card=>{
          card.style.display = (val === "all" || card.getAttribute("data-cat") === val) ? "" : "none";
        });
      });
    });
  }

  /* Homepage discovery: text filter plus category chips over the full list */
  const disc = document.querySelector("[data-discover]");
  if(disc){
    const q = disc.querySelector("[data-disc-search]"), cardsAll = [...disc.querySelectorAll("[data-disc-card]")];
    const dChips = [...disc.querySelectorAll("[data-disc-chip]")], count = disc.querySelector("[data-disc-count]"), empty = disc.querySelector("[data-disc-empty]");
    let cat = "all";
    const run = ()=>{
      const terms = q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      let shown = 0;
      cardsAll.forEach(c=>{
        const ok = (cat === "all" || c.dataset.cat === cat) && terms.every(t => c.dataset.name.includes(t));
        c.hidden = !ok; if(ok) shown++;
      });
      count.textContent = shown === cardsAll.length ? "Showing all " + shown : "Showing " + shown + " of " + cardsAll.length;
      empty.hidden = shown > 0;
    };
    q.addEventListener("input", run);
    dChips.forEach(ch=>ch.addEventListener("click", ()=>{
      dChips.forEach(c=>c.classList.remove("active")); ch.classList.add("active");
      cat = ch.dataset.discChip; run();
    }));
  }

  /* Generic Reset button: clears a given form & hides its result box */
  document.querySelectorAll("[data-reset-form]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const form = document.getElementById(btn.getAttribute("data-reset-form"));
      if(form){
        form.reset();
        clearAllErrors(form);
        delete form.dataset.tried;
      }
      const resultId = btn.getAttribute("data-reset-result");
      if(resultId){
        const box = document.getElementById(resultId);
        if(box){ box.classList.remove("show"); }
      }
    });
  });

  /* Generic Copy button: copies text content from a target node */
  document.querySelectorAll("[data-copy-target]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const target = document.getElementById(btn.getAttribute("data-copy-target"));
      if(!target) return;
      if(!target.classList.contains("show")){ showToast("Calculate a result first"); return; }
      copyResultText(target.getAttribute("data-copy-text") || target.textContent.trim());
    });
  });

  /* Footer year */
  document.querySelectorAll("[data-year]").forEach(el=> el.textContent = new Date().getFullYear());

  /* Back to top button */
  const toTop = document.querySelector(".back-to-top");
  if(toTop){
    const toggleVisible = ()=> toTop.classList.toggle("show", window.scrollY > 480);
    toggleVisible();
    window.addEventListener("scroll", toggleVisible, { passive: true });
    toTop.addEventListener("click", ()=> window.scrollTo({ top: 0, behavior: "smooth" }));
  }
});
