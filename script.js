const STORY_DATA = {
  scenes: {
    umbral: {
      name: "Sala I · El Umbral",
      description: "Muros con grano de yeso, veta de madera cálida y un cono de luz sobre el primer cruce.",
      artTheme: "umbral",
      hotspots: [
        {
          id: "boleto_doblado",
          label: "Boleto de entrada",
          x: 28,
          y: 58,
          tag: "VITRINA I · PRIMER ENCUENTRO",
          title: "Un ticket con tinta desvanecida",
          text: "El borde del papel está ligeramente doblado y conserva marcas de humedad. Fue guardado en el bolsillo de un abrigo sin saber que esa noche marcaría un antes y un después.",
          reviveMemoryText:
            "Recuerdas la lluvia ligera afuera y cómo ambos se refugiaron bajo el mismo alero riéndose de lo tarde que era para empezar una conversación.",
          leaveMemoryText:
            "Observas el papel un instante y decides no forzar la escena. A veces basta saber que existió sin repetirlo.",
          requires: null,
          unlocksMessage: "Se ilumina una segunda vitrina en esta sala."
        },
        {
          id: "llave_antigua",
          label: "Llave con cinta azul",
          x: 68,
          y: 46,
          tag: "VITRINA II · PROMESA PENDIENTE",
          title: "Una llave que ya no abre su puerta",
          text: "El latón tiene un desgaste suave por el uso y la cinta azul está deshilachada en los bordes. Representa el momento en que hablaron del futuro como si fuera seguro.",
          reviveMemoryText:
            "Vuelves a escuchar la promesa dicha en voz baja: «Nos veremos en este mismo lugar cuando pase el invierno». Duele un poco lo fácil que sonaba entonces.",
          leaveMemoryText:
            "Dejas la llave intacta sobre el terciopelo. No necesitas comprobar si aún encaja en algún sitio.",
          requires: "boleto_doblado",
          lockedHint: "Examina primero el boleto de entrada para entender qué noche abrió esta sala."
        }
      ]
    },
    ecos: {
      name: "Sala II · Los Ecos",
      description: "Un salón acústico con reflejos fríos en el cristal y memorias suspendidas en el aire.",
      artTheme: "ecos",
      hotspots: [
        {
          id: "cassette_roto",
          label: "Cinta de audio",
          x: 34,
          y: 60,
          tag: "VITRINA III · VOZ EN LA NOCHE",
          title: "Una grabación de veinte segundos",
          text: "La carcasa plástica muestra pequeñas rayas y la cinta magnética está tensa. En el fondo se escucha el rumor de una calle tranquila y una risa interrumpida.",
          reviveMemoryText:
            "Escuchas de nuevo aquella voz diciendo «¿Qué pasa si algún día miro atrás?», una pregunta que entonces sonó a juego y hoy pesa distinto.",
          leaveMemoryText:
            "Apagas mentalmente la cinta antes de que llegue al final. No todo eco necesita ser repetido.",
          requires: null
        },
        {
          id: "carta_sin_enviar",
          label: "Sobre cerrado",
          x: 72,
          y: 52,
          tag: "VITRINA IV · LO QUE NO SE DIJO",
          title: "Un sobre sin estampilla",
          text: "El papel tiene textura de algodón con dobleces marcados por haberlo llevado en la mano. Fue escrito de madrugada, cuando sobraban palabras y faltaba valor.",
          reviveMemoryText:
            "Lees entre líneas lo que no te atreviste a pedir: quedarse un poco más, no fingir indiferencia, admitir cuánto importaba aquel encuentro.",
          leaveMemoryText:
            "Dejas el sobre sellado. Hay palabras que cumplen su función simplemente por haber sido escritas.",
          requires: "cassette_roto",
          lockedHint: "Escucha primero el fragmento de la cinta de audio antes de acercarte al sobre."
        }
      ]
    },
    invierno: {
      name: "Sala III · El Invierno",
      description: "Sombras largas, tela pesada con pliegues y el pulso detenido de la madrugada.",
      artTheme: "invierno",
      hotspots: [
        {
          id: "bufanda_gris",
          label: "Bufanda de lana",
          x: 38,
          y: 44,
          tag: "VITRINA V · DESPEDIDA",
          title: "Lana gris con olor a noche fría",
          text: "Los pliegues densos de la lana conservan la forma de cómo quedó doblada tras una despedida breve, sin reproches pero con demasiada distancia.",
          reviveMemoryText:
            "Sientes el frío de la acera y el instante exacto en que supieron que el adiós no era temporal, aunque ninguno dijera la palabra final.",
          leaveMemoryText:
            "Doblas la lana con cuidado y das un paso atrás. El frío de esa noche ya no tiene por qué acompañarte hoy.",
          requires: null
        },
        {
          id: "reloj_parado",
          label: "Reloj de bolsillo",
          x: 74,
          y: 62,
          tag: "VITRINA VI · EL TIEMPO",
          title: "Manecillas detenidas a las 02:14",
          text: "El cristal abombado del reloj refleja la luz tenue de la sala mientras las agujas permanecen quietas. Afuera el tiempo siguió su curso.",
          reviveMemoryText:
            "Te preguntas si pudiste haber dicho otra cosa aquella noche. Por un segundo sientes el vértigo de querer rebobinarlo todo.",
          leaveMemoryText:
            "Miras el reloj y aceptas que las horas no vuelven atrás, pero tampoco te condenan a vivir detenida en ellas.",
          requires: "bufanda_gris",
          lockedHint: "Observa primero la bufanda de lana antes de inspeccionar el reloj."
        }
      ]
    }
  },

  decisions: [
    {
      id: "decision_1",
      actTag: "UMBRAL DE DECISIÓN I · LA HUELLA",
      title: "Frente a la vitrina principal",
      context:
        "Has recorrido las salas y visto cómo cada objeto guarda una parte distinta de aquella noche. Ante ti queda una última vitrina abierta: puedes quedarte a reconstruir cada detalle o cerrar el ciclo de la noche.",
      choices: [
        {
          id: "d1_aceptar",
          title: "Agradecer lo vivido y cerrar la vitrina",
          hint: "Honras el recuerdo sin exigir que el pasado regrese.",
          effects: { aceptacion: +25, nostalgia: -10 },
          logText: "Vitrina principal: Elegiste cerrar la memoria con gratitud y calma.",
          consequence:
            "Bajas la tapa de cristal con suavidad. El recuerdo no desaparece, pero deja de exigirte que te quedes atrapada dentro de él."
        },
        {
          id: "d1_nostalgia",
          title: "Quedarte un rato más mirando los detalles",
          hint: "Te aferras a la emoción exacta de aquella noche.",
          effects: { aceptacion: -15, nostalgia: +25 },
          logText: "Vitrina principal: Decidiste quedarte contemplando lo que ya no está.",
          consequence:
            "Te inclinas sobre el cristal y repasas cada contorno. Todo se vuelve vívido otra vez, pero el silencio del museo se siente más largo."
        },
        {
          id: "d1_impulso",
          title: "Abrir todas las notas de golpe para buscar respuestas",
          hint: "Intentas forzar un sentido que quizá nunca existió.",
          effects: { aceptacion: -20, nostalgia: +10 },
          logText: "Vitrina principal: Buscaste respuestas inmediatas entre todos los recuerdos.",
          consequence:
            "Revisas un fragmento tras otro con prisa. Cuanto más buscas una explicación definitiva, más se difumina la noche original."
        }
      ]
    },
    {
      id: "decision_2",
      actTag: "UMBRAL DE DECISIÓN II · LA SALIDA",
      title: "La puerta hacia la madrugada",
      context:
        "Al fondo del pasillo se abre la puerta hacia la calle silenciosa. La noche afuera está fresca y real. ¿Cómo cruzas el umbral al salir del museo?",
      choices: [
        {
          id: "d2_serena",
          title: "Caminar hacia la calle con el paso ligero",
          hint: "Llevas la memoria como aprendizaje, no como ancla.",
          effects: { aceptacion: +25, nostalgia: -15 },
          logText: "Salida del museo: Cruzaste hacia la madrugada con serenidad.",
          consequence:
            "El aire nocturno te recibe con claridad. Sabes qué ocurrió aquella noche y también sabes quién eres hoy al salir."
        },
        {
          id: "d2_mirar_atras",
          title: "Mirar una última vez hacia las salas oscuras",
          hint: "Sientes que dejas una parte de ti dentro del recorrido.",
          effects: { aceptacion: -15, nostalgia: +25 },
          logText: "Salida del museo: Miraste atrás antes de apagar las luces del pasillo.",
          consequence:
            "Las luces de las vitrinas quedan atrás, pero en tu mente sigue sonando el eco de aquella noche como si acabara de suceder."
        },
        {
          id: "d2_duda",
          title: "Dudarlo en el umbral sin decidirte a partir",
          hint: "El cansancio emocional te deja suspendida entre dos tiempos.",
          effects: { aceptacion: -25, nostalgia: +5 },
          logText: "Salida del museo: Te detuviste en el umbral cargada de incertidumbre.",
          consequence:
            "Permaneces unos minutos entre la luz tenue del museo y la madrugada. Entiendes que seguir dudando también es una forma de cansancio."
        }
      ]
    }
  ],

  endings: {
    cicatriz_calma: {
      badge: "FINAL I · CICATRIZ EN CALMA",
      title: "La noche ya no pesa",
      story:
        "Sales del museo cuando empieza a aclararse el horizonte. Los recuerdos de aquella noche siguen ahí, nítidos y humanos, pero ya no te piden que vivas en ellos. Has transformado la nostalgia en paz.",
      reflection:
        "Recordar no tiene por qué ser una condena: a veces es solo la prueba de que hubo algo real que hoy puedes soltar con dignidad."
    },
    vitrina_cerrada: {
      badge: "FINAL II · LA VITRINA CERRADA",
      title: "Presa de un instante perfecto",
      story:
        "Cada sala quedó ordenada en tu memoria como una fotografía intacta. Afuera la ciudad despierta, pero por dentro sigues habitando la misma noche, mirando a través de un cristal invisible.",
      reflection:
        "Guardar un recuerdo intacto puede ser hermoso, pero vivir solo dentro de él te impide habitar el presente que te espera."
    },
    eco_madrugada: {
      badge: "FINAL III · ECO DE MADRUGADA",
      title: "Demasiado ruido en el recuerdo",
      story:
        "Intentaste abarcar cada detalle y cada pregunta de aquella noche en un solo recorrido. Al cruzar la puerta, el cansancio te recuerda que no todas las historias tienen un cierre limpio.",
      reflection:
        "No todo lo que no se resolvió necesita una respuesta hoy; a veces la calma llega cuando dejas de exigirle al pasado lo que ya no puede darte."
    }
  }
};

const STORAGE_KEY = "night_we_met_museo_v1";

let state = {
  currentScreen: "screen-intro",
  currentScene: "umbral",
  aceptacion: 50,
  nostalgia: 50,
  visitedHotspots: [],
  currentDecisionIndex: 0,
  decisionLog: [],
  unlockedEndings: []
};

let activeSpot = null;

const screens = document.querySelectorAll(".screen");
const hud = document.getElementById("hud");
const barAceptacion = document.getElementById("bar-aceptacion");
const barNostalgia = document.getElementById("bar-nostalgia");
const countDecisiones = document.getElementById("count-decisiones");
const endingsBadge = document.getElementById("endings-badge");
const stageCanvas = document.getElementById("stage-canvas");

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
    } catch (e) {
      console.error("Error al cargar el recorrido:", e);
    }
  }
}

function resetStoryProgress() {
  const preservedEndings = [...state.unlockedEndings];
  state = {
    currentScreen: "screen-character",
    currentScene: "umbral",
    aceptacion: 50,
    nostalgia: 50,
    visitedHotspots: [],
    currentDecisionIndex: 0,
    decisionLog: [],
    unlockedEndings: preservedEndings
  };
  saveState();
  updateHUD();
  navigateTo("screen-character");
}

function navigateTo(screenId) {
  screens.forEach((sec) => sec.classList.remove("active"));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add("active");
    state.currentScreen = screenId;
  }

  if (screenId === "screen-intro") {
    hud.classList.add("hidden");
  } else {
    hud.classList.remove("hidden");
  }

  if (screenId === "screen-explore") {
    renderScene(state.currentScene);
  } else if (screenId === "screen-decision") {
    renderDecision(state.currentDecisionIndex);
  } else if (screenId === "screen-ending") {
    renderEnding();
  }

  saveState();
}

function updateHUD() {
  const clamp = (val) => Math.max(0, Math.min(100, val));
  state.aceptacion = clamp(state.aceptacion);
  state.nostalgia = clamp(state.nostalgia);

  barAceptacion.style.width = `${state.aceptacion}%`;
  barNostalgia.style.width = `${state.nostalgia}%`;
  countDecisiones.textContent = state.decisionLog.length;
  endingsBadge.textContent = `Finales descubiertos: ${state.unlockedEndings.length} / 3`;
}

function getSceneSVG(theme) {
  const palettes = {
    umbral: {
      wallTop: "#1a2438",
      wallBottom: "#0b0f19",
      woodDark: "#241914",
      woodLight: "#3b281f",
      accent: "#e8c582",
      lightRgba: "rgba(232, 197, 130, 0.22)"
    },
    ecos: {
      wallTop: "#132136",
      wallBottom: "#080d17",
      woodDark: "#18202e",
      woodLight: "#28364d",
      accent: "#6d9ac4",
      lightRgba: "rgba(109, 154, 196, 0.22)"
    },
    invierno: {
      wallTop: "#1d2233",
      wallBottom: "#090b12",
      woodDark: "#1c1a24",
      woodLight: "#2e2a3b",
      accent: "#c97b84",
      lightRgba: "rgba(201, 123, 132, 0.20)"
    }
  };
  const p = palettes[theme] || palettes.umbral;
  document.documentElement.style.setProperty("--scene-light-color", p.lightRgba);

  return `
    <svg viewBox="0 0 900 450" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="wallGrad-${theme}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${p.wallTop}"/>
          <stop offset="72%" stop-color="${p.wallBottom}"/>
          <stop offset="100%" stop-color="#05070c"/>
        </linearGradient>
        <linearGradient id="floorWood-${theme}" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="${p.woodDark}"/>
          <stop offset="50%" stop-color="${p.woodLight}"/>
          <stop offset="100%" stop-color="${p.woodDark}"/>
        </linearGradient>
        <linearGradient id="glassShine-${theme}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.16"/>
          <stop offset="45%" stop-color="#ffffff" stop-opacity="0.02"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0.09"/>
        </linearGradient>
        <filter id="plasterGrain-${theme}" x="0%" y="0%" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" result="noise"/>
          <feColorMatrix type="matrix" values="0 0 0 0 1   0 0 0 0 1   0 0 0 0 1  0 0 0 0.045 0" in="noise" result="softNoise"/>
          <feComposite in="softNoise" in2="SourceGraphic" operator="over"/>
        </filter>
      </defs>

      <!-- Muro arquitectónico con perspectiva y textura de yeso -->
      <rect width="900" height="335" fill="url(#wallGrad-${theme})" filter="url(#plasterGrain-${theme})"/>

      <!-- Líneas de perspectiva hacia el fondo de la galería -->
      <polygon points="180,55 720,55 650,335 250,335" fill="rgba(255,255,255,0.015)" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>
      <line x1="0" y1="55" x2="180" y2="55" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>
      <line x1="720" y1="55" x2="900" y2="55" stroke="rgba(255,255,255,0.07)" stroke-width="1"/>

      <!-- Vitrina arquitectónica central con reflejo de cristal -->
      <rect x="275" y="95" width="350" height="195" rx="8" fill="rgba(8, 12, 20, 0.65)" stroke="rgba(232,197,130,0.22)" stroke-width="1.5"/>
      <polygon points="295,105 430,105 350,280 295,280" fill="url(#glassShine-${theme})"/>
      <line x1="275" y1="290" x2="625" y2="290" stroke="${p.accent}" stroke-opacity="0.25" stroke-width="2"/>

      <!-- Piso de madera con vetas -->
      <rect x="0" y="335" width="900" height="115" fill="url(#floorWood-${theme})"/>
      <line x1="0" y1="335" x2="900" y2="335" stroke="rgba(255,255,255,0.12)" stroke-width="1.5"/>
      <line x1="0" y1="365" x2="900" y2="365" stroke="rgba(0,0,0,0.38)" stroke-width="1"/>
      <line x1="0" y1="402" x2="900" y2="402" stroke="rgba(0,0,0,0.45)" stroke-width="1.2"/>
    </svg>
  `;
}

