"use strict";
const $ = (s, r = document) => r.querySelector(s);
const h = (tag, props = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const k in props) {
    if (k === "class") e.className = props[k];
    else if (k.startsWith("on")) e.addEventListener(k.slice(2), props[k]);
    else e.setAttribute(k, props[k]);
  }
  kids.flat().forEach(c => e.append(c instanceof Node ? c : document.createTextNode(c)));
  return e;
};
const rnd = a => a[Math.floor(Math.random() * a.length)];
const chips = (opts, cb) => {
  const row = h("div", { class: "row" });
  opts.forEach((o, i) => {
    const b = h("button", { class: "chip", type: "button", onclick: () => {
      row.querySelectorAll(".chip").forEach(x => x.classList.remove("on"));
      b.classList.add("on"); cb(o, i);
    } }, o);
    row.append(b);
  });
  return row;
};
const pick = (title, map) => {
  const out = h("div", { class: "out" }, "Selecciona una opción para ver el detalle.");
  return h("div", {}, h("h4", {}, title), chips(Object.keys(map), k => out.textContent = k + ": " + map[k]), out);
};
const sel = (opts, cb) => { const s = h("select", {}, opts.map(o => h("option", {}, o))); s.addEventListener("change", cb); return s; };
const slider = (v = 5, min = 0, max = 10) => h("input", { type: "range", min, max, value: v });

let xp = 0;
const addXP = n => {
  xp += n;
  $("#xpfill").style.width = Math.min(100, xp % 100) + "%";
  $("#xptext").textContent = "Nivel " + (Math.floor(xp / 100) + 1) + " - " + xp + " XP";
};

const W = {};

W.pilares = () => pick("Pilares de la creatividad en un juego", {
  "Originalidad": "Una premisa que el jugador no ha vivido, como controlar el tiempo con el movimiento del cuerpo.",
  "Emoción": "Un momento memorable, como el silencio tras una pérdida en un juego de exploración.",
  "Identidad": "Un estilo visual y sonoro reconocible desde una sola captura de pantalla.",
  "Innovación mecánica": "Una regla nueva que cambia cómo se piensa, como reescribir las reglas del nivel mientras se juega.",
  "Comunidad": "Herramientas para que los jugadores creen, compartan y extiendan el mundo."
});

W.ideas = () => {
  const V = ["rebobinar", "cultivar", "negociar", "construir", "esquivar", "componer", "hackear", "domesticar"];
  const T = ["una ciudad flotante", "un museo encantado", "una estación espacial", "un bosque de circuitos", "un barco pirata", "una biblioteca infinita"];
  const G = ["pero el mapa cambia con la música", "pero cada error envejece al héroe", "pero los enemigos aprenden del jugador", "pero solo se puede jugar sin mirar la pantalla", "pero todo ocurre en 60 segundos"];
  const out = h("div", { class: "out" }, "Pulsa el botón para combinar elementos al azar.");
  let t;
  return h("div", {}, h("h4", {}, "Combinación forzada de ideas"), h("button", { class: "wb", type: "button", onclick: () => {
    clearInterval(t); let n = 0;
    t = setInterval(() => {
      out.replaceChildren(h("span", { class: "slot" }, rnd(V)), h("span", { class: "slot" }, rnd(T)), h("span", { class: "slot" }, rnd(G)));
      if (++n > 8) { clearInterval(t); out.append(h("p", {}, "Reto: diseña un prototipo en papel de esta combinación.")); }
    }, 90);
  } }, "Generar idea"), out);
};

W.refs = () => pick("Referentes que cambiaron las reglas", {
  "Minecraft": "Convirtió la creación libre en el núcleo del juego y consolidó una comunidad de creadores.",
  "Hades": "Integró la narrativa en la repetición del roguelike, haciendo que cada muerte avance la historia.",
  "Journey": "Logró cooperación emocional entre desconocidos sin chat de texto.",
  "Baldur's Gate 3": "Elevó la libertad de decisión con consecuencias sistémicas y reactividad en cada escena.",
  "Tears of the Kingdom": "Dio herramientas de construcción que multiplican las soluciones posibles de cada reto.",
  "Disco Elysium": "Usó el pensamiento y las habilidades internas como mecánica narrativa principal."
});

