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
  { name: "Pregnancy Due Date Calculator", url: "pregnancy-due-date-calculator/", cat: "Health" },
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
  { name: "Concrete Calculator", url: "concrete-calculator/", kw: "cement sand gravel aggregate slab footing mix construction cum", cat: "Utilities" },
  { name: "Paint Calculator", url: "paint-calculator/", kw: "paint litres room wall coats", cat: "Property" },
  { name: "Tile Calculator", url: "tile-calculator/", kw: "tiles floor wall boxes grout", cat: "Property" },
  { name: "Brick Calculator", url: "brick-calculator/", kw: "bricks wall mortar cement sand", cat: "Property" },
  { name: "Concrete & Cement Calculator", url: "concrete-cement-calculator/", kw: "concrete cement slab beam column footing", cat: "Property" },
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

/* ---- Field error helper ---- */
function setFieldError(fieldId, message){
  const field = document.getElementById(fieldId);
  if(!field) return;
  const wrap = field.closest(".field");
  const err = wrap ? wrap.querySelector(".error-msg") : null;
  if(message){
    if(wrap) wrap.classList.add("invalid");
    if(err) err.textContent = message;
    field.setAttribute("aria-invalid","true");
  } else {
    if(wrap) wrap.classList.remove("invalid");
    if(err) err.textContent = "";
    field.removeAttribute("aria-invalid");
  }
}
function clearAllErrors(formEl){
  formEl.querySelectorAll(".field").forEach(f=>{
    f.classList.remove("invalid");
    const err = f.querySelector(".error-msg");
    if(err) err.textContent = "";
  });
}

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

  /* Generic Reset button: clears a given form & hides its result box */
  document.querySelectorAll("[data-reset-form]").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const form = document.getElementById(btn.getAttribute("data-reset-form"));
      if(form){
        form.reset();
        clearAllErrors(form);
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
      if(target) copyResultText(target.getAttribute("data-copy-text") || target.textContent.trim());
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