function renderScene(sceneKey) {
  state.currentScene = sceneKey;
  const sceneData = STORY_DATA.scenes[sceneKey];

  document.querySelectorAll(".loc-tab").forEach((tab) => {
    tab.classList.toggle("active", tab.dataset.scene === sceneKey);
  });

  document.getElementById("scene-name").textContent = sceneData.name;
  document.getElementById("scene-desc").textContent = sceneData.description;
  document.getElementById("stage-art").innerHTML = getSceneSVG(sceneData.artTheme);

  const hotspotsLayer = document.getElementById("hotspots-layer");
  hotspotsLayer.innerHTML = "";

  sceneData.hotspots.forEach((spot) => {
    const isVisited = state.visitedHotspots.includes(spot.id);
    const isLocked = spot.requires && !state.visitedHotspots.includes(spot.requires);

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `hotspot ${isVisited ? "visited" : ""} ${isLocked ? "locked" : ""}`;
    btn.style.left = `${spot.x}%`;
    btn.style.top = `${spot.y}%`;
    btn.textContent = isLocked ? `🔒 ${spot.label}` : spot.label;

    btn.addEventListener("click", () => handleHotspotClick(spot, isLocked));
    hotspotsLayer.appendChild(btn);
  });

  updateExploreProgress();
}

