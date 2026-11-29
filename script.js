/* =========================================================
   Eclipse: del código al programa
   Interacciones de la página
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

  /* ---------- Progreso de lectura y enlace activo ---------- */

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

  if ("IntersectionObserver" in window) {
    const sectionLinks = new Map();
    navLinks.forEach(function (link) {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) sectionLinks.set(target, link);
    });

    const navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            link.classList.toggle("is-active", sectionLinks.get(entry.target) === link);
          });
        });
      },
      { rootMargin: "-42% 0px -52% 0px", threshold: 0 }
    );

    sectionLinks.forEach(function (link, section) {
      navObserver.observe(section);
    });
  }

  /* ---------- Animaciones al entrar en pantalla ---------- */

  const revealElements = Array.from(document.querySelectorAll(".reveal"));

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -45px 0px" }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add("is-visible");
    });
  }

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
    currentStep = Math.max(0, Math.min(journeySteps.length - 1, index));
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

  const zoneButtons = Array.from(document.querySelectorAll(".zone-btn"));
  const zonePins = Array.from(document.querySelectorAll(".pin[data-zone-btn]"));
  const zoneRegions = Array.from(document.querySelectorAll(".ide [data-zone]"));
  const zoneTitle = document.getElementById("zone-title");
  const zoneText = document.getElementById("zone-text");
  const zoneTip = document.getElementById("zone-tip");

  function activateZone(zoneKey) {
    const zone = zones[zoneKey];
    if (!zone) return;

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

  /* ---------- Reto de programación ---------- */

  const quizOptions = Array.from(document.querySelectorAll(".quiz-option"));
  const quizFeedback = document.getElementById("quiz-feedback");
  const quizReveal = document.getElementById("quiz-reveal");
  const quizAnswer = document.getElementById("quiz-answer");
  const quizReset = document.getElementById("quiz-reset");
  let quizAnswered = false;

  quizOptions.forEach(function (option) {
    option.addEventListener("click", function () {
      if (quizAnswered) return;
      quizAnswered = true;

      const isCorrect = option.dataset.correct === "true";

      quizOptions.forEach(function (item) {
        item.disabled = true;
        if (item.dataset.correct === "true") item.classList.add("is-correct");
      });

      if (!isCorrect) option.classList.add("is-wrong");

      if (quizFeedback) {
        quizFeedback.classList.add("show", isCorrect ? "ok" : "bad");
        quizFeedback.innerHTML = isCorrect
          ? "<strong>¡Exacto!</strong> Los números se suman y el texto entre comillas se imprime tal cual."
          : "<strong>Casi.</strong> Fíjate en las comillas: cambian por completo lo que se imprime. La correcta está marcada en verde.";
      }
    });
  });

  if (quizReveal) {
    quizReveal.addEventListener("click", function () {
      if (!quizAnswer) return;
      const open = quizAnswer.classList.toggle("show");
      quizReveal.setAttribute("aria-expanded", String(open));
      quizReveal.textContent = open ? "Ocultar respuesta" : "Mostrar respuesta";
    });
  }

  if (quizReset) {
    quizReset.addEventListener("click", function () {
      quizAnswered = false;
      quizOptions.forEach(function (option) {
        option.disabled = false;
        option.classList.remove("is-correct", "is-wrong");
      });
      if (quizFeedback) {
        quizFeedback.classList.remove("show", "ok", "bad");
        quizFeedback.textContent = "";
      }
      if (quizAnswer) quizAnswer.classList.remove("show");
      if (quizReveal) {
        quizReveal.setAttribute("aria-expanded", "false");
        quizReveal.textContent = "Mostrar respuesta";
      }
    });
  }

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
})();