W.premisa = () => {
  const a = h("input", { value: "una jardinera robot" }), b = h("input", { value: "reconstruir un bosque digital" }), c = h("input", { value: "un virus que borra el color" });
  const out = h("div", { class: "out" });
  const draw = () => out.replaceChildren(h("b", {}, "Premisa:"), " " + a.value + " debe " + b.value + ", pero " + c.value + " se lo impide.", h("br"), h("b", {}, "Pregunta dramática:"), " ¿Hasta dónde llegará para lograrlo?");
  [a, b, c].forEach(x => x.addEventListener("input", draw)); draw();
  return h("div", {}, h("h4", {}, "Constructor de premisas"), h("label", {}, "Protagonista"), a, h("label", {}, "Objetivo"), b, h("label", {}, "Obstáculo"), c, out);
};

W.hibrido = () => {
  const G = { "Plataformas": "saltar", "Puzzle": "resolver", "RPG": "evolucionar", "Estrategia": "planear", "Terror": "sobrevivir", "Ritmo": "sincronizar", "Simulación": "gestionar" };
  const out = h("div", { class: "out" });
  let a, b;
  const draw = () => out.textContent = "Híbrido " + a.value + " + " + b.value + ": el jugador debe " + G[a.value] + " para poder " + G[b.value] + ". La tensión entre ambos verbos define la experiencia.";
  a = sel(Object.keys(G), draw); b = sel(Object.keys(G), draw); b.selectedIndex = 4; draw();
  return h("div", {}, h("h4", {}, "Laboratorio de géneros híbridos"), h("label", {}, "Género base"), a, h("label", {}, "Género mezclado"), b, out);
};

W.matriz = () => {
  const crit = ["Originalidad", "Viabilidad", "Mercado", "Pasión del equipo"];
  const ss = crit.map(() => slider()), out = h("div", { class: "out" });
  const draw = () => {
    const avg = ss.reduce((s, x) => s + +x.value, 0) / ss.length;
    out.textContent = "Puntaje promedio: " + avg.toFixed(1) + ". " + (avg >= 7.5 ? "Prototipar de inmediato." : avg >= 5.5 ? "Iterar el concepto en papel antes de invertir." : "Archivar o replantear la premisa.");
  };
  ss.forEach(x => x.addEventListener("input", draw)); draw();
  return h("div", {}, h("h4", {}, "Matriz de evaluación de conceptos"), crit.map((c, i) => [h("label", {}, c), ss[i]]), out);
};

W.protos = () => pick("Tipos de prototipo", {
  "Papel": "Tarjetas, dados y tablero para probar reglas en una tarde, sin programar.",
  "Caja gris": "Formas básicas en un motor para validar movimiento, cámara y escala.",
  "Prototipo de mecánica": "Una sola regla pulida para comprobar si es divertida por sí misma.",
  "Corte vertical": "Un fragmento con calidad casi final que demuestra arte, sonido y jugabilidad juntos."
});

W.tools = () => pick("Herramientas para prototipar", {
  "Godot": "Motor de código abierto y ligero, ideal para 2D y prototipos rápidos.",
  "Unity": "Motor versátil con gran ecosistema y soporte multiplataforma.",
  "Unreal Engine": "Motor de alta fidelidad con programación visual por nodos.",
  "GDevelop": "Creación por eventos visuales, útil para validar ideas sin código.",
  "Figma": "Prototipos de interfaz y flujos de navegación.",
  "Blender": "Modelado y animación 3D gratuitos.",
  "Aseprite": "Editor de pixel art y animación por cuadros."
});

W.iter = () => {
  const sz = slider(40, 20, 80), sp = slider(900, 300, 1500);
  const arena = h("div", { class: "arena" }), tg = h("button", { class: "target", type: "button", "aria-label": "objetivo" });
  const out = h("div", { class: "out" }, "Ajusta tamaño y velocidad, pulsa Jugar y atrapa el objetivo durante 12 segundos.");
  let score = 0, run = false, mv, end;
  const move = () => { const w = arena.clientWidth - +sz.value, hh = arena.clientHeight - +sz.value; tg.style.left = Math.random() * w + "px"; tg.style.top = Math.random() * hh + "px"; };
  const size = () => { tg.style.width = tg.style.height = sz.value + "px"; };
  sz.addEventListener("input", size); size(); tg.style.left = "10px"; tg.style.top = "10px";
  tg.addEventListener("click", () => { if (!run) return; score++; out.textContent = "Puntos: " + score; move(); });
  const stop = () => {
    clearInterval(mv); clearTimeout(end); run = false;
    out.textContent = "Resultado: " + score + " puntos. " + (score < 5 ? "Dificultad alta: aumenta el tamaño o baja la velocidad." : score > 18 ? "Muy fácil: reduce el tamaño o acelera el objetivo." : "Buen equilibrio para esta versión del prototipo.");
  };
  arena.append(tg);
  return h("div", {}, h("h4", {}, "Mini prototipo para iterar"), h("label", {}, "Tamaño del objetivo"), sz, h("label", {}, "Tiempo entre movimientos (ms)"), sp, arena, h("button", { class: "wb", type: "button", onclick: () => {
    if (run) return; score = 0; run = true; move(); out.textContent = "Puntos: 0";
    mv = setInterval(move, +sp.value); end = setTimeout(stop, 12000);
  } }, "Jugar"), out);
};

W.mundo = () => {
  const T = ["melancólico", "épico", "humorístico", "inquietante", "esperanzador"], E = ["un futuro posapocalíptico", "una isla flotante", "una ciudad cibernética", "un reino bajo el mar", "un planeta cultivado"], C = ["la memoria es una moneda", "la naturaleza se rebela", "las máquinas sueñan", "el tiempo se agota", "dos culturas deben convivir"];
  const out = h("div", { class: "out" });
  let a, b, c;
  const draw = () => out.textContent = "Universo " + a.value + " en " + b.value + ", donde " + c.value + ". Cada regla del mundo debe reforzar ese conflicto.";
  a = sel(T, draw); b = sel(E, draw); c = sel(C, draw); draw();
  return h("div", {}, h("h4", {}, "Taller de universos temáticos"), h("label", {}, "Tono"), a, h("label", {}, "Escenario"), b, h("label", {}, "Conflicto"), c, out);
};

W.estilo = () => {
  const P = {
    "Pixel art": { bg: "#1e3a8a", fg: "#bfdbfe", r: "0", f: "Orbitron, monospace", d: "Paleta limitada y siluetas claras con carga nostálgica.", c: ["#1e3a8a", "#3b82f6", "#bfdbfe", "#ffffff"] },
    "Low poly": { bg: "#dbeafe", fg: "#1e3a8a", r: "18px", f: "Nunito, sans-serif", d: "Formas geométricas simples, fáciles de producir y muy legibles.", c: ["#1d4ed8", "#60a5fa", "#dbeafe", "#0f1f45"] },
    "Acuarela": { bg: "linear-gradient(135deg,#bfdbfe,#fff)", fg: "#1e3a8a", r: "40px", f: "Nunito, sans-serif", d: "Bordes suaves y color diluido para atmósferas oníricas.", c: ["#93c5fd", "#bfdbfe", "#e0e7ff", "#fff"] },
    "Neón futurista": { bg: "#0f1f45", fg: "#7dd3fc", r: "8px", f: "Orbitron, sans-serif", d: "Alto contraste y brillos sobre fondo oscuro para mundos digitales.", c: ["#0f1f45", "#22d3ee", "#3b82f6", "#e0f2fe"] }
  };
  const box = h("div", { class: "stylebox" }), sw = h("div"), info = h("div", { class: "out" });
  const draw = k => { const s = P[k]; Object.assign(box.style, { background: s.bg, color: s.fg, borderRadius: s.r, fontFamily: s.f }); box.textContent = "Personaje, entorno y mundo en estilo " + k; sw.replaceChildren(...s.c.map(x => h("span", { class: "sw", style: "background:" + x }))); info.textContent = s.d; };
  draw("Pixel art");
  return h("div", {}, h("h4", {}, "Probador de estilos visuales"), chips(Object.keys(P), draw), box, sw, info);
};

