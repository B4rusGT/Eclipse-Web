/* =========================================================
   Eclipse: del código al programa
   Interacciones + Presentación ScrollTrigger + Fondo Three.js
   ========================================================= */

(function () {
  "use strict";

  /* ---------- Navegación móvil ---------- */

  const nav = document.querySelector(".nav");
  const navToggle = document.querySelector(".nav-toggle");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const navIconUse = navToggle ? navToggle.querySelector("use") : null;

  function setNav(open) {
    if (!nav || !navToggle) return;
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("nav-open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    if (navIconUse) navIconUse.setAttribute("href", open ? "#i-x" : "#i-menu");
  }

  if (navToggle) {
    navToggle.addEventListener("click", function () {
      setNav(!nav.classList.contains("is-open"));
    });
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setNav(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setNav(false);
  });

  document.addEventListener("click", function (event) {
    if (!nav || !nav.classList.contains("is-open")) return;
    if (!nav.contains(event.target)) setNav(false);
  });

  /* ---------- Progreso de lectura global ---------- */

  const progressBar = document.querySelector(".scroll-progress");

  function updateProgress() {
    if (!progressBar) return;
    const root = document.documentElement;
    const max = root.scrollHeight - root.clientHeight;
    const percent = max > 0 ? (root.scrollTop / max) * 100 : 0;
    progressBar.style.width = percent.toFixed(2) + "%";
  }

  window.addEventListener("scroll", updateProgress, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();

  /* ---------- Historia de Eclipse (Eje cronológico) ---------- */

  const historyEras = [
    {
      badge: "Noviembre de 2001",
      version: "Eclipse 1.0",
      title: "IBM libera el proyecto como código abierto",
      text: "Desarrollado originalmente por Object Technology International (OTI) para sustituir a VisualAge, IBM decidió liberar Eclipse bajo licencia abierta y crear un consorcio inicial junto a empresas como Red Hat, Borland y SuSE.",
      factTitle: "¿Por qué se llama Eclipse?",
      fact: "No tiene relación directa con la astronomía: el nombre nació como un guiño competitivo para «eclipsar» a Microsoft Visual Studio en el mercado de herramientas de desarrollo.",
      statKicker: "Arquitectura pionera",
      statValue: "SWT + Plugins",
      statDesc: "Diseño modular basado en extensiones que permitía añadir nuevos lenguajes y herramientas sin tocar el núcleo."
    },
    {
      badge: "Febrero de 2004",
      version: "Eclipse 3.0 · OSGi",
      title: "Nace la Eclipse Foundation independiente",
      text: "Eclipse deja de estar controlado por IBM y pasa a gestionarse mediante una fundación sin ánimo de lucro. En la versión 3.0 adopta el estándar OSGi (Equinox), convirtiéndose en una plataforma universal para aplicaciones de escritorio.",
      factTitle: "Impacto en la industria",
      fact: "Miles de empresas comenzaron a construir sus propias herramientas internas y productos comerciales sobre Eclipse RCP (Rich Client Platform).",
      statKicker: "Gobernanza abierta",
      statValue: "Eclipse Foundation",
      statDesc: "Comunidad global independiente respaldada por cientos de organizaciones tecnológicas y universidades."
    },
    {
      badge: "2006 – 2017",
      version: "Callisto → Oxygen",
      title: "La era de los trenes de lanzamiento anuales",
      text: "Cada mes de junio, decenas de proyectos se coordinaban para publicarse el mismo día bajo nombres astronómicos y mitológicos: Callisto, Europa, Ganymede, Galileo, Helios, Indigo, Juno, Kepler, Luna, Mars, Neon y Oxygen.",
      factTitle: "Estándar en aulas y empresas",
      fact: "Durante más de una década fue el IDE de referencia indiscutible para el desarrollo Java empresarial (Java EE) y en ciclos formativos de programación.",
      statKicker: "Tradición astronómica",
      statValue: "12 lanzamientos",
      statDesc: "Sincronización anual de millones de líneas de código bajo nombres ordenados alfabéticamente."
    },
    {
      badge: "Septiembre de 2018",
      version: "Eclipse 2018-09",
      title: "Actualizaciones cada tres meses",
      text: "Para adaptarse al ritmo rápido de las nuevas versiones de Java (que pasaron a publicarse cada 6 meses), Eclipse abandonó los nombres temáticos y adoptó un calendario trimestral: marzo (03), junio (06), septiembre (09) y diciembre (12).",
      factTitle: "Soporte inmediato para Java",
      fact: "Gracias a este cambio, los desarrolladores reciben soporte para las últimas novedades del lenguaje Java pocas semanas después de su salida.",
      statKicker: "Ritmo ágil",
      statValue: "4 versiones / año",
      statDesc: "Identificadas directamente por año y mes (como 2024-12 o 2025-03) para facilitar su mantenimiento."
    },
    {
      badge: "Actualidad",
      version: "IDE + Cloud + IoT",
      title: "Mucho más que un IDE de escritorio",
      text: "Hoy la Eclipse Foundation alberga más de 400 proyectos: desde el clásico Eclipse IDE para Java y C/C++ hasta herramientas en la nube como Eclipse Che, Jakarta EE, Adoptium (Temurin JDK) y estándares para automoción e IoT.",
      factTitle: "Un legado vivo",
      fact: "Aunque hoy compite con editores ligeros como VS Code o IntelliJ IDEA, sigue siendo uno de los pilares fundamentales del ecosistema Java mundial.",
      statKicker: "Ecosistema global",
      statValue: "+400 proyectos",
      statDesc: "Incluye el entorno de ejecución Java Temurin, Jakarta EE y herramientas modernas en navegador."
    }
  ];

  const tlNodes = Array.from(document.querySelectorAll(".tl-node"));
  const tlFill = document.getElementById("tl-fill");
  const tlBadge = document.getElementById("tl-badge");
  const tlVersion = document.getElementById("tl-version");
  const tlTitle = document.getElementById("tl-title");
  const tlText = document.getElementById("tl-text");
  const tlFactTitle = document.getElementById("tl-fact-title");
  const tlFact = document.getElementById("tl-fact");
  const tlStatKicker = document.getElementById("tl-stat-kicker");
  const tlStatValue = document.getElementById("tl-stat-value");
  const tlStatDesc = document.getElementById("tl-stat-desc");
  const tlCount = document.getElementById("tl-count");
  const tlPrev = document.getElementById("tl-prev");
  const tlNext = document.getElementById("tl-next");
  let currentEra = -1;

  function showHistoryEra(index) {
    if (!tlNodes.length || !tlTitle) return;
    const clamped = Math.max(0, Math.min(historyEras.length - 1, index));
    if (clamped === currentEra) return;
    currentEra = clamped;
    const era = historyEras[currentEra];

    tlNodes.forEach(function (node, idx) {
      const active = idx === currentEra;
      node.classList.toggle("is-active", active);
      node.classList.toggle("is-passed", idx < currentEra);
      node.setAttribute("aria-pressed", String(active));
    });

    if (tlFill) {
      const pct = (currentEra / (historyEras.length - 1)) * 100;
      tlFill.style.width = pct + "%";
    }

    tlBadge.textContent = era.badge;
    tlVersion.textContent = era.version;
    tlTitle.textContent = era.title;
    tlText.textContent = era.text;
    if (tlFactTitle) tlFactTitle.textContent = era.factTitle;
    tlFact.textContent = era.fact;
    tlStatKicker.textContent = era.statKicker;
    tlStatValue.textContent = era.statValue;
    tlStatDesc.textContent = era.statDesc;
    if (tlCount) tlCount.textContent = currentEra + 1 + " / " + historyEras.length;
    if (tlPrev) tlPrev.disabled = currentEra === 0;
    if (tlNext) tlNext.disabled = currentEra === historyEras.length - 1;
  }

  tlNodes.forEach(function (node) {
    node.addEventListener("click", function () {
      showHistoryEra(Number(node.dataset.era));
    });
  });

  if (tlPrev) {
    tlPrev.addEventListener("click", function () {
      showHistoryEra(currentEra - 1);
    });
  }

  if (tlNext) {
    tlNext.addEventListener("click", function () {
      showHistoryEra(currentEra + 1);
    });
  }

  showHistoryEra(0);

  /* ---------- El viaje de un programa ---------- */

  const journeySteps = [
    {
      kicker: "Paso 1 de 6 · El contenedor",
      title: "Todo empieza con un proyecto",
      text: "Un proyecto reúne el código, las bibliotecas y la configuración de tu programa. Es la carpeta raíz que Eclipse utiliza para organizarlo todo.",
      hint: "File → New → Java Project. Ponle un nombre, elige la versión de Java y pulsa Finish.",
      code:
        "MiPrimerProyecto/\n" +
        "├── src/\n" +
        "├── JRE System Library\n" +
        "└── .settings/"
    },
    {
      kicker: "Paso 2 de 6 · El orden",
      title: "Los paquetes agrupan el código",
      text: "Un paquete es una carpeta dentro de src que agrupa clases relacionadas. También evita que dos clases con el mismo nombre choquen entre sí.",
      hint: "Clic derecho en src → New → Package. Escribe el nombre en minúsculas: saludos.",
      code:
        "src/\n" +
        "└── saludos/\n" +
        "    └── (aquí irá la clase)\n\n" +
        "package saludos;"
    },
    {
      kicker: "Paso 3 de 6 · El molde",
      title: "La clase define el programa",
      text: "Una clase agrupa datos y comportamientos. Si es pública, el archivo debe llamarse igual que ella: HolaMundo.java. Dentro colocaremos el método main.",
      hint: "New → Class. Marca la opción public static void main para crear el punto de entrada.",
      code:
        "saludos/\n" +
        "└── HolaMundo.java\n\n" +
        "public class HolaMundo {\n" +
        "    // aquí va el código\n" +
        "}"
    },
    {
      kicker: "Paso 4 de 6 · Las instrucciones",
      title: "Escribimos el código",
      text: "Dentro de main escribimos las órdenes que ejecutará el programa. Eclipse colorea la sintaxis, autocompleta y avisa de los errores mientras escribimos.",
      hint: "Escribe System.out. y pulsa Ctrl + Espacio para ver las sugerencias del editor.",
      code:
        "public static void main(String[] args) {\n" +
        "    System.out.println(\"Hola, mundo\");\n" +
        "}"
    },
    {
      kicker: "Paso 5 de 6 · La traducción",
      title: "Eclipse compila el código",
      text: "Al guardar, Eclipse compila y genera un archivo .class con bytecode. Si algo no es correcto, subraya el fallo y lo añade al panel Problems.",
      hint: "Project → Build Automatically suele estar activo. Corrige todos los errores antes de ejecutar.",
      code:
        "HolaMundo.java  →  HolaMundo.class\n\n" +
        "✓ Compilación correcta\n" +
        "0 errors · 0 warnings"
    },
    {
      kicker: "Paso 6 de 6 · El resultado",
      title: "La JVM ejecuta el programa",
      text: "Eclipse arranca la máquina virtual de Java y muestra la salida en la consola. Si el comportamiento no es el esperado, el depurador permite parar y revisar el estado.",
      hint: "Run → Run (Ctrl + F11). El resultado aparece en la vista Console.",
      code:
        "> Hola, mundo\n" +
        "Terminated · exit code 0"
    }
  ];

  const stepButtons = Array.from(document.querySelectorAll(".step-btn"));
  const jdKicker = document.getElementById("jd-kicker");
  const jdTitle = document.getElementById("jd-title");
  const jdText = document.getElementById("jd-text");
  const jdHint = document.getElementById("jd-hint");
  const jdCode = document.getElementById("jd-code");
  const jdCount = document.getElementById("jd-count");
  const jdPrev = document.getElementById("jd-prev");
  const jdNext = document.getElementById("jd-next");
  let currentStep = 0;

  function showJourneyStep(index) {
    if (!stepButtons.length || !jdTitle) return;
    const clamped = Math.max(0, Math.min(journeySteps.length - 1, index));
    if (clamped === currentStep && jdTitle.textContent === journeySteps[clamped].title) return;
    currentStep = clamped;
    const step = journeySteps[currentStep];

    stepButtons.forEach(function (button, buttonIndex) {
      const active = buttonIndex === currentStep;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    jdKicker.textContent = step.kicker;
    jdTitle.textContent = step.title;
    jdText.textContent = step.text;
    jdHint.textContent = step.hint;
    jdCode.textContent = step.code;
    if (jdCount) jdCount.textContent = currentStep + 1 + " / " + journeySteps.length;
    if (jdPrev) jdPrev.disabled = currentStep === 0;
    if (jdNext) jdNext.disabled = currentStep === journeySteps.length - 1;
  }

  stepButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      showJourneyStep(Number(button.dataset.step));
    });
  });

  if (jdPrev) {
    jdPrev.addEventListener("click", function () {
      showJourneyStep(currentStep - 1);
    });
  }

  if (jdNext) {
    jdNext.addEventListener("click", function () {
      showJourneyStep(currentStep + 1);
    });
  }

  showJourneyStep(0);

  /* ---------- Zonas de la interfaz ---------- */

  const zones = {
    explorer: {
      title: "Explorador de proyectos",
      text: "Muestra la jerarquía del proyecto: carpetas, paquetes, clases y bibliotecas. Desde aquí se crean, abren y organizan los archivos.",
      tip: "Consejo: doble clic en un archivo para abrirlo en el editor."
    },
    editor: {
      title: "Editor de código",
      text: "Es la zona central donde escribes el programa. Eclipse colorea la sintaxis, numera las líneas y te avisa de los errores mientras trabajas.",
      tip: "Consejo: Ctrl + Espacio abre el autocompletado."
    },
    console: {
      title: "Consola",
      text: "Muestra la salida del programa y los mensajes del sistema mientras se ejecuta. Es la forma más rápida de comprobar si el resultado es correcto.",
      tip: "Consejo: ábrela con Window → Show View → Console."
    },
    toolbar: {
      title: "Barra de herramientas",
      text: "Botones rápidos para crear, guardar, ejecutar y depurar sin entrar en los menús. Los iconos cambian según la perspectiva activa.",
      tip: "Consejo: el botón verde con el triángulo ejecuta el programa."
    },
    problems: {
      title: "Panel de errores",
      text: "Lista los errores y advertencias que detecta el compilador. Al hacer doble clic en uno, Eclipse te lleva a la línea exacta del fallo.",
      tip: "Consejo: Ctrl + 1 abre las correcciones rápidas sobre el código."
    }
  };

  const zoneOrder = ["explorer", "editor", "console", "toolbar", "problems"];
  const zoneButtons = Array.from(document.querySelectorAll(".zone-btn"));
  const zonePins = Array.from(document.querySelectorAll(".pin[data-zone-btn]"));
  const zoneRegions = Array.from(document.querySelectorAll(".ide [data-zone]"));
  const zoneTitle = document.getElementById("zone-title");
  const zoneText = document.getElementById("zone-text");
  const zoneTip = document.getElementById("zone-tip");
  let activeZoneKey = "";

  function activateZone(zoneKey) {
    const zone = zones[zoneKey];
    if (!zone || zoneKey === activeZoneKey) return;
    activeZoneKey = zoneKey;

    zoneRegions.forEach(function (region) {
      region.classList.toggle("is-active", region.dataset.zone === zoneKey);
    });

    zoneButtons.forEach(function (button) {
      const active = button.dataset.zoneBtn === zoneKey;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    if (zoneTitle) zoneTitle.textContent = zone.title;
    if (zoneText) zoneText.textContent = zone.text;
    if (zoneTip) zoneTip.textContent = zone.tip;
  }

  zoneButtons.concat(zonePins).forEach(function (button) {
    button.addEventListener("click", function () {
      activateZone(button.dataset.zoneBtn);
    });
  });

  activateZone("editor");

  /* ---------- Autoajuste de diapositivas al alto visible ---------- */

  const slides = Array.from(document.querySelectorAll(".slide-section"));

  function fitAllSlides() {
    const isDesktop = window.innerWidth >= 961;
    const headerHeight = 68;
    const verticalBreathing = 34;
    const availableHeight = window.innerHeight - headerHeight - verticalBreathing;

    slides.forEach(function (slide) {
      const container = slide.querySelector(":scope > .container");
      if (!container) return;

      if (!isDesktop) {
        container.style.transform = "";
        container.style.transformOrigin = "";
        return;
      }

      container.style.transform = "none";
      const naturalHeight = container.offsetHeight;

      if (naturalHeight > availableHeight && availableHeight > 280) {
        const scale = Math.max(0.7, availableHeight / naturalHeight);
        container.style.transformOrigin = "center center";
        container.style.transform = "scale(" + scale.toFixed(4) + ")";
      } else {
        container.style.transform = "";
        container.style.transformOrigin = "";
      }
    });
  }

  /* ---------- Reto de programación (Dificultad progresiva) ---------- */

  const challenges = [
    {
      file: "Reto1.java",
      badge: "Nivel 1 · Básico",
      kicker: "Pregunta · Reto 1 de 3",
      prompt: "Parece sencillo, pero las comillas cambian el significado. ¿Qué sale en consola?",
      lines: [
        '<span class="tok-kw">public class</span> <span class="tok-type">Reto1</span> {',
        '    <span class="tok-kw">public static void</span> <span class="tok-fn">main</span>(<span class="tok-type">String</span>[] args) {',
        '        <span class="tok-type">int</span> a = <span class="tok-num">7</span>;',
        '        <span class="tok-type">int</span> b = <span class="tok-num">3</span>;',
        '&nbsp;',
        '        System.out.<span class="tok-fn">println</span>(a + b);',
        '        System.out.<span class="tok-fn">println</span>(<span class="tok-str">"a + b"</span>);',
        '    }',
        '}'
      ],
      options: [
        { letter: "A", html: "<code>10</code> y <code>a + b</code>", correct: true },
        { letter: "B", html: "<code>73</code> y <code>a + b</code>", correct: false },
        { letter: "C", html: "<code>10</code> y <code>10</code>", correct: false },
        { letter: "D", html: "Un error de compilación", correct: false }
      ],
      okFeedback: "<strong>¡Exacto!</strong> Sin comillas, Java suma los números; con comillas, imprime el texto literal.",
      badFeedback: "<strong>Casi.</strong> Fíjate en las comillas: <code>a + b</code> suma variables, mientras que <code>\"a + b\"</code> es un texto fijo.",
      explanation: "<strong>La respuesta correcta es la A.</strong> Sin comillas, Java suma los números: 7 + 3 = 10. Con comillas, el texto se imprime literalmente.",
      consoleLines: ["10", "a + b"]
    },
    {
      file: "Reto2.java",
      badge: "Nivel 2 · Intermedio",
      kicker: "Pregunta · Reto 2 de 3",
      prompt: "En Java, el operador + suma números o concatena texto según lo que encuentre de izquierda a derecha.",
      lines: [
        '<span class="tok-kw">public class</span> <span class="tok-type">Reto2</span> {',
        '    <span class="tok-kw">public static void</span> <span class="tok-fn">main</span>(<span class="tok-type">String</span>[] args) {',
        '        <span class="tok-type">int</span> x = <span class="tok-num">4</span>;',
        '        <span class="tok-type">int</span> y = <span class="tok-num">6</span>;',
        '&nbsp;',
        '        System.out.<span class="tok-fn">println</span>(x + y + <span class="tok-str">" puntos"</span>);',
        '        System.out.<span class="tok-fn">println</span>(<span class="tok-str">"Total: "</span> + x + y);',
        '    }',
        '}'
      ],
      options: [
        { letter: "A", html: "<code>10 puntos</code> y <code>Total: 10</code>", correct: false },
        { letter: "B", html: "<code>10 puntos</code> y <code>Total: 46</code>", correct: true },
        { letter: "C", html: "<code>46 puntos</code> y <code>Total: 46</code>", correct: false },
        { letter: "D", html: "<code>46 puntos</code> y <code>Total: 10</code>", correct: false }
      ],
      okFeedback: "<strong>¡Muy bien!</strong> Primero suma 4 + 6 = 10; luego, al encontrar un <code>String</code>, concatena 4 y 6 como texto.",
      badFeedback: "<strong>Ojo al orden izquierda-derecha.</strong> Una vez que aparece un <code>String</code> en la concatenación, el resto de <code>+</code> unen texto.",
      explanation: "<strong>La respuesta correcta es la B.</strong> En la primera línea se suman 4 + 6 = 10 antes de unir <code>\" puntos\"</code>. En la segunda, <code>\"Total: \"</code> convierte la expresión en texto y concatena <code>4</code> y <code>6</code> (<code>Total: 46</code>).",
      consoleLines: ["10 puntos", "Total: 46"]
    },
    {
      file: "Reto3.java",
      badge: "Nivel 3 · Avanzado",
      kicker: "Pregunta · Reto 3 de 3",
      prompt: "Combina post-incremento (<code>n++</code>) con división entera entre dos variables <code>int</code>.",
      lines: [
        '<span class="tok-kw">public class</span> <span class="tok-type">Reto3</span> {',
        '    <span class="tok-kw">public static void</span> <span class="tok-fn">main</span>(<span class="tok-type">String</span>[] args) {',
        '        <span class="tok-type">int</span> n = <span class="tok-num">5</span>;',
        '        <span class="tok-type">int</span> r = n++;',
        '        <span class="tok-type">double</span> mitad = r / <span class="tok-num">2</span>;',
        '&nbsp;',
        '        System.out.<span class="tok-fn">println</span>(r + <span class="tok-str">" | "</span> + n);',
        '        System.out.<span class="tok-fn">println</span>(mitad);',
        '    }',
        '}'
      ],
      options: [
        { letter: "A", html: "<code>5 | 6</code> y <code>2.5</code>", correct: false },
        { letter: "B", html: "<code>6 | 6</code> y <code>3.0</code>", correct: false },
        { letter: "C", html: "<code>5 | 6</code> y <code>2.0</code>", correct: true },
        { letter: "D", html: "<code>5 | 5</code> y <code>2.5</code>", correct: false }
      ],
      okFeedback: "<strong>¡Crack!</strong> <code>n++</code> asigna 5 a <code>r</code> y luego sube <code>n</code> a 6; además <code>5 / 2</code> es división entera (2) antes de pasar a <code>double</code> (2.0).",
      badFeedback: "<strong>Doble trampa:</strong> <code>n++</code> incrementa después de asignar, y dividir dos <code>int</code> (<code>r / 2</code>) trunca decimales antes de guardar en <code>double</code>.",
      explanation: "<strong>La respuesta correcta es la C.</strong> <code>r</code> recibe <code>5</code> y <code>n</code> pasa a valer <code>6</code>. Después, <code>r / 2</code> divide dos enteros (<code>5 / 2 = 2</code>) y al asignarlo a <code>double</code> resulta <code>2.0</code>.",
      consoleLines: ["5 | 6", "2.0"]
    }
  ];

  const challengeTabs = Array.from(document.querySelectorAll(".challenge-tab"));
  const challengeFile = document.getElementById("challenge-file");
  const challengeBadge = document.getElementById("challenge-badge");
  const challengeCodeLines = document.getElementById("challenge-code-lines");
  const quizKicker = document.getElementById("quiz-kicker");
  const quizPrompt = document.getElementById("quiz-prompt");
  const quizOptionsContainer = document.getElementById("quiz-options");
  const quizFeedback = document.getElementById("quiz-feedback");
  const quizReveal = document.getElementById("quiz-reveal");
  const quizAnswer = document.getElementById("quiz-answer");
  const quizExplanation = document.getElementById("quiz-explanation");
  const quizConsole = document.getElementById("quiz-console");
  const quizReset = document.getElementById("quiz-reset");

  let activeChallengeIdx = 0;
  let quizAnswered = false;

  function renderChallenge(index) {
    const clamped = Math.max(0, Math.min(challenges.length - 1, index));
    activeChallengeIdx = clamped;
    quizAnswered = false;

    const item = challenges[activeChallengeIdx];

    challengeTabs.forEach(function (tab, idx) {
      const selected = idx === activeChallengeIdx;
      tab.classList.toggle("is-active", selected);
      tab.setAttribute("aria-pressed", String(selected));
    });

    if (challengeFile) challengeFile.textContent = item.file;
    if (challengeBadge) challengeBadge.textContent = item.badge;
    if (quizKicker) quizKicker.textContent = item.kicker;
    if (quizPrompt) quizPrompt.innerHTML = item.prompt;

    if (challengeCodeLines) {
      challengeCodeLines.innerHTML = item.lines
        .map(function (lineHtml, i) {
          return '<span class="ln" data-ln="' + (i + 1) + '">' + lineHtml + "</span>";
        })
        .join("");
    }

    if (quizOptionsContainer) {
      quizOptionsContainer.innerHTML = item.options
        .map(function (opt) {
          return (
            '<button class="quiz-option" type="button" data-correct="' +
            String(opt.correct) +
            '"><span class="letter">' +
            opt.letter +
            "</span><span>" +
            opt.html +
            "</span></button>"
          );
        })
        .join("");

      Array.from(quizOptionsContainer.querySelectorAll(".quiz-option")).forEach(function (option) {
        option.addEventListener("click", function () {
          if (quizAnswered) return;
          quizAnswered = true;

          const isCorrect = option.dataset.correct === "true";
          const allOpts = Array.from(quizOptionsContainer.querySelectorAll(".quiz-option"));

          allOpts.forEach(function (btn) {
            btn.disabled = true;
            if (btn.dataset.correct === "true") btn.classList.add("is-correct");
          });

          if (!isCorrect) option.classList.add("is-wrong");

          if (quizFeedback) {
            quizFeedback.classList.add("show", isCorrect ? "ok" : "bad");
            quizFeedback.innerHTML = isCorrect ? item.okFeedback : item.badFeedback;
          }

          fitAllSlides();
        });
      });
    }

    if (quizFeedback) {
      quizFeedback.classList.remove("show", "ok", "bad");
      quizFeedback.innerHTML = "";
    }

    if (quizAnswer) {
      quizAnswer.classList.remove("show");
    }

    if (quizExplanation) {
      quizExplanation.innerHTML = item.explanation;
    }

    if (quizConsole) {
      const outHtml = item.consoleLines
        .map(function (line) {
          return '<p><span class="prompt">›</span> ' + line + "</p>";
        })
        .join("");
      quizConsole.innerHTML = outHtml + '<p class="meta">Terminated · exit code 0</p>';
    }

    if (quizReveal) {
      quizReveal.setAttribute("aria-expanded", "false");
      quizReveal.textContent = "Mostrar respuesta";
    }

    fitAllSlides();
  }

  challengeTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      renderChallenge(Number(tab.dataset.challenge));
    });
  });

  if (quizReveal) {
    quizReveal.addEventListener("click", function () {
      if (!quizAnswer) return;
      const open = quizAnswer.classList.toggle("show");
      quizReveal.setAttribute("aria-expanded", String(open));
      quizReveal.textContent = open ? "Ocultar respuesta" : "Mostrar respuesta";
      fitAllSlides();
    });
  }

  if (quizReset) {
    quizReset.addEventListener("click", function () {
      renderChallenge(activeChallengeIdx);
    });
  }

  renderChallenge(0);

  /* ---------- Recalcular alto al desplegar menús ---------- */

  document.querySelectorAll(".menu-card").forEach(function (card) {
    card.addEventListener("toggle", fitAllSlides);
  });

  /* ---------- Error y solución ---------- */

  const errorDemo = document.getElementById("error-demo");
  const errorStateButtons = Array.from(document.querySelectorAll("[data-error-state]"));
  const errorFixButton = document.getElementById("error-fix");

  function setErrorState(state) {
    if (!errorDemo) return;

    errorStateButtons.forEach(function (button) {
      const active = button.dataset.errorState === state;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    errorDemo.querySelectorAll("[data-code]").forEach(function (codeBlock) {
      codeBlock.hidden = codeBlock.dataset.code !== state;
    });

    errorDemo.querySelectorAll("[data-panel]").forEach(function (panel) {
      panel.hidden = panel.dataset.panel !== state;
    });

    errorDemo.classList.toggle("is-fixed", state === "fixed");

    if (errorFixButton) {
      errorFixButton.disabled = state === "fixed";
      errorFixButton.innerHTML =
        state === "fixed"
          ? 'Corrección aplicada <svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>'
          : 'Aplicar corrección <svg class="icon" aria-hidden="true"><use href="#i-check"/></svg>';
    }

    fitAllSlides();
  }

  errorStateButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      setErrorState(button.dataset.errorState);
    });
  });

  if (errorFixButton) {
    errorFixButton.addEventListener("click", function () {
      setErrorState("fixed");
    });
  }

  setErrorState("error");

  /* =========================================================
     FONDO INTERACTIVO CON THREE.JS (ECLIPSE ORBITAL SOBRIO)
     ========================================================= */

  const threeState = {
    posX: 2.35,
    posY: 0,
    posZ: -0.4,
    rotY: 0,
    rotX: 0,
    scale: 1,
    wireOpacity: 0.16,
    particleOpacity: 0.28
  };

  if (typeof window.THREE !== "undefined") {
    const canvas = document.getElementById("three-bg");
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      100
    );
    camera.position.z = 7.5;

    const renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true,
      alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
    scene.add(ambientLight);

    const keyLight = new THREE.PointLight(0x6366f1, 1.5, 25);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0xcbd5e1, 1.1, 25);
    rimLight.position.set(-4.5, -2.5, 4);
    scene.add(rimLight);

    const eclipseGroup = new THREE.Group();
    scene.add(eclipseGroup);

    const coreGeo = new THREE.IcosahedronGeometry(1.5, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0x0b0e17,
      roughness: 0.52,
      metalness: 0.65,
      flatShading: true
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    eclipseGroup.add(coreMesh);

    const wireGeo = new THREE.IcosahedronGeometry(1.56, 1);
    const edgesGeo = new THREE.EdgesGeometry(wireGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: threeState.wireOpacity
    });
    const wireMesh = new THREE.LineSegments(edgesGeo, wireMat);
    eclipseGroup.add(wireMesh);

    const haloGeo = new THREE.TorusGeometry(2.12, 0.011, 16, 120);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xcbd5e1,
      transparent: true,
      opacity: 0.24
    });
    const haloRing = new THREE.Mesh(haloGeo, haloMat);
    haloRing.rotation.x = Math.PI * 0.34;
    haloRing.rotation.y = -Math.PI * 0.16;
    eclipseGroup.add(haloRing);

    const outerRingGeo = new THREE.TorusGeometry(2.6, 0.007, 16, 120);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.18
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.rotation.x = -Math.PI * 0.28;
    outerRing.rotation.y = Math.PI * 0.22;
    eclipseGroup.add(outerRing);

    const particlesCount = 180;
    const positions = new Float32Array(particlesCount * 3);
    for (let i = 0; i < particlesCount * 3; i += 3) {
      positions[i] = (Math.random() - 0.5) * 19;
      positions[i + 1] = (Math.random() - 0.5) * 13;
      positions[i + 2] = (Math.random() - 0.5) * 10 - 2;
    }
    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particlesMat = new THREE.PointsMaterial({
      color: 0xcbd5e1,
      size: 0.026,
      transparent: true,
      opacity: threeState.particleOpacity
    });
    const particlesMesh = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particlesMesh);

    const mouse = { x: 0, y: 0 };
    const targetMouse = { x: 0, y: 0 };

    window.addEventListener("mousemove", function (e) {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    window.addEventListener("resize", function () {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    const clock = new THREE.Clock();

    function renderThree() {
      requestAnimationFrame(renderThree);
      const elapsed = clock.getElapsedTime();

      mouse.x += (targetMouse.x - mouse.x) * 0.05;
      mouse.y += (targetMouse.y - mouse.y) * 0.05;

      eclipseGroup.position.x += (threeState.posX - eclipseGroup.position.x) * 0.07;
      eclipseGroup.position.y += (threeState.posY - eclipseGroup.position.y) * 0.07;
      eclipseGroup.position.z += (threeState.posZ - eclipseGroup.position.z) * 0.07;
      eclipseGroup.scale.setScalar(threeState.scale);

      eclipseGroup.rotation.y = elapsed * 0.12 + threeState.rotY + mouse.x * 0.35;
      eclipseGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.06 + threeState.rotX - mouse.y * 0.28;

      haloRing.rotation.z = elapsed * 0.16;
      outerRing.rotation.z = -elapsed * 0.11;

      wireMat.opacity = threeState.wireOpacity;
      particlesMat.opacity = threeState.particleOpacity;

      particlesMesh.rotation.y = elapsed * 0.02 + mouse.x * 0.06;
      particlesMesh.rotation.x = -mouse.y * 0.05;

      renderer.render(scene, camera);
    }

    renderThree();
  }

  /* =========================================================
     PRESENTACIÓN INTERACTIVA CON GSAP + SCROLLTRIGGER
     ========================================================= */

  const hudPills = Array.from(document.querySelectorAll(".hud-pill"));
  const hudFills = Array.from(document.querySelectorAll(".hud-pill-fill"));
  const hudCurrent = document.getElementById("hud-current");

  function updateSlideHUD(slideIndex, progress) {
    if (hudCurrent) {
      hudCurrent.textContent = String(slideIndex + 1).padStart(2, "0");
    }

    hudPills.forEach(function (pill, i) {
      pill.classList.toggle("is-active", i === slideIndex);
      if (!hudFills[i]) return;
      if (i < slideIndex) {
        hudFills[i].style.height = "100%";
      } else if (i === slideIndex) {
        hudFills[i].style.height = Math.round(progress * 100) + "%";
      } else {
        hudFills[i].style.height = "0%";
      }
    });

    navLinks.forEach(function (link, i) {
      link.classList.toggle("is-active", i === slideIndex);
    });
  }

  fitAllSlides();
  window.addEventListener("load", fitAllSlides);
  window.addEventListener("resize", function () {
    fitAllSlides();
    if (typeof window.ScrollTrigger !== "undefined") {
      ScrollTrigger.refresh();
    }
  });

  if (typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    const mm = gsap.matchMedia();

    mm.add("(min-width: 961px)", function () {
      fitAllSlides();

      // 0. INICIO (#inicio)
      gsap.set("#inicio .hero-step", { opacity: 0, y: 20 });

      const tlInicio = gsap.timeline({
        scrollTrigger: {
          trigger: "#inicio",
          start: "top top",
          end: "+=1400",
          pin: true,
          scrub: 0.8,
          onUpdate: function (self) {
            updateSlideHUD(0, self.progress);
          }
        }
      });

      tlInicio
        .to("#inicio .hero-step", {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.35,
          ease: "power2.out"
        }, 0)
        .to(threeState, {
          rotY: 0.8,
          duration: 1.4
        }, 0)
        .to({}, { duration: 0.35 });

      // 1. QUÉ ES (#que-es)
      gsap.set("#que-es .s-head", { opacity: 0, y: 22 });
      gsap.set("#que-es .s-item", { opacity: 0, y: 24 });

      const tlQueEs = gsap.timeline({
        scrollTrigger: {
          trigger: "#que-es",
          start: "top top",
          end: "+=2300",
          pin: true,
          scrub: 0.85,
          onEnter: function () {
            gsap.to(threeState, { posX: -2.4, posZ: -1.8, wireOpacity: 0.08, particleOpacity: 0.14, duration: 0.8 });
          },
          onEnterBack: function () {
            gsap.to(threeState, { posX: -2.4, posZ: -1.8, wireOpacity: 0.08, particleOpacity: 0.14, duration: 0.8 });
          },
          onLeaveBack: function () {
            gsap.to(threeState, { posX: 2.35, posZ: -0.4, wireOpacity: 0.16, particleOpacity: 0.28, duration: 0.8 });
          },
          onUpdate: function (self) {
            updateSlideHUD(1, self.progress);
          }
        }
      });

      tlQueEs
        .to("#que-es .s-head", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
        .to("#que-es .s-item", {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.55,
          ease: "power2.out"
        })
        .to(threeState, { rotY: 1.6, duration: 2 }, 0)
        .to({}, { duration: 0.45 });

      // 2. HISTORIA (#historia)
      gsap.set("#historia .s-head", { opacity: 0, y: 22 });
      gsap.set("#historia .s-item", { opacity: 0, y: 24 });

      const tlHistoria = gsap.timeline({
        scrollTrigger: {
          trigger: "#historia",
          start: "top top",
          end: "+=2600",
          pin: true,
          scrub: 0.85,
          onEnter: function () {
            gsap.to(threeState, { posX: -2.2, posZ: -1.6, wireOpacity: 0.1, particleOpacity: 0.18, duration: 0.8 });
          },
          onEnterBack: function () {
            gsap.to(threeState, { posX: -2.2, posZ: -1.6, wireOpacity: 0.1, particleOpacity: 0.18, duration: 0.8 });
          },
          onUpdate: function (self) {
            updateSlideHUD(2, self.progress);
            if (self.progress >= 0.18) {
              const eraProgress = Math.min(1, (self.progress - 0.18) / 0.72);
              const targetEra = Math.min(4, Math.floor(eraProgress * 5));
              showHistoryEra(targetEra);
            }
          }
        }
      });

      tlHistoria
        .to("#historia .s-head", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to("#historia .s-item", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
        .to(threeState, { rotY: 2.15, duration: 2.4 }, 0)
        .to({}, { duration: 1.6 });

      // 3. RECORRIDO (#recorrido)
      gsap.set("#recorrido .s-head", { opacity: 0, y: 22 });
      gsap.set("#recorrido .s-item", { opacity: 0, y: 24 });

      const tlRecorrido = gsap.timeline({
        scrollTrigger: {
          trigger: "#recorrido",
          start: "top top",
          end: "+=2800",
          pin: true,
          scrub: 0.85,
          onEnter: function () {
            gsap.to(threeState, { posX: 2.4, posZ: -0.8, wireOpacity: 0.18, particleOpacity: 0.28, duration: 0.8 });
          },
          onEnterBack: function () {
            gsap.to(threeState, { posX: 2.4, posZ: -0.8, wireOpacity: 0.18, particleOpacity: 0.28, duration: 0.8 });
          },
          onUpdate: function (self) {
            updateSlideHUD(3, self.progress);
            if (self.progress >= 0.18) {
              const stepProgress = Math.min(1, (self.progress - 0.18) / 0.72);
              const targetStep = Math.min(5, Math.floor(stepProgress * 6));
              showJourneyStep(targetStep);
            }
          }
        }
      });

      tlRecorrido
        .to("#recorrido .s-head", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to("#recorrido .s-item", { opacity: 1, y: 0, duration: 0.6, ease: "power2.out" })
        .to(threeState, { rotY: 2.7, rotX: 0.2, duration: 2.6 }, 0)
        .to({}, { duration: 1.8 });

      // 3. INTERFAZ (#interfaz)
      gsap.set("#interfaz .s-head", { opacity: 0, y: 22 });
      gsap.set("#interfaz .s-item", { opacity: 0, y: 24 });

      const tlInterfaz = gsap.timeline({
        scrollTrigger: {
          trigger: "#interfaz",
          start: "top top",
          end: "+=2600",
          pin: true,
          scrub: 0.85,
          onEnter: function () {
            gsap.to(threeState, { posX: 0, posZ: -2.2, wireOpacity: 0.08, particleOpacity: 0.12, duration: 0.8 });
          },
          onEnterBack: function () {
            gsap.to(threeState, { posX: 0, posZ: -2.2, wireOpacity: 0.08, particleOpacity: 0.12, duration: 0.8 });
          },
          onUpdate: function (self) {
            updateSlideHUD(4, self.progress);
            if (self.progress >= 0.22) {
              const zProg = Math.min(1, (self.progress - 0.22) / 0.68);
              const zIdx = Math.min(zoneOrder.length - 1, Math.floor(zProg * zoneOrder.length));
              activateZone(zoneOrder[zIdx]);
            }
          }
        }
      });

      tlInterfaz
        .to("#interfaz .s-head", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to("#interfaz .s-item", { opacity: 1, y: 0, duration: 0.65, stagger: 0.35, ease: "power2.out" })
        .to(threeState, { rotY: 3.4, duration: 2.4 }, 0)
        .to({}, { duration: 1.5 });

      // 4. MENÚS (#menus)
      gsap.set("#menus .s-head", { opacity: 0, y: 22 });
      gsap.set("#menus .s-item", { opacity: 0, y: 20 });

      const tlMenus = gsap.timeline({
        scrollTrigger: {
          trigger: "#menus",
          start: "top top",
          end: "+=2200",
          pin: true,
          scrub: 0.85,
          onEnter: function () {
            gsap.to(threeState, { posX: 2.5, posZ: -1.8, wireOpacity: 0.08, particleOpacity: 0.14, duration: 0.8 });
          },
          onEnterBack: function () {
            gsap.to(threeState, { posX: 2.5, posZ: -1.8, wireOpacity: 0.08, particleOpacity: 0.14, duration: 0.8 });
          },
          onUpdate: function (self) {
            updateSlideHUD(5, self.progress);
          }
        }
      });

      tlMenus
        .to("#menus .s-head", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to("#menus .s-item", {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.25,
          ease: "power2.out"
        })
        .to(threeState, { rotY: 4.1, duration: 2.2 }, 0)
        .to({}, { duration: 0.45 });

      // 5. RETO (#reto)
      gsap.set("#reto .s-head", { opacity: 0, y: 22 });
      gsap.set("#reto .s-item", { opacity: 0, y: 24 });

      const tlReto = gsap.timeline({
        scrollTrigger: {
          trigger: "#reto",
          start: "top top",
          end: "+=1900",
          pin: true,
          scrub: 0.85,
          onEnter: function () {
            gsap.to(threeState, { posX: -2.4, posZ: -1.8, wireOpacity: 0.08, particleOpacity: 0.14, duration: 0.8 });
          },
          onEnterBack: function () {
            gsap.to(threeState, { posX: -2.4, posZ: -1.8, wireOpacity: 0.08, particleOpacity: 0.14, duration: 0.8 });
          },
          onUpdate: function (self) {
            updateSlideHUD(6, self.progress);
          }
        }
      });

      tlReto
        .to("#reto .s-head", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to("#reto .s-item", {
          opacity: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.55,
          ease: "power2.out"
        })
        .to(threeState, { rotY: 4.8, duration: 1.9 }, 0)
        .to({}, { duration: 0.45 });

      // 6. ERRORES (#errores)
      gsap.set("#errores .s-head", { opacity: 0, y: 22 });
      gsap.set("#errores .s-item", { opacity: 0, y: 22 });

      const tlErrores = gsap.timeline({
        scrollTrigger: {
          trigger: "#errores",
          start: "top top",
          end: "+=2300",
          pin: true,
          scrub: 0.85,
          onEnter: function () {
            gsap.to(threeState, { posX: 2.3, posZ: -1.8, wireOpacity: 0.08, particleOpacity: 0.14, duration: 0.8 });
          },
          onEnterBack: function () {
            gsap.to(threeState, { posX: 2.3, posZ: -1.8, wireOpacity: 0.08, particleOpacity: 0.14, duration: 0.8 });
          },
          onUpdate: function (self) {
            updateSlideHUD(7, self.progress);
          }
        }
      });

      tlErrores
        .to("#errores .s-head", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to("#errores .s-item", {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.45,
          ease: "power2.out"
        })
        .to(threeState, { rotY: 5.5, duration: 2.2 }, 0)
        .to({}, { duration: 0.45 });

      // 7. EN CLASE (#clase)
      gsap.set("#clase .s-head", { opacity: 0, y: 22 });
      gsap.set("#clase .s-item", { opacity: 0, y: 22 });

      const tlClase = gsap.timeline({
        scrollTrigger: {
          trigger: "#clase",
          start: "top top",
          end: "+=2300",
          pin: true,
          scrub: 0.85,
          onEnter: function () {
            gsap.to(threeState, { posX: 0, posZ: -2.0, wireOpacity: 0.08, particleOpacity: 0.12, duration: 0.8 });
          },
          onEnterBack: function () {
            gsap.to(threeState, { posX: 0, posZ: -2.0, wireOpacity: 0.08, particleOpacity: 0.12, duration: 0.8 });
          },
          onUpdate: function (self) {
            updateSlideHUD(8, self.progress);
          }
        }
      });

      tlClase
        .to("#clase .s-head", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to("#clase .s-item", {
          opacity: 1,
          y: 0,
          duration: 0.65,
          stagger: 0.32,
          ease: "power2.out"
        })
        .to(threeState, { rotY: 6.2, duration: 2.2 }, 0)
        .to({}, { duration: 0.45 });

      // 8. VALORACIÓN (#valoracion)
      gsap.set("#valoracion .s-head", { opacity: 0, y: 22 });
      gsap.set("#valoracion .s-item", { opacity: 0, y: 24 });

      const tlValoracion = gsap.timeline({
        scrollTrigger: {
          trigger: "#valoracion",
          start: "top top",
          end: "+=2000",
          pin: true,
          scrub: 0.85,
          onEnter: function () {
            gsap.to(threeState, { posX: 0, posZ: -0.6, wireOpacity: 0.18, particleOpacity: 0.3, duration: 0.8 });
          },
          onEnterBack: function () {
            gsap.to(threeState, { posX: 0, posZ: -0.6, wireOpacity: 0.18, particleOpacity: 0.3, duration: 0.8 });
          },
          onUpdate: function (self) {
            updateSlideHUD(9, self.progress);
          }
        }
      });

      tlValoracion
        .to("#valoracion .s-head", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" })
        .to("#valoracion .s-item", {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.65,
          ease: "power2.out"
        })
        .to(threeState, { rotY: 7.0, duration: 2 }, 0)
        .to({}, { duration: 0.5 });
    });

    mm.add("(max-width: 960px)", function () {
      fitAllSlides();
      gsap.set(".hero-step, .s-head, .s-item", { clearProps: "all" });
    });
  }
})();