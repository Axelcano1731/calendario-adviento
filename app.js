/* Calendario de Adviento — lógica.
   Normalmente no necesitas tocar este archivo: el contenido está en contenido.js */
(() => {
  "use strict";

  const MES = 11;          // diciembre (en JavaScript los meses empiezan en 0)
  const TOTAL = 24;
  const DIA_MS = 86400000;
  // Puertas en orden del 1 al 24
  const ORDEN = Array.from({ length: TOTAL }, (_, i) => i + 1);
  // Color de cada puerta (0 rojo, 1 verde, 2 crema, 3 burdeos, 4 dorado, 5 pino).
  // Elegidos para que dos puertas vecinas nunca tengan el mismo tono en celular ni en PC.
  const COLOR = [4, 5, 2, 1, 0, 2, 3, 4, 5, 3, 1, 0, 4, 1, 4, 1, 3, 2, 0, 2, 5, 0, 5, 4];

  const cfg = Object.assign(
    { nombre: "ti", firma: "", anio: new Date().getFullYear(), clavePrueba: "" },
    typeof CONFIG !== "undefined" ? CONFIG : {}
  );
  const porDia = new Map((typeof DIAS !== "undefined" ? DIAS : []).map((x) => [Number(x.dia), x]));
  const contenidoDe = (d) =>
    porDia.get(d) || { emoji: "🎁", titulo: `Día ${d}`, mensaje: "Hoy la sorpresa te la doy en persona. 😉" };

  const $ = (id) => document.getElementById(id);
  const reducirMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Fecha y modo prueba ---------- */

  const params = new URLSearchParams(location.search);
  const prueba = Boolean(cfg.clavePrueba) && params.get("prueba") === cfg.clavePrueba;
  const diaParam = (params.get("dia") || "").trim();
  const simulado = prueba && diaParam !== "" && Number.isFinite(Number(diaParam)) ? Math.trunc(Number(diaParam)) : null;
  const todoAbierto = prueba && simulado === null;

  function ahora() {
    const real = new Date();
    if (simulado === null) return real;
    // dia=0 es el 30 de noviembre, dia=-1 el 29, etc.
    return new Date(cfg.anio, MES, simulado, real.getHours(), real.getMinutes(), real.getSeconds());
  }
  const apertura = (d) => new Date(cfg.anio, MES, d);
  const disponible = (d) => todoAbierto || ahora() >= apertura(d);
  function diaDeHoy() {
    const n = ahora();
    return n.getFullYear() === cfg.anio && n.getMonth() === MES ? n.getDate() : null;
  }

  /* ---------- Puertas ya abiertas (se recuerdan en el dispositivo) ---------- */

  const CLAVE = `adviento-${cfg.anio}${prueba ? "-prueba" : ""}`;
  const abiertas = (() => {
    try {
      const v = JSON.parse(localStorage.getItem(CLAVE) || "[]");
      return new Set(Array.isArray(v) ? v.map(Number) : []);
    } catch (e) {
      return new Set();
    }
  })();
  function guardar() {
    try { localStorage.setItem(CLAVE, JSON.stringify([...abiertas])); } catch (e) { /* sin almacenamiento */ }
  }

  /* ---------- Textos fijos ---------- */

  $("eyebrow").textContent = `Diciembre ${cfg.anio}`;
  $("para").textContent = `para ${cfg.nombre}`;
  $("pie").textContent = cfg.firma ? `Hecho con ❤️ por ${cfg.firma}` : "Hecho con ❤️";
  document.title = `Calendario de Adviento · para ${cfg.nombre}`;

  /* ---------- Construir las puertas ---------- */

  const CANDADO =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">' +
    '<rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" stroke="none"/>' +
    '<path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';

  const lista = $("calendario");
  const botones = new Map();

  ORDEN.forEach((d) => {
    const li = document.createElement("li");
    li.className = `celda estilo-${COLOR[d - 1]}`;
    const b = document.createElement("button");
    b.type = "button";
    b.className = "puerta";
    b.innerHTML =
      '<span class="interior" aria-hidden="true"><span class="interior-emoji"></span></span>' +
      '<span class="hoja" aria-hidden="true">' +
      `<span class="hoja-frente"><span class="numero">${d}</span>` +
      `<span class="candado">${CANDADO}</span><span class="etiqueta-hoy">Hoy</span></span>` +
      '<span class="hoja-dorso"></span></span>';
    b.querySelector(".interior-emoji").textContent = contenidoDe(d).emoji || "🎁";
    b.addEventListener("click", () => alPulsar(d));
    b.addEventListener("animationend", () => b.classList.remove("temblor"));
    li.appendChild(b);
    lista.appendChild(li);
    botones.set(d, b);
  });

  function pintarPuertas() {
    const hoy = diaDeHoy();
    botones.forEach((b, d) => {
      const disp = disponible(d);
      const ab = disp && abiertas.has(d);
      b.classList.toggle("bloqueada", !disp);
      b.classList.toggle("disponible", disp);
      b.classList.toggle("abierta", ab);
      b.classList.toggle("hoy", !todoAbierto && d === hoy);
      b.setAttribute(
        "aria-label",
        !disp ? `Día ${d}: se abre el ${d} de diciembre` : ab ? `Día ${d}: volver a ver` : `Día ${d}: ¡lista para abrir!`
      );
    });
  }

  /* ---------- Abrir una puerta ---------- */

  const FRASES_ESPERA = ["Nada de espiar 👀", "Paciencia… 🤫", "¡Todavía no!", "Buen intento 😏"];
  let abriendo = false;

  function alPulsar(d) {
    const b = botones.get(d);
    if (!disponible(d)) {
      b.classList.remove("temblor");
      void b.offsetWidth; // reinicia la animación
      b.classList.add("temblor");
      const n = ahora();
      const hoy0 = new Date(n.getFullYear(), n.getMonth(), n.getDate());
      const faltan = Math.round((apertura(d) - hoy0) / DIA_MS);
      const frase = FRASES_ESPERA[Math.floor(Math.random() * FRASES_ESPERA.length)];
      avisar(`${frase} Esta se abre ${faltan <= 1 ? "mañana" : `en ${faltan} días`}.`);
      return;
    }
    if (abiertas.has(d)) {
      abrirTarjeta(d);
      return;
    }
    if (abriendo) return;
    abriendo = true;
    abiertas.add(d);
    guardar();
    pintarPuertas();
    chispas(b, d === TOTAL ? 36 : 16);
    setTimeout(() => {
      abriendo = false;
      abrirTarjeta(d);
    }, reducirMovimiento ? 60 : 750);
  }

  /* ---------- Tarjeta con el contenido del día ---------- */

  const modal = $("modal");
  const tarjeta = modal.querySelector(".tarjeta");
  let diaTarjeta = null;

  function parrafos(texto) {
    return String(texto || "")
      .trim()
      .split(/\n\s*\n/)
      .map((p) => p.split("\n").map((l) => l.trim()).join("\n"))
      .filter(Boolean)
      .map((p) => {
        const el = document.createElement("p");
        el.textContent = p;
        return el;
      });
  }

  function construirCuerpo(info) {
    const nodos = parrafos(info.mensaje);

    if (info.foto) {
      const fig = document.createElement("figure");
      fig.className = "foto";
      const img = new Image();
      img.alt = info.pieFoto || "Un recuerdo nuestro";
      img.decoding = "async";
      img.addEventListener("error", () => fig.remove());
      img.src = info.foto;
      fig.appendChild(img);
      if (info.pieFoto) {
        const cap = document.createElement("figcaption");
        cap.textContent = info.pieFoto;
        fig.appendChild(cap);
      }
      nodos.push(fig);
    }

    if (info.vale) {
      const vale = document.createElement("div");
      vale.className = "vale";
      const etiqueta = document.createElement("span");
      etiqueta.className = "vale-etiqueta";
      etiqueta.textContent = "Vale por";
      const texto = document.createElement("p");
      texto.className = "vale-texto";
      texto.textContent = info.vale;
      const pie = document.createElement("span");
      pie.className = "vale-pie";
      pie.textContent = `Válido cuando tú quieras${cfg.firma ? ` · Firmado: ${cfg.firma}` : ""}`;
      vale.append(etiqueta, texto, pie);
      nodos.push(vale);
    }

    const enlace = info.enlace;
    if (enlace && /^https?:\/\//i.test(String(enlace.url || "").trim())) {
      const a = document.createElement("a");
      a.className = "boton";
      a.href = enlace.url.trim();
      a.target = "_blank";
      a.rel = "noopener";
      a.textContent = enlace.texto || "Abrir";
      nodos.push(a);
    }

    return nodos;
  }

  function vecino(d, paso) {
    const x = d + paso;
    return x >= 1 && x <= TOTAL && disponible(x) ? x : null;
  }

  function abrirTarjeta(d) {
    const info = contenidoDe(d);
    diaTarjeta = d;
    $("tarjeta-fecha").textContent = `${d} de diciembre`;
    $("tarjeta-emoji").textContent = info.emoji || "🎁";
    $("tarjeta-titulo").textContent = info.titulo || `Día ${d}`;
    $("tarjeta-cuerpo").replaceChildren(...construirCuerpo(info));
    $("anterior").disabled = vecino(d, -1) === null;
    $("siguiente").disabled = vecino(d, 1) === null;
    tarjeta.classList.toggle("final", d === TOTAL);

    if (modal.hidden) {
      modal.hidden = false;
      document.body.classList.add("sin-scroll");
      tarjeta.scrollTop = 0;
      modal.querySelector(".cerrar").focus({ preventScroll: true });
    } else {
      tarjeta.scrollTop = 0;
      tarjeta.classList.remove("cambio");
      void tarjeta.offsetWidth;
      tarjeta.classList.add("cambio");
    }
  }

  function irA(paso) {
    if (diaTarjeta === null) return;
    const d = vecino(diaTarjeta, paso);
    if (d === null) return;
    if (!abiertas.has(d)) {
      abiertas.add(d);
      guardar();
      pintarPuertas();
    }
    abrirTarjeta(d);
  }

  function cerrarTarjeta() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("sin-scroll");
    const b = botones.get(diaTarjeta);
    if (b) b.focus({ preventScroll: true });
    diaTarjeta = null;
  }

  modal.addEventListener("click", (e) => {
    if (e.target.closest("[data-cerrar]")) cerrarTarjeta();
  });
  $("anterior").addEventListener("click", () => irA(-1));
  $("siguiente").addEventListener("click", () => irA(1));

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") cerrarTarjeta();
    else if (e.key === "ArrowLeft") irA(-1);
    else if (e.key === "ArrowRight") irA(1);
    else if (e.key === "Tab") {
      // Mantiene el foco dentro de la tarjeta
      const f = [...tarjeta.querySelectorAll("button:not([disabled]), a[href]")];
      if (!f.length) return;
      const primero = f[0];
      const ultimo = f[f.length - 1];
      if (e.shiftKey && document.activeElement === primero) {
        e.preventDefault();
        ultimo.focus();
      } else if (!e.shiftKey && document.activeElement === ultimo) {
        e.preventDefault();
        primero.focus();
      }
    }
  });

  // Deslizar a los lados en el celular para pasar de día
  let toque = null;
  tarjeta.addEventListener("touchstart", (e) => {
    const t = e.changedTouches[0];
    toque = { x: t.clientX, y: t.clientY };
  }, { passive: true });
  tarjeta.addEventListener("touchend", (e) => {
    if (!toque) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - toque.x;
    const dy = t.clientY - toque.y;
    toque = null;
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) irA(dx < 0 ? 1 : -1);
  }, { passive: true });

  /* ---------- Aviso flotante ---------- */

  const aviso = $("aviso");
  let temporizadorAviso;
  function avisar(texto) {
    aviso.textContent = texto;
    aviso.classList.add("visible");
    clearTimeout(temporizadorAviso);
    temporizadorAviso = setTimeout(() => aviso.classList.remove("visible"), 2800);
  }

  /* ---------- Chispitas ---------- */

  function chispas(el, cantidad) {
    if (reducirMovimiento) return;
    const r = el.getBoundingClientRect();
    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const simbolos = ["✦", "✧", "❤", "✶"];
    const colores = ["#f6e2a8", "#ffffff", "#ff8a8a", "#e9c46a"];
    const alcance = cantidad > 20 ? 160 : 80;
    for (let i = 0; i < cantidad; i++) {
      const s = document.createElement("span");
      s.className = "chispa";
      s.textContent = simbolos[i % simbolos.length];
      const ang = Math.random() * Math.PI * 2;
      const dist = 40 + Math.random() * alcance;
      s.style.cssText =
        `left:${cx}px;top:${cy}px;--dx:${(Math.cos(ang) * dist).toFixed(1)}px;` +
        `--dy:${(Math.sin(ang) * dist).toFixed(1)}px;--c:${colores[i % colores.length]};` +
        `--t:${(10 + Math.random() * 12).toFixed(0)}px;animation-delay:${Math.floor(Math.random() * 150)}ms`;
      s.addEventListener("animationend", () => s.remove());
      document.body.appendChild(s);
    }
  }

  /* ---------- Cuenta atrás ---------- */

  const dos = (n) => String(n).padStart(2, "0");
  function reloj(ms) {
    const s = Math.max(0, Math.floor(ms / 1000));
    const d = Math.floor(s / 86400);
    const hms = `${dos(Math.floor((s % 86400) / 3600))}:${dos(Math.floor((s % 3600) / 60))}:${dos(s % 60)}`;
    return d > 0 ? `${d} ${d === 1 ? "día" : "días"} y ${hms}` : hms;
  }

  let disponiblesAntes = -1;
  function actualizar() {
    const n = ahora();
    const estado = $("estado");
    const cuenta = $("cuenta");

    if (todoAbierto) {
      estado.textContent = "Todas las puertas están abiertas";
      cuenta.textContent = "";
    } else if (n < apertura(1)) {
      estado.textContent = "Tu calendario empieza el 1 de diciembre";
      cuenta.textContent = `La primera puerta se abre en ${reloj(apertura(1) - n)}`;
    } else if (n < apertura(TOTAL)) {
      const hoy = n.getDate();
      const faltan = TOTAL - hoy;
      estado.textContent = faltan === 1 ? "¡Mañana es Nochebuena!" : `Faltan ${faltan} días para Nochebuena`;
      cuenta.textContent = `Próxima puerta en ${reloj(apertura(hoy + 1) - n)}`;
    } else if (n < apertura(25)) {
      estado.textContent = "¡Hoy es Nochebuena! 🎄";
      cuenta.textContent = "La última puerta ya es tuya";
    } else {
      estado.textContent = "¡Feliz Navidad! 🎄";
      cuenta.textContent = "Todas las puertas siguen aquí para ti";
    }

    // Si a medianoche se desbloquea una puerta, se repinta sola
    let cuantas = 0;
    for (let d = 1; d <= TOTAL; d++) if (disponible(d)) cuantas++;
    if (cuantas !== disponiblesAntes) {
      disponiblesAntes = cuantas;
      pintarPuertas();
      if (diaTarjeta !== null) $("siguiente").disabled = vecino(diaTarjeta, 1) === null;
    }
  }

  /* ---------- Guirnalda de luces ---------- */

  function guirnalda() {
    const cont = $("luces");
    const tramos = 5;
    const arriba = 4;
    const caida = 16;
    const colores = ["#ff5a5f", "#ffd166", "#7bd389", "#6ec3ff", "#ff9ff3"];
    let camino = `M0 ${arriba}`;
    let html = "";
    let k = 0;
    for (let i = 0; i < tramos; i++) {
      const x0 = (i * 100) / tramos;
      const x1 = ((i + 1) * 100) / tramos;
      camino += ` Q${(x0 + x1) / 2} ${arriba + 2 * caida} ${x1} ${arriba}`;
      for (const t of [0.22, 0.5, 0.78]) {
        const x = x0 + t * (x1 - x0);
        const y = arriba + 4 * caida * t * (1 - t);
        html +=
          `<span class="bombilla" style="left:${x.toFixed(2)}%;top:${(y + 1).toFixed(1)}px;` +
          `--c:${colores[k % colores.length]};--d:${(Math.random() * 2.8).toFixed(2)}s"></span>`;
        k++;
      }
    }
    cont.innerHTML =
      `<svg viewBox="0 0 100 46" preserveAspectRatio="none"><path d="${camino}"/></svg>` + html;
  }

  /* ---------- Nieve ---------- */

  function nieve() {
    const c = $("nieve");
    const ctx = c.getContext && c.getContext("2d");
    if (!ctx) return;
    let ancho = 0;
    let alto = 0;
    let copos = [];

    function nuevoCopo(arriba) {
      return {
        x: Math.random() * ancho,
        y: arriba ? -5 : Math.random() * alto,
        r: 0.8 + Math.random() * 2.2,
        v: 0.25 + Math.random() * 0.8,
        fase: Math.random() * Math.PI * 2,
        a: 0.35 + Math.random() * 0.5,
      };
    }
    function dimensionar() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      ancho = window.innerWidth;
      alto = window.innerHeight;
      c.width = Math.round(ancho * dpr);
      c.height = Math.round(alto * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cantidad = Math.round(Math.min(120, (ancho * alto) / 11000));
      while (copos.length < cantidad) copos.push(nuevoCopo(false));
      copos.length = cantidad;
    }
    function dibujar(t) {
      ctx.clearRect(0, 0, ancho, alto);
      for (const p of copos) {
        if (!reducirMovimiento) {
          p.y += p.v;
          p.x += Math.sin(p.fase + t / 1800) * 0.35;
          if (p.y > alto + 5) Object.assign(p, nuevoCopo(true));
          if (p.x > ancho + 5) p.x = -5;
          if (p.x < -5) p.x = ancho + 5;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${p.a})`;
        ctx.fill();
      }
      if (!reducirMovimiento) requestAnimationFrame(dibujar);
    }

    dimensionar();
    window.addEventListener("resize", () => {
      dimensionar();
      if (reducirMovimiento) dibujar(0);
    });
    requestAnimationFrame(dibujar);
  }

  /* ---------- Modo prueba ---------- */

  if (prueba) {
    const fecha = ahora().toLocaleDateString("es", { day: "numeric", month: "long" });
    $("banner-prueba").hidden = false;
    $("banner-texto").textContent = todoAbierto ? "Modo prueba · todo abierto" : `Modo prueba · simulando el ${fecha}`;
    $("borrar").addEventListener("click", () => {
      abiertas.clear();
      guardar();
      pintarPuertas();
      avisar("Progreso de prueba borrado");
    });
  }

  /* ---------- Arranque ---------- */

  document.documentElement.classList.add("sin-animacion");
  actualizar();
  guirnalda();
  nieve();
  requestAnimationFrame(() =>
    requestAnimationFrame(() => document.documentElement.classList.remove("sin-animacion"))
  );
  setInterval(actualizar, 1000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) actualizar();
  });
})();
