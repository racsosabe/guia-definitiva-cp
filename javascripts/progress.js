// Progreso de estudio de "La guía definitiva para programación competitiva".
//
// - Sin cuenta: las casillas se guardan en el navegador (localStorage).
// - Con cuenta (opcional): si docs/javascripts/firebase-config.js define window.CP_FIREBASE,
//   aparece el botón "Iniciar sesión" (Google) y el progreso se sincroniza con Firestore.
//   Se guarda UN documento por persona: progress/{uid}, con las casillas marcadas.
//
// Formato del estado: { clave: [0|1, marcaDeTiempo] }. Al unir local y nube gana la marca más reciente.
(function () {
  "use strict";

  var STORE = "cp-peru:v2";
  var FB_BASE = "https://www.gstatic.com/firebasejs/10.12.2/";
  var cfg = window.CP_FIREBASE && window.CP_FIREBASE.apiKey ? window.CP_FIREBASE : null;

  var state = loadLocal();
  var boxes = [];
  var cloud = { user: null, ref: null, auth: null, A: null, F: null, timer: null };
  var ui = {};

  /* ---------- Estado local ---------- */

  function loadLocal() {
    try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
  }
  function saveLocal() {
    try { localStorage.setItem(STORE, JSON.stringify(state)); } catch (e) { /* almacenamiento lleno o bloqueado */ }
  }

  // Une dos estados: por cada casilla gana la marca de tiempo más reciente.
  function merge(a, b) {
    var out = {};
    [a, b].forEach(function (s) {
      Object.keys(s || {}).forEach(function (k) {
        var cur = out[k];
        if (!cur || s[k][1] > cur[1]) out[k] = s[k];
      });
    });
    return out;
  }

  /* ---------- Identificar cada casilla ---------- */

  // Ruta de la página relativa a la raíz del sitio (funciona en GitHub Pages con subcarpeta).
  function pagePath() {
    var base = (typeof __md_scope !== "undefined" && __md_scope.pathname) ? __md_scope.pathname : "/";
    var p = location.pathname;
    if (p.indexOf(base) === 0) p = p.slice(base.length);
    p = p.replace(/index\.html$/, "").replace(/\/$/, "");
    return p || "inicio";
  }

  // La clave usa el texto de la casilla, no su posición: así editar la guía no mezcla el progreso.
  function itemKey(li, seen) {
    var text = (li.textContent || "").replace(/\s+/g, " ").trim().toLowerCase().slice(0, 80);
    var k = pagePath() + "|" + text;
    seen[k] = (seen[k] || 0) + 1;
    return seen[k] > 1 ? k + "#" + seen[k] : k;
  }

  /* ---------- Casillas de la página ---------- */

  function setup() {
    boxes = [];
    var seen = {};
    // Casillas de listas (`- [ ]`) y de las filas de las tablas de problemas
    document.querySelectorAll(".task-list-item, tr").forEach(function (li) {
      if (li.tagName === "TR" && li.querySelector(".task-list-item")) return;
      var box = li.querySelector("input[type=checkbox]");
      if (!box) return;
      box.removeAttribute("disabled");
      box.dataset.key = itemKey(li, seen);
      box.addEventListener("change", function () { onToggle(box); });
      boxes.push(box);
    });
    render();
    if (cfg) initCloud();
  }

  function render() {
    boxes.forEach(function (b) {
      var e = state[b.dataset.key];
      b.checked = !!(e && e[0]);
    });
    updateCounter();
  }

  function onToggle(box) {
    state[box.dataset.key] = [box.checked ? 1 : 0, Date.now()];
    saveLocal();
    updateCounter();
    schedulePush();
  }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function updateCounter() {
    var box = document.querySelector(".cp-progress");
    if (!boxes.length) { if (box) box.remove(); return; }
    var h1 = document.querySelector(".md-content h1");
    if (!h1) return;
    if (!box) {
      box = el("div", "cp-progress");
      box.appendChild(el("span", "cp-progress__text"));
      var bar = el("span", "cp-progress__bar");
      bar.appendChild(el("span", "cp-progress__fill"));
      box.appendChild(bar);
      box.appendChild(el("span", "cp-progress__note"));
      h1.insertAdjacentElement("afterend", box);
    }
    var done = boxes.filter(function (b) { return b.checked; }).length;
    box.querySelector(".cp-progress__text").textContent = "Progreso de esta página: " + done + " de " + boxes.length;
    box.querySelector(".cp-progress__fill").style.width = Math.round(100 * done / boxes.length) + "%";
    var note = "";
    if (cfg) note = cloud.user ? "Guardado en tu cuenta." : "Solo en este navegador. Inicia sesión para guardarlo en tu cuenta.";
    box.querySelector(".cp-progress__note").textContent = note;
  }

  /* ---------- Cuenta (opcional) ---------- */

  function initCloud() {
    if (cloud.A) { buildAccount(); return; }
    if (cloud.loading) return;
    cloud.loading = true;
    Promise.all([
      import(FB_BASE + "firebase-app.js"),
      import(FB_BASE + "firebase-auth.js"),
      import(FB_BASE + "firebase-firestore.js")
    ]).then(function (m) {
      var app = m[0].initializeApp(cfg);
      cloud.A = m[1];
      cloud.F = m[2];
      cloud.auth = cloud.A.getAuth(app);
      cloud.db = cloud.F.getFirestore(app);
      buildAccount();
      cloud.A.onAuthStateChanged(cloud.auth, function (user) {
        cloud.user = user;
        cloud.ref = user ? cloud.F.doc(cloud.db, "progress", user.uid) : null;
        renderAccount();
        updateCounter();
        if (user) pull();
      });
    }).catch(function (e) {
      cloud.loading = false;
      console.warn("No se pudo cargar el inicio de sesión:", e);
    });
  }

  function buildAccount() {
    var inner = document.querySelector(".md-header__inner");
    if (!inner || document.querySelector(".cp-account")) return;
    var wrap = el("div", "cp-account");
    var btn = el("button", "cp-account__btn");
    btn.type = "button";
    var menu = el("div", "cp-account__menu");
    menu.hidden = true;
    wrap.appendChild(btn);
    wrap.appendChild(menu);
    inner.insertBefore(wrap, inner.querySelector(".md-search"));
    ui.btn = btn;
    ui.menu = menu;
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      if (!cloud.user) signIn(); else menu.hidden = !menu.hidden;
    });
    menu.addEventListener("click", function (e) { e.stopPropagation(); });
    document.addEventListener("click", function () { menu.hidden = true; });
    renderAccount();
  }

  function renderAccount() {
    if (!ui.btn) return;
    ui.menu.textContent = "";
    ui.menu.hidden = true;
    if (!cloud.user) {
      ui.btn.textContent = "Iniciar sesión";
      ui.btn.title = "Guarda tu progreso en tu cuenta de Google";
      return;
    }
    var name = cloud.user.displayName || cloud.user.email || "Mi cuenta";
    ui.btn.textContent = name.split(" ")[0];
    ui.btn.title = name;
    ui.menu.appendChild(el("p", "cp-account__who", name));
    var out = el("button", "cp-account__action", "Cerrar sesión");
    out.type = "button";
    out.addEventListener("click", function () { cloud.A.signOut(cloud.auth); });
    var del = el("button", "cp-account__action", "Borrar mi progreso guardado");
    del.type = "button";
    del.addEventListener("click", wipe);
    ui.menu.appendChild(out);
    ui.menu.appendChild(del);
  }

  function signIn() {
    if (!cloud.A) return;
    cloud.A.signInWithPopup(cloud.auth, new cloud.A.GoogleAuthProvider()).catch(function (e) {
      if (e && (e.code === "auth/popup-closed-by-user" || e.code === "auth/cancelled-popup-request")) return;
      alert("No se pudo iniciar sesión (" + ((e && e.code) || e) + ").");
    });
  }

  // Al entrar: une lo que hay en la nube con lo local y sube el resultado.
  function pull() {
    var ref = cloud.ref;
    cloud.F.getDoc(ref).then(function (snap) {
      if (cloud.ref !== ref) return; // se cerró la sesión mientras tanto
      var remote = {};
      if (snap.exists()) {
        try { remote = JSON.parse(snap.data().data) || {}; } catch (e) { remote = {}; }
      }
      state = merge(state, remote);
      saveLocal();
      render();
      push();
    }).catch(function (e) { console.warn("No se pudo leer tu progreso:", e); });
  }

  function schedulePush() {
    if (!cloud.ref) return;
    clearTimeout(cloud.timer);
    cloud.timer = setTimeout(push, 800);
  }

  function push() {
    if (!cloud.ref) return;
    cloud.F.setDoc(cloud.ref, {
      data: JSON.stringify(state),
      updatedAt: cloud.F.serverTimestamp()
    }).catch(function (e) { console.warn("No se pudo guardar tu progreso:", e); });
  }

  function wipe() {
    if (!confirm("¿Borrar tu progreso guardado en la nube y en este navegador? No se puede deshacer.")) return;
    var ref = cloud.ref;
    state = {};
    saveLocal();
    render();
    if (ref) cloud.F.deleteDoc(ref).catch(function (e) { console.warn("No se pudo borrar:", e); });
    ui.menu.hidden = true;
  }

  /* ---------- Arranque ---------- */

  // Expuesto solo para poder probar las funciones puras.
  window.cpProgress = { merge: merge, pagePath: pagePath };

  if (typeof document$ !== "undefined") {
    document$.subscribe(setup);
  } else {
    document.addEventListener("DOMContentLoaded", setup);
  }
})();
