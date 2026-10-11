/* ==========================================================================
   CalcLedger — main.js
   Site-wide behaviour: theme switching, mobile nav, search, toast, helpers.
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
  { name: "Zakat Calculator", url: "zakat-calculator/", cat: "Islamic Finance" },
  { name: "Gold Zakat Calculator", url: "gold-zakat-calculator/", cat: "Islamic Finance" },
  { name: "Silver Zakat Calculator", url: "silver-zakat-calculator/", cat: "Islamic Finance" },
  { name: "Sukuk Profit Calculator", url: "sukuk-profit-calculator/", cat: "Islamic Finance" },
  { name: "Islamic Profit Sharing Calculator", url: "islamic-profit-sharing-calculator/", cat: "Islamic Finance" },
  { name: "Mudarabah Profit Calculator", url: "mudarabah-profit-calculator/", cat: "Islamic Finance" },
  { name: "Murabaha Calculator", url: "murabaha-calculator/", cat: "Islamic Finance" },
  { name: "Islamic Inheritance Calculator", url: "islamic-inheritance-calculator/", cat: "Islamic Finance" },
  { name: "Gold Jewellery Price Calculator", url: "gold-jewellery-price-calculator/", cat: "Islamic Finance" },
  { name: "Land Area Converter (Marla, Kanal, Acre, Sq Ft)", url: "land-area-converter/", cat: "Property & Construction" },
  { name: "Paint Calculator", url: "paint-calculator/", cat: "Property & Construction" },
  { name: "Tile Calculator", url: "tile-calculator/", cat: "Property & Construction" },
  { name: "Brick Calculator", url: "brick-calculator/", cat: "Property & Construction" },
  { name: "Concrete & Cement Calculator", url: "concrete-cement-calculator/", cat: "Property & Construction" },
  { name: "Rent vs Buy Calculator", url: "rent-vs-buy-calculator/", cat: "Property & Construction" },
  { name: "Age Calculator", url: "age-calculator/", cat: "Daily Tools" },
  { name: "Percentage Calculator", url: "percentage-calculator/", cat: "Daily Tools" },
  { name: "Date Difference Calculator", url: "date-difference-calculator/", cat: "Daily Tools" },
  { name: "Discount Calculator", url: "discount-calculator/", cat: "Daily Tools" },
  { name: "Time Calculator", url: "time-calculator/", cat: "Daily Tools" },
  { name: "Hijri ⇄ Gregorian Date Converter", url: "hijri-date-converter/", cat: "Daily Tools" },
  { name: "BMI Calculator", url: "bmi-calculator/", cat: "Health" },
  { name: "BMR Calculator", url: "bmr-calculator/", cat: "Health" },
  { name: "Water Intake Calculator", url: "water-intake-calculator/", cat: "Health" },
  { name: "Calorie Calculator", url: "calorie-calculator/", cat: "Health" },
  { name: "Ideal Weight Calculator", url: "ideal-weight-calculator/", cat: "Health" },
  { name: "Pregnancy Due Date Calculator", url: "pregnancy-due-date-calculator/", cat: "Health" },
  { name: "GPA Calculator", url: "gpa-calculator/", cat: "Education" },
  { name: "Average Calculator", url: "average-calculator/", cat: "Education" },
  { name: "Percentage Increase & Decrease Calculator", url: "percentage-increase-decrease-calculator/", cat: "Education" },
  { name: "Scientific Calculator", url: "scientific-calculator/", cat: "Education" },
  { name: "Fraction Calculator", url: "fraction-calculator/", cat: "Education" },
  { name: "Unit Converter", url: "unit-converter/", cat: "Utilities" },
  { name: "Speed Calculator", url: "speed-calculator/", cat: "Utilities" },
  { name: "Fuel Consumption Calculator", url: "fuel-consumption-calculator/", cat: "Utilities" },
  { name: "Body Fat Calculator", url: "body-fat-calculator/", cat: "Utilities" },
  { name: "Random Number Generator", url: "random-number-generator/", cat: "Utilities" },
  { name: "Solar System Size & Payback Calculator", url: "solar-system-calculator/", cat: "Utilities" },
  { name: "Electricity Bill & Appliance Cost Calculator", url: "electricity-bill-calculator/", cat: "Utilities" }
];

/* All non-home pages now live one folder below the root (e.g. /age-calculator/),
   so the index page is always reachable with a single "../" hop from there. */
function resolveCalcUrl(url){
  const segments = window.location.pathname.split("/").filter(Boolean);
  const atRoot = segments.length === 0 || segments[0] === "index.html";
  return atRoot ? url : "../" + url;
}

/* ---- Theme ---- */
(function initTheme(){
  let saved = null; try{ saved = localStorage.getItem("cl-theme"); }catch(e){}
  const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const theme = saved || (prefersDark ? "dark" : "light");
  document.documentElement.setAttribute("data-theme", theme);
})();

function toggleTheme(){
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  try{ localStorage.setItem("cl-theme", next); }catch(e){}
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
  const themeBtn = document.querySelector(".theme-toggle");
  if(themeBtn) themeBtn.addEventListener("click", toggleTheme);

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
    searchInput.addEventListener("input", ()=>{
      const q = searchInput.value.trim().toLowerCase();
      if(!q){ searchResults.classList.remove("open"); searchResults.innerHTML=""; return; }
      const matches = CALC_INDEX.filter(c => c.name.toLowerCase().includes(q) || c.cat.toLowerCase().includes(q)).slice(0,8);
      searchResults.innerHTML = matches.length
        ? matches.map(c => `<a href="${resolveCalcUrl(c.url)}">${c.name} <span style="color:var(--ink-soft);font-size:.78rem;">— ${c.cat}</span></a>`).join("")
        : `<div class="sr-empty">No calculators match “${q}”.</div>`;
      searchResults.classList.add("open");
    });
    document.addEventListener("click", (e)=>{
      if(!searchInput.contains(e.target) && !searchResults.contains(e.target)){
        searchResults.classList.remove("open");
      }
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