function handleHotspotClick(spot, isLocked) {
  const modal = document.getElementById("modal-object");
  const unlockNote = document.getElementById("modal-unlock-note");
  const actionsBox = document.getElementById("memory-choice-actions");
  const resultBox = document.getElementById("memory-result-box");

  activeSpot = spot;
  resultBox.classList.add("hidden");

  if (isLocked) {
    document.getElementById("modal-tag").textContent = "VITRINA RESERVADA";
    document.getElementById("modal-title").textContent = spot.label;
    document.getElementById("modal-text").textContent = spot.lockedHint;
    unlockNote.classList.add("hidden");
    actionsBox.classList.add("hidden");
    modal.showModal();
    return;
  }

  document.getElementById("modal-tag").textContent = spot.tag;
  document.getElementById("modal-title").textContent = spot.title;
  document.getElementById("modal-text").textContent = spot.text;
  actionsBox.classList.remove("hidden");

  if (!state.visitedHotspots.includes(spot.id)) {
    state.visitedHotspots.push(spot.id);
  }

  if (spot.unlocksMessage) {
    unlockNote.textContent = `✦ ${spot.unlocksMessage}`;
    unlockNote.classList.remove("hidden");
  } else {
    unlockNote.classList.add("hidden");
  }

  modal.showModal();
  renderScene(state.currentScene);
  saveState();
}

function applyMemoryChoice(revive) {
  if (!activeSpot) return;

  const actionsBox = document.getElementById("memory-choice-actions");
  const resultBox = document.getElementById("memory-result-box");
  const resultText = document.getElementById("memory-result-text");

  if (revive) {
    state.nostalgia += 12;
    state.aceptacion -= 5;
    state.decisionLog.push(`Reviviste el recuerdo de "${activeSpot.label}".`);
    resultText.textContent = activeSpot.reviveMemoryText;
  } else {
    state.aceptacion += 12;
    state.nostalgia -= 5;
    state.decisionLog.push(`Dejaste en silencio la memoria de "${activeSpot.label}".`);
    resultText.textContent = activeSpot.leaveMemoryText;
  }

  actionsBox.classList.add("hidden");
  resultBox.classList.remove("hidden");
  updateHUD();
  renderBitacora();
  saveState();
}

function updateExploreProgress() {
  const totalSpots = 6;
  const found = state.visitedHotspots.length;
  document.getElementById("clues-progress").textContent = `${found}/${totalSpots}`;

  const btnDecision = document.getElementById("btn-trigger-decision");
  if (found >= 3) {
    btnDecision.classList.remove("hidden");
  } else {
    btnDecision.classList.add("hidden");
  }
}

function renderDecision(index) {
  const decision = STORY_DATA.decisions[index];
  if (!decision) {
    navigateTo("screen-ending");
    return;
  }

  document.getElementById("decision-act-tag").textContent = decision.actTag;
  document.getElementById("decision-title").textContent = decision.title;
  document.getElementById("decision-context").textContent = decision.context;

  const choicesGrid = document.getElementById("choices-grid");
  const consequenceBox = document.getElementById("consequence-box");
  choicesGrid.innerHTML = "";
  consequenceBox.classList.add("hidden");

  decision.choices.forEach((choice) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "choice-card";
    card.innerHTML = `
      <span class="choice-title">${choice.title}</span>
      <span class="choice-hint">${choice.hint}</span>
    `;

    card.addEventListener("click", () => selectChoice(choice, card));
    choicesGrid.appendChild(card);
  });
}