W.branch = () => {
  const S = [
    ["Un robot herido te pide ayuda en una ruina.", [["Reparar su brazo", 2], ["Ignorarlo", -1]]],
    ["El robot te ofrece un mapa a cambio de energía.", [["Compartir energía", 2], ["Tomar el mapa por la fuerza", -2]]],
    ["Llegan a un puente roto.", [["Pedirle que cruce primero", 1], ["Cruzar tú primero", 0]]]
  ];
  let i = 0, v = 0;
  const box = h("div", { class: "out" }), meter = h("div", { class: "bar" }, h("div"));
  const draw = () => {
    meter.firstChild.style.width = Math.max(0, Math.min(100, 50 + v * 12)) + "%";
    if (i >= S.length) { box.replaceChildren(h("p", {}, v >= 3 ? "Final: el robot se convierte en tu compañero y desbloquea una habilidad de equipo." : v >= 0 ? "Final: se separan con respeto mutuo." : "Final: el robot te abandona y el mundo se vuelve más hostil."), h("button", { class: "wb", type: "button", onclick: () => { i = 0; v = 0; draw(); } }, "Reiniciar")); return; }
    box.replaceChildren(h("p", {}, S[i][0]), h("div", { class: "row" }, S[i][1].map(o => h("button", { class: "wb", type: "button", onclick: () => { v += o[1]; i++; draw(); } }, o[0]))));
  };
  draw();
  return h("div", {}, h("h4", {}, "Narrativa ramificada: vínculo con el compañero"), meter, box);
};

W.checklist = (items, label) => () => {
  const done = new Set(), pb = h("div", { class: "bar" }, h("div")), msg = h("div", { class: "out" });
  const draw = () => { const p = Math.round(done.size * 100 / items.length); pb.firstChild.style.width = p + "%"; msg.textContent = label + ": " + p + "%" + (p === 100 ? ". Propuesta completa." : ""); };
  draw();
  return h("div", {}, h("h4", {}, label), h("div", { class: "row" }, items.map(k => { const b = h("button", { class: "chip", type: "button", onclick: () => { done.has(k) ? done.delete(k) : done.add(k); b.classList.toggle("on"); draw(); } }, k); return b; })), pb, msg);
};
W.propuesta = W.checklist(["Título", "Pitch de una frase", "Público", "Pilares", "Mecánicas", "Dirección de arte", "Plataforma", "Referentes", "Equipo", "Presupuesto", "Cronograma"], "Contenido de la propuesta");

W.visual = () => pick("Recursos para comunicar la visión", {
  "Moodboard": "Tablero de imágenes y colores que transmite la atmósfera en segundos.",
  "Arte conceptual": "Ilustraciones clave de personajes y escenarios que fijan el estilo.",
  "Storyboard": "Viñetas que muestran un momento de juego o una escena narrativa.",
  "Tráiler de concepto": "Video corto que vende la fantasía principal del juego.",
  "Demo jugable": "Prueba directa del núcleo de la jugabilidad, el recurso más convincente."
});

W.pitch = () => {
  const P = [["Gancho", 20], ["Problema", 30], ["Visión y concepto", 50], ["Demostración", 40], ["Público y mercado", 20], ["Cierre y petición", 20]];
  let t = null, left = 180;
  const row = h("div", { class: "row" }, P.map(p => h("span", { class: "node ph" }, p[0] + " " + p[1] + "s"))), clock = h("div", { class: "big" }, "3:00");
  const draw = () => {
    let acc = 0, el = 180 - left;
    row.childNodes.forEach((n, i) => { n.classList.toggle("cur", el >= acc && el < acc + P[i][1]); acc += P[i][1]; });
    clock.textContent = Math.floor(left / 60) + ":" + String(left % 60).padStart(2, "0");
  };
  const stop = () => { clearInterval(t); t = null; };
  return h("div", {}, h("h4", {}, "Cronómetro de pitch de tres minutos"), clock, row, h("div", { class: "row" },
    h("button", { class: "wb", type: "button", onclick: () => { if (t) return; if (left <= 0) left = 180; draw(); t = setInterval(() => { left--; draw(); if (left <= 0) stop(); }, 1000); } }, "Iniciar"),
    h("button", { class: "wb", type: "button", onclick: stop }, "Pausar"),
    h("button", { class: "wb", type: "button", onclick: () => { stop(); left = 180; draw(); } }, "Reiniciar")));
};

