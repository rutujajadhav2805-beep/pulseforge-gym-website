/* ============================================================
   data-loader.js – shared helpers used by every page script.
   Everything is attached to one global object: PF
   ============================================================ */
const PF = (function () {
  const cache = {};

  /** Fetch a JSON file once and reuse it afterwards. */
  async function loadJSON(path) {
    if (cache[path]) return cache[path];
    const res = await fetch(path);
    if (!res.ok) throw new Error(`Could not load ${path} (${res.status})`);
    cache[path] = await res.json();
    return cache[path];
  }

  /** Friendly message when data can't be loaded (usually: opened via file://). */
  function showError(el, err) {
    console.error(err);
    if (!el) return;
    el.innerHTML = `<div class="load-error"><strong>Couldn't load data.</strong><br>
      Browsers block <code>fetch()</code> of JSON on <code>file://</code> pages.
      In VS Code, right-click <code>index.html</code> → <b>Open with Live Server</b>
      (or run <code>python -m http.server</code> in this folder).</div>`;
  }

  /** Escape text before putting it into innerHTML (prevents HTML injection). */
  function esc(str) {
    return String(str).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  const inr = n => "₹" + Number(n).toLocaleString("en-IN");
  const CAT = { strength: "Strength", cardio: "Cardio", mind: "Mind & Body" };
  const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  /** localStorage wrappers that never throw. */
  const store = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (e) { return fallback; } },
    set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); return true; } catch (e) { return false; } }
  };

  /** Bootstrap toast helper (needs <div id="toastHost"> – created on demand). */
  function toast(message, type = "success") {
    let host = document.getElementById("toastHost");
    if (!host) {
      host = document.createElement("div");
      host.id = "toastHost";
      host.className = "toast-container position-fixed bottom-0 start-0 p-3";
      document.body.appendChild(host);
    }
    const el = document.createElement("div");
    el.className = "toast align-items-center";
    el.setAttribute("role", "status");
    el.innerHTML = `<div class="d-flex"><div class="toast-body"><i class="bi ${type === "success" ? "bi-check-circle-fill text-success" : "bi-exclamation-triangle-fill text-warning"} me-2"></i>${esc(message)}</div>
      <button type="button" class="btn-close me-2 m-auto" data-bs-dismiss="toast" aria-label="Close"></button></div>`;
    host.appendChild(el);
    const t = new bootstrap.Toast(el, { delay: 3500 });
    el.addEventListener("hidden.bs.toast", () => el.remove());
    t.show();
  }

  /** Reusable card builders used on several pages. */
  function classCard(c, trainers) {
    const t = trainers.find(x => x.id === c.trainerId);
    return `<div class="col-md-6 col-lg-4 reveal">
      <article class="pf-card class-card">
        <img src="${esc(c.image)}" alt="${esc(c.name)} class" loading="lazy">
        <div class="body">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="badge badge-cat badge-${c.category}">${CAT[c.category]}</span>
            <span class="meta"><i class="bi bi-fire"></i> ~${c.calories} kcal</span>
          </div>
          <h3>${esc(c.name)}</h3>
          <p class="meta mb-2">${esc(c.description)}</p>
          <ul class="list-unstyled meta mb-3">
            <li><i class="bi bi-calendar-week me-2"></i>${c.days.join(" · ")}</li>
            <li><i class="bi bi-clock me-2"></i>${esc(c.time)} · ${c.duration} min</li>
            <li><i class="bi bi-person me-2"></i>${t ? "Coach " + esc(t.name) : ""} · ${esc(c.level)}</li>
          </ul>
          <a class="btn btn-outline-lime mt-auto" href="booking.html?class=${encodeURIComponent(c.id)}">Book this class</a>
        </div>
      </article></div>`;
  }

  function trainerCard(t) {
    return `<div class="col-sm-6 col-lg-3 reveal">
      <article class="pf-card trainer-card">
        <img src="${esc(t.image)}" alt="Portrait of ${esc(t.name)}" loading="lazy">
        <div class="body">
          <h3>${esc(t.name)}</h3>
          <div class="role mb-2">${esc(t.role)}</div>
          <p class="mb-2">${esc(t.bio)}</p>
          <div>${t.specialties.map(s => `<span class="chip-sm">${esc(s)}</span>`).join("")}</div>
        </div>
      </article></div>`;
  }

  return { loadJSON, showError, esc, inr, CAT, DAYS, store, toast, classCard, trainerCard };
})();