function selectChoice(choice, selectedCard) {
  document.querySelectorAll(".choice-card").forEach((c) => {
    c.disabled = true;
  });
  selectedCard.classList.add("selected");

  state.aceptacion += choice.effects.aceptacion;
  state.nostalgia += choice.effects.nostalgia;
  state.decisionLog.push(choice.logText);

  updateHUD();
  renderBitacora();
  saveState();

  const consequenceBox = document.getElementById("consequence-box");
  document.getElementById("consequence-text").textContent = choice.consequence;
  consequenceBox.classList.remove("hidden");
}

function determineEndingKey() {
  if (state.aceptacion < 32 && state.nostalgia >= 55) {
    return "eco_madrugada";
  }
  if (state.aceptacion >= 62) {
    return "cicatriz_calma";
  }
  return "vitrina_cerrada";
}

function renderEnding() {
  const endingKey = determineEndingKey();
  const ending = STORY_DATA.endings[endingKey];

  if (!state.unlockedEndings.includes(endingKey)) {
    state.unlockedEndings.push(endingKey);
    saveState();
    updateHUD();
  }

  document.getElementById("ending-badge").textContent = ending.badge;
  document.getElementById("ending-title").textContent = ending.title;
  document.getElementById("ending-story").textContent = ending.story;
  document.getElementById("ending-reflection").textContent = ending.reflection;

  const list = document.getElementById("ending-choices-list");
  list.innerHTML = "";
  state.decisionLog.forEach((entry) => {
    const li = document.createElement("li");
    li.textContent = entry;
    list.appendChild(li);
  });
}

function renderBitacora() {
  const list = document.getElementById("bitacora-list");
  list.innerHTML = "";

  if (state.decisionLog.length === 0) {
    list.innerHTML = `<li class="empty-msg">Aún no has registrado recuerdos ni decisiones.</li>`;
    return;
  }

  state.decisionLog.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function bindParallax() {
  if (!stageCanvas) return;

  stageCanvas.addEventListener("mousemove", (event) => {
    const rect = stageCanvas.getBoundingClientRect();
    const normX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const normY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    stageCanvas.style.setProperty("--pointer-x", `${(-normX).toFixed(3)}px`);
    stageCanvas.style.setProperty("--pointer-y", `${(-normY).toFixed(3)}px`);
  });

  stageCanvas.addEventListener("mouseleave", () => {
    stageCanvas.style.setProperty("--pointer-x", "0px");
    stageCanvas.style.setProperty("--pointer-y", "0px");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  loadState();
  updateHUD();
  renderBitacora();
  bindParallax();

  const btnContinue = document.getElementById("btn-continue");
  if (state.currentScreen !== "screen-intro" && state.visitedHotspots.length > 0) {
    btnContinue.classList.remove("hidden");
  }

  document.getElementById("btn-start").addEventListener("click", () => {
    resetStoryProgress();
  });

  btnContinue.addEventListener("click", () => {
    navigateTo(state.currentScreen);
  });

  document.getElementById("btn-to-explore").addEventListener("click", () => {
    navigateTo("screen-explore");
  });

  document.querySelectorAll(".loc-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      renderScene(tab.dataset.scene);
    });
  });

  document.getElementById("btn-trigger-decision").addEventListener("click", () => {
    state.currentDecisionIndex = 0;
    navigateTo("screen-decision");
  });

  document.getElementById("btn-after-decision").addEventListener("click", () => {
    state.currentDecisionIndex += 1;
    if (state.currentDecisionIndex < STORY_DATA.decisions.length) {
      renderDecision(state.currentDecisionIndex);
    } else {
      navigateTo("screen-ending");
    }
  });

  const modalObj = document.getElementById("modal-object");
  document.getElementById("btn-close-modal").addEventListener("click", () => modalObj.close());
  document.getElementById("btn-close-after-choice").addEventListener("click", () => modalObj.close());
  document.getElementById("btn-revive-memory").addEventListener("click", () => applyMemoryChoice(true));
  document.getElementById("btn-leave-memory").addEventListener("click", () => applyMemoryChoice(false));

  const modalBitacora = document.getElementById("modal-bitacora");
  document.getElementById("btn-bitacora").addEventListener("click", () => {
    renderBitacora();
    modalBitacora.showModal();
  });
  document.getElementById("btn-close-bitacora").addEventListener("click", () => modalBitacora.close());

  document.getElementById("btn-reiniciar-hud").addEventListener("click", resetStoryProgress);
  document.getElementById("btn-restart-ending").addEventListener("click", resetStoryProgress);
});