W.criterios = () => pick("Criterios de evaluación crítica", {
  "Claridad": "¿Se entiende la idea en menos de un minuto?",
  "Coherencia": "¿Mecánicas, narrativa y arte cuentan la misma historia?",
  "Originalidad": "¿Qué ofrece que no exista ya en el mercado?",
  "Viabilidad": "¿El equipo puede construirlo con su tiempo y presupuesto?",
  "Impacto en el jugador": "¿Qué emoción o recuerdo deja después de jugarlo?"
});

W.feedback = () => {
  const C = [["El menú es confuso: no encuentro el botón de continuar.", true], ["No me gusta este tipo de juegos.", false], ["Propongo un modo de partidas de cinco minutos para móvil.", true], ["Está feo.", false]];
  let ok = 0, n = 0;
  const out = h("div", { class: "out" }, "Clasifica cada comentario."), box = h("div");
  C.forEach(c => {
    const res = h("span", {});
    const mk = (l, v) => h("button", { class: "wb", type: "button", onclick: ev => { if (res.textContent) return; const good = c[1] === v; res.textContent = good ? " Correcto" : " Revisa: " + (c[1] ? "es específico y accionable." : "es opinión sin información útil."); res.className = good ? "ok" : "bad"; n++; if (good) ok++; out.textContent = "Aciertos: " + ok + " de " + n; } }, l);
    box.append(h("div", { class: "row" }, h("span", {}, '"' + c[0] + '"'), mk("Accionable", true), mk("Ruido", false), res));
  });
  return h("div", {}, h("h4", {}, "Clasificador de retroalimentación"), box, out);
};

W.refina = () => {
  const L = ["Reducir el alcance a un solo bioma", "Agregar un tutorial integrado", "Cambiar la paleta para daltónicos", "Añadir modo cooperativo"];
  const on = new Set(), out = h("div", { class: "out" });
  const draw = () => out.replaceChildren(h("b", {}, "Concepto v1." + on.size), h("p", {}, "Aventura de exploración donde las plantas crecen según las decisiones del jugador."), ...[...on].map(x => h("p", {}, "Cambio adoptado: " + x)));
  draw();
  return h("div", {}, h("h4", {}, "Refinamiento por versiones"), h("div", { class: "row" }, L.map(k => { const b = h("button", { class: "chip", type: "button", onclick: () => { on.has(k) ? on.delete(k) : on.add(k); b.classList.toggle("on"); draw(); } }, k); return b; })), out);
};

const MODULES = [
  { title: "Introducción al Diseño Creativo de Videojuegos", desc: "Creatividad, técnicas para generar ideas y análisis de referentes.", topics: [
    { t: "Importancia de la creatividad en el desarrollo de videojuegos", w: "pilares", p: ["La creatividad es el factor que separa un juego recordado de uno olvidado. Define la premisa, la mecánica central, la identidad visual y la forma de contar la historia. En un mercado con miles de lanzamientos al año, destacar exige una propuesta con voz propia y no solo calidad técnica.", "Desde 2027 la IA generativa produce arte, texto y código en segundos, así que la ventaja competitiva está en la visión humana: elegir qué contar, por qué y para quién. La creatividad también es estratégica, porque reduce riesgos al descubrir ideas valiosas antes de invertir en producción."] },
    { t: "Técnicas para estimular la creatividad y generar ideas originales", w: "ideas", p: ["Existen métodos probados: lluvia de ideas con límites, mapas mentales, combinación forzada, la técnica SCAMPER, bocetos rápidos de ocho ideas en ocho minutos y las game jams, donde las restricciones de tiempo y tema obligan a decidir. Las restricciones, lejos de frenar, enfocan la imaginación.", "Hoy se suman asistentes de IA como compañeros de exploración para ampliar el abanico de posibilidades, siempre con criterio propio para filtrar. Conviene alternar divergencia, donde se generan muchas ideas sin juzgar, con convergencia, donde se eligen y se afinan."] },
    { t: "Análisis de videojuegos innovadores y exitosos como referencia", w: "refs", p: ["Analizar un juego exitoso consiste en descomponerlo: cuál es su bucle central, qué emoción busca, cómo guía al jugador, qué decisiones de arte y sonido refuerzan su identidad y por qué funcionó en su momento. Se trata de aprender principios, no de copiar.", "Un método útil es la ficha de análisis con público, mecánica distintiva, innovación, puntos débiles y lecciones aplicables. Mirar también el modelo de negocio, la comunidad y las plataformas ayuda a ver por qué una idea escala y otra no."] }
  ] },
  { title: "Generación de Conceptos de Juego", desc: "Premisas, mecánicas, géneros y selección de las mejores ideas.", topics: [
    { t: "Desarrollo de conceptos y premisas para videojuegos", w: "premisa", p: ["Un concepto reúne la fantasía que vive el jugador, la acción principal, el contexto y el motivo para seguir jugando. La premisa lo condensa en una o dos frases claras, a menudo en forma de pitch de ascensor. Si no cabe en un párrafo breve, aún no está maduro.", "Los conceptos actuales piensan desde el inicio en juego por temporadas, contenido creado por la comunidad, partidas cortas y experiencias que viajan entre dispositivos. Una buena premisa abre preguntas que el jugador quiere responder jugando."] },
    { t: "Exploración de diferentes mecánicas y géneros de juego", w: "hibrido", p: ["Cada género trae convenciones: plataformas, puzzle, rol, estrategia, terror, ritmo o simulación. Conocerlas permite respetarlas o romperlas con intención. Las mecánicas se exploran aislando un verbo, como saltar, construir o negociar, y probando variaciones en papel.", "La innovación reciente nace de los híbridos, la jugabilidad emergente y los sistemas que reaccionan a las decisiones del jugador. Cruzar géneros crea tensiones nuevas, pero cada mezcla debe mantener un núcleo claro y fácil de comunicar."] },
    { t: "Evaluación y selección de los conceptos más prometedores", w: "matriz", p: ["Con muchas ideas sobre la mesa hace falta un filtro objetivo. Las matrices de decisión puntúan originalidad, viabilidad técnica, potencial de mercado y pasión del equipo. También sirven las pruebas rápidas con público, que miden interés real y no solo opiniones.", "El criterio más sabio es el riesgo: elegir ideas que el equipo pueda prototipar pronto y que prueben primero su mayor incertidumbre. Descartar a tiempo es una forma de éxito, porque libera recursos para lo que sí funciona."] }
  ] },
  { title: "Prototipado y Desarrollo de Conceptos", desc: "Prototipos, herramientas e iteración basada en pruebas.", topics: [
    { t: "Creación de prototipos de juego para validar ideas y conceptos", w: "protos", p: ["Un prototipo es una versión mínima creada para responder una pregunta concreta: si la mecánica es divertida, si el control se siente bien o si el ritmo funciona. Puede ser de papel, de cajas grises en un motor o un corte vertical con calidad casi final.", "La regla es fallar barato y aprender rápido. Hoy se combinan prototipos físicos, plantillas de motor y generación de recursos temporales con IA para llegar a una versión jugable en días y no en meses."] },
    { t: "Uso de herramientas de diseño y desarrollo para la implementación", w: "tools", p: ["La herramienta correcta depende de la pregunta que se quiere responder. Los motores como Godot, Unity y Unreal ofrecen simulación y despliegue multiplataforma; las herramientas visuales permiten probar sin escribir código; Figma sirve para interfaces y Blender o Aseprite para arte.", "La tendencia es hacia flujos colaborativos en la nube, asistentes de código y bibliotecas de recursos reutilizables. Elegir una pila pequeña y dominarla vale más que probar todas las herramientas."] },
    { t: "Iteración y mejora del prototipo según los resultados", w: "iter", p: ["Iterar es el ciclo de construir, probar, observar y ajustar. Se prueba con jugadores reales, se observa dónde dudan, se miden tiempos y errores, y se decide qué cambiar. Un cambio por vez permite saber qué efecto produjo.", "La telemetría, las grabaciones de sesiones de prueba y el análisis asistido por IA aceleran la lectura de datos. Lo esencial sigue siendo escuchar al jugador y proteger la visión central del juego."] }
  ] },
  { title: "Diseño Narrativo y Estético", desc: "Universos, personajes, estilos visuales y narrativa jugable.", topics: [
    { t: "Diseño de narrativas y universos temáticos", w: "mundo", p: ["Un universo temático establece el tono, las reglas del mundo, su historia y sus conflictos. La narrativa de un juego se construye con estructura, personajes, ritmo y, sobre todo, con la participación del jugador, que no solo lee la historia sino que la provoca.", "Los mundos actuales se diseñan para expandirse en temporadas, cómics, series y comunidades. La coherencia interna es clave: si las reglas del mundo se respetan, el jugador confía y se involucra más."] },
    { t: "Creación de personajes, entornos y estilos visuales", w: "estilo", p: ["Los personajes se diseñan por silueta, personalidad, función en el juego y evolución. Los entornos cuentan historia con pistas visuales, y el estilo visual unifica todo con paleta, formas, iluminación y tipografía. Cada decisión debe reforzar la emoción que se busca.", "Hoy se trabajan guías de estilo, bibliotecas de recursos y herramientas asistidas, cuidando la identidad propia y los derechos de autor. Un estilo limitado pero coherente suele funcionar mejor que uno ambicioso e irregular."] },
    { t: "Integración de la narrativa en la jugabilidad", w: "branch", p: ["La mejor narrativa se juega. Se integra con narrativa ambiental, decisiones con consecuencias, mecánicas que expresan el tema y diálogos que reaccionan a lo que el jugador hace. Evitar largas escenas pasivas mantiene el ritmo.", "Con personajes no jugables más reactivos y sistemas de memoria del mundo, las historias se adaptan a cada jugador. El reto del diseñador es mantener control autoral aun con libertad emergente."] }
  ] },
  { title: "Presentación de Propuestas de Diseño", desc: "Estructura, recursos visuales y pitch persuasivo.", topics: [
    { t: "Estructura y contenido de una propuesta de diseño", w: "propuesta", p: ["Una propuesta ordena la información que un evaluador necesita: título, pitch, público, pilares de diseño, mecánicas, dirección de arte, plataforma, referentes, equipo, presupuesto y cronograma. Debe ser clara, breve y honesta sobre los riesgos.", "Las propuestas modernas son documentos vivos y visuales, enlazados a prototipos y tableros. Mostrar evidencia, como pruebas con jugadores o datos de mercado, convence más que prometer."] },
    { t: "Uso de recursos visuales y narrativos para comunicar la visión", w: "visual", p: ["Los recursos visuales hacen tangible la idea: moodboards, arte conceptual, storyboards, tráileres de concepto y demos jugables. Un buen recurso transmite emoción y claridad con poco texto.", "La narrativa del pitch cuenta la fantasía del juego desde el punto de vista del jugador. Hoy se pueden crear materiales con rapidez usando herramientas asistidas, siempre cuidando coherencia y originalidad."] },
    { t: "Presentación efectiva y persuasiva ante un público objetivo", w: "pitch", p: ["Un pitch eficaz abre con un gancho, plantea un problema o deseo, presenta el concepto, demuestra una prueba, explica el mercado y cierra con una petición clara. Se adapta al público: jurado, inversionistas, editores o equipo.", "Conviene ensayar con tiempo, anticipar preguntas, cuidar el lenguaje corporal y practicar también en formato virtual. Una buena presentación vende la visión, no lista funciones."] }
  ] },
  { title: "Evaluación y Retroalimentación", desc: "Evaluación crítica, comentarios útiles y refinamiento.", topics: [
    { t: "Evaluación crítica de conceptos y propuestas presentados", w: "criterios", p: ["Evaluar críticamente es analizar con criterios claros y no con gustos personales. Se valoran claridad, coherencia, originalidad, viabilidad e impacto en el jugador, apoyándose en evidencias y ejemplos concretos.", "Las rúbricas compartidas hacen la evaluación justa y comparable. Un buen evaluador señala fortalezas, riesgos y siguientes pasos, no solo defectos."] },
    { t: "Obtención de retroalimentación y recomendaciones para mejorar", w: "feedback", p: ["La retroalimentación se obtiene con preguntas abiertas, sesiones de juego observadas, encuestas breves y foros de comunidad. Se distingue entre opiniones, observaciones y propuestas, y se prioriza lo accionable.", "Hoy se recogen datos desde acceso anticipado, pruebas cerradas y herramientas de análisis de texto. Escuchar sin defenderse es una habilidad profesional que se entrena."] },
    { t: "Refinamiento de conceptos y propuestas según la retroalimentación", w: "refina", p: ["Refinar es decidir qué comentarios incorporar, cuáles descartar y qué justificar. Se prioriza por impacto y esfuerzo, se registran las versiones y se comunica claramente qué cambió y por qué.", "Los equipos maduros tratan el diseño como un proceso continuo, con versiones, pruebas y cierres de ciclo. Cada ronda acerca la propuesta a una versión más sólida, clara y diferenciada."] }
  ] }
];

const root = $("#modules");
MODULES.forEach((m, mi) => {
  const inner = h("div", { class: "inner" });
  m.topics.forEach(tp => {
    const wrap = h("div", { class: "widget" }, W[tp.w]());
    let used = false;
    wrap.addEventListener("click", () => { if (!used) { used = true; addXP(10); } });
    inner.append(h("article", { class: "topic" }, h("h3", {}, tp.t), tp.p.map(x => h("p", {}, x)), wrap));
  });
  const btn = h("button", { class: "mod-btn", type: "button", "aria-expanded": "false" }, h("span", { class: "num" }, String(mi + 1)), h("span", {}, h("b", {}, "Módulo " + (mi + 1) + ": " + m.title), h("small", {}, m.desc)), h("span", { class: "chev" }, "\u25BE"));
  const sec = h("section", { class: "module" }, btn, h("div", { class: "panel" }, inner));
  let seen = false;
  btn.addEventListener("click", () => {
    const o = sec.classList.toggle("open");
    btn.setAttribute("aria-expanded", o);
    if (o && !seen) { seen = true; addXP(30); }
  });
  root.append(sec);
});

const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } }), { threshold: .1 }) : null;
document.querySelectorAll(".module").forEach(el => io ? io.observe(el) : el.classList.add("show"));

(() => {
  const el = $("#title"), full = el.textContent; let i = 0;
  el.textContent = "";
  const tick = () => { el.textContent = full.slice(0, ++i); if (i < full.length) setTimeout(tick, 45); };
  tick();
})();

(() => {
  const c = $("#bg"), x = c.getContext("2d"); let w, hg, ps = [];
  const size = () => { w = c.width = innerWidth; hg = c.height = innerHeight; ps = Array.from({ length: Math.min(55, Math.floor(w / 25)) }, () => ({ x: Math.random() * w, y: Math.random() * hg, s: 5 + Math.random() * 14, v: .2 + Math.random() * .6, a: .1 + Math.random() * .25, r: Math.random() * 6 })); };
  size(); addEventListener("resize", size);
  const loop = () => {
    x.clearRect(0, 0, w, hg);
    ps.forEach(p => { p.y -= p.v; p.r += .01; if (p.y < -20) { p.y = hg + 20; p.x = Math.random() * w; } x.save(); x.translate(p.x, p.y); x.rotate(p.r); x.fillStyle = "rgba(29,78,216," + p.a + ")"; x.fillRect(-p.s / 2, -p.s / 2, p.s, p.s); x.restore(); });
    requestAnimationFrame(loop);
  };
  loop();
})();
