const DATA_URL = "data/script.sample.json";
const SAVE_KEY = "petit-mignon-vn-save";
const BGM_KEY = "petit-mignon-vn-bgm-enabled";
const BGM_VOLUME = 0.42;
const BGM_DUCK_VOLUME = 0.06;
const CHARACTER_IDS = ["hyejin", "leni", "tia", "vanya"];
const BACKGROUNDS = {
  scene_00_title: "assets/scenes/scene_00_title.png",
  scene_01_morning_all: "assets/scenes/scene_01_morning_all.png",
  scene_02_first_guest_all: "assets/scenes/scene_02_first_guest_all.png",
  scene_03_morning_break_all: "assets/scenes/scene_03_morning_break_all.png",
  scene_morning_hyejin: "assets/scenes/scene_morning_hyejin.png",
  scene_morning_leni: "assets/scenes/scene_morning_leni.png",
  scene_morning_tia: "assets/scenes/scene_morning_tia.png",
  scene_morning_vanya: "assets/scenes/scene_morning_vanya.png",
  cg_ending_hyejin: "assets/scenes/cg_ending_hyejin.png",
  cg_ending_leni: "assets/scenes/cg_ending_leni.png",
  cg_ending_tia: "assets/scenes/cg_ending_tia.png",
  cg_ending_vanya: "assets/scenes/cg_ending_vanya.png",
  cg_normal_ending: "assets/scenes/cg_normal_ending.png",
  cafe_entrance_morning: "assets/backgrounds/bg_cafe_morning.png",
  cafe_counter_morning: "assets/backgrounds/bg_cafe_morning.png",
  menu_shelf_morning: "assets/backgrounds/bg_cafe_open.png",
  window_table_morning: "assets/backgrounds/bg_cafe_morning.png",
  cafe_hall_open: "assets/backgrounds/bg_cafe_open.png",
  cafe_hall_lunch: "assets/backgrounds/bg_cafe_lunch.png",
  cafe_hall_afternoon: "assets/backgrounds/bg_cafe_afternoon.png",
  cafe_window_afternoon: "assets/backgrounds/bg_cafe_window.png",
  cafe_hall_evening: "assets/backgrounds/bg_cafe_evening.png",
  cafe_entrance_night: "assets/backgrounds/bg_cafe_night_entrance.png"
};
const MOBILE_BACKGROUNDS = {
  scene_00_title: "assets/scenes/scene_00_title_mobile.png",
  scene_01_morning_all: "assets/scenes/scene_01_morning_all_mobile.png",
  scene_03_morning_break_all: "assets/scenes/scene_03_morning_break_all_mobile.png",
  scene_morning_hyejin: "assets/scenes/scene_morning_hyejin_mobile.png",
  scene_morning_leni: "assets/scenes/scene_morning_leni_mobile.png",
  scene_morning_tia: "assets/scenes/scene_morning_tia_mobile.png",
  scene_morning_vanya: "assets/scenes/scene_morning_vanya_mobile.png",
  cg_ending_hyejin: "assets/scenes/cg_ending_hyejin_mobile.png",
  cg_ending_leni: "assets/scenes/cg_ending_leni_mobile.png",
  cg_ending_tia: "assets/scenes/cg_ending_tia_mobile.png",
  cg_ending_vanya: "assets/scenes/cg_ending_vanya_mobile.png",
  cg_normal_ending: "assets/scenes/cg_normal_ending_mobile.png",
  cafe_entrance_morning: "assets/backgrounds/bg_cafe_morning_mobile.png",
  cafe_counter_morning: "assets/backgrounds/bg_cafe_morning_mobile.png",
  menu_shelf_morning: "assets/backgrounds/bg_cafe_open_mobile.png",
  window_table_morning: "assets/backgrounds/bg_cafe_morning_mobile.png",
  cafe_hall_open: "assets/backgrounds/bg_cafe_open_mobile.png",
  cafe_hall_lunch: "assets/backgrounds/bg_cafe_lunch_mobile.png",
  cafe_hall_afternoon: "assets/backgrounds/bg_cafe_afternoon_mobile.png",
  cafe_window_afternoon: "assets/backgrounds/bg_cafe_window_mobile.png",
  cafe_hall_evening: "assets/backgrounds/bg_cafe_evening_mobile.png",
  cafe_entrance_night: "assets/backgrounds/bg_cafe_night_entrance_mobile.png"
};
const MOBILE_BACKGROUND_QUERY = window.matchMedia("(max-width: 520px)");
const CHARACTER_NAMES = {
  hyejin: "혜진",
  leni: "레니",
  tia: "띠아",
  vanya: "바냐"
};
const CHARACTER_IMAGES = {
  hyejin: {
    neutral: "assets/characters/ch_hyejin_neutral_vn.png",
    flustered: "assets/characters/ch_hyejin_flustered.png",
    serious: "assets/characters/ch_hyejin_serious.png",
    smile: "assets/characters/ch_hyejin_smile.png",
    hurt: "assets/characters/ch_hyejin_hurt.png"
  },
  leni: {
    neutral: "assets/characters/ch_leni_neutral_vn.png",
    playful: "assets/characters/ch_leni_playful.png",
    big_smile: "assets/characters/ch_leni_big_smile.png",
    serious: "assets/characters/ch_leni_serious.png",
    down: "assets/characters/ch_leni_down.png"
  },
  tia: {
    neutral: "assets/characters/ch_tia_neutral_vn.png",
    shy: "assets/characters/ch_tia_shy.png",
    thinking: "assets/characters/ch_tia_thinking.png",
    smile: "assets/characters/ch_tia_smile.png",
    anxious: "assets/characters/ch_tia_anxious.png"
  },
  vanya: {
    neutral: "assets/characters/ch_vanya_neutral_vn.png",
    sleepy: "assets/characters/ch_vanya_sleepy.png",
    observing: "assets/characters/ch_vanya_observing.png",
    soft_smile: "assets/characters/ch_vanya_soft_smile.png",
    distant: "assets/characters/ch_vanya_distant.png"
  }
};

const els = {
  stage: document.querySelector("#stage"),
  bgA: document.querySelector("#bg-layer-a"),
  bgB: document.querySelector("#bg-layer-b"),
  sceneTitle: document.querySelector("#scene-title"),
  textbox: document.querySelector("#textbox"),
  speaker: document.querySelector("#speaker"),
  dialogue: document.querySelector("#dialogue"),
  choices: document.querySelector("#choices"),
  next: document.querySelector("#next-button"),
  save: document.querySelector("#save-button"),
  load: document.querySelector("#load-button"),
  log: document.querySelector("#log-button"),
  logDialog: document.querySelector("#log-dialog"),
  logList: document.querySelector("#log-list"),
  logClose: document.querySelector("#log-close-button"),
  bgm: document.querySelector("#bgm-audio"),
  bgmButton: document.querySelector("#bgm-button"),
  standees: {
    hyejin: document.querySelector(".standee.hyejin"),
    leni: document.querySelector(".standee.leni"),
    tia: document.querySelector(".standee.tia"),
    vanya: document.querySelector(".standee.vanya")
  },
  affection: {
    hyejin: document.querySelector("#aff-hyejin"),
    leni: document.querySelector("#aff-leni"),
    tia: document.querySelector("#aff-tia"),
    vanya: document.querySelector("#aff-vanya")
  }
};

const game = {
  data: null,
  sceneMap: new Map(),
  scene: null,
  beatIndex: 0,
  backlog: [],
  lastLogKey: "",
  activeBgLayer: "a",
  currentBackgroundUrl: "",
  bgmEnabled: localStorage.getItem(BGM_KEY) !== "false",
  bgmStarted: false,
  bgmDuckTimer: null,
  sfxContext: null,
  state: null
};

init().catch((error) => {
  console.error(error);
  els.sceneTitle.textContent = "로드 실패";
  els.speaker.textContent = "시스템";
  els.dialogue.textContent = "스크립트 데이터를 불러오지 못했습니다. 로컬 서버가 실행 중인지 확인해주세요.";
});

async function init() {
  game.data = await loadScriptData();
  game.sceneMap = new Map(game.data.scenes.map((scene) => [scene.id, scene]));
  await preloadCharacterImages();
  resetState();
  bindEvents();
  goToScene(game.data.meta.startScene);
}

async function loadScriptData() {
  const response = await fetch(DATA_URL, { cache: "no-store" });
  if (!response.ok) {
    throw new Error(`Failed to load ${DATA_URL}`);
  }

  return await response.json();
}

async function preloadCharacterImages() {
  const imageUrls = Object.values(CHARACTER_IMAGES).flatMap((imageSet) => Object.values(imageSet));
  await Promise.all(imageUrls.map((imageUrl) => new Promise((resolve) => {
    const image = new Image();
    image.onload = resolve;
    image.onerror = resolve;
    image.src = imageUrl;
  })));
}


function resetState() {
  game.state = structuredClone(game.data.state);
  game.backlog = [];
  game.lastLogKey = "";
}

function bindEvents() {
  els.next.addEventListener("click", nextBeat);
  els.textbox.addEventListener("click", handleTextboxClick);
  els.save.addEventListener("click", saveGame);
  els.load.addEventListener("click", loadGame);
  els.log.addEventListener("click", openBacklog);
  els.logClose.addEventListener("click", () => els.logDialog.close());
  els.logDialog.addEventListener("click", (event) => {
    if (event.target === els.logDialog) els.logDialog.close();
  });
  els.bgmButton.addEventListener("click", toggleBgm);
  document.addEventListener("pointerdown", startBgmAfterGesture, { once: true });
  document.addEventListener("keydown", startBgmAfterGesture, { once: true });
  MOBILE_BACKGROUND_QUERY.addEventListener("change", () => {
    if (game.scene) {
      game.currentBackgroundUrl = "";
      render();
    }
  });
  updateBgmButton();
}

function handleTextboxClick(event) {
  if (event.target.closest("button, .choices, .controls, .speaker-plate")) return;
  if (els.next.disabled) return;

  nextBeat();
}

function toggleBgm() {
  game.bgmEnabled = !game.bgmEnabled;
  localStorage.setItem(BGM_KEY, String(game.bgmEnabled));

  if (game.bgmEnabled) {
    startBgmAfterGesture();
  } else {
    els.bgm.pause();
  }

  updateBgmButton();
}

function startBgmAfterGesture() {
  if (!game.bgmEnabled || !els.bgm) return;

  if (!game.bgmDuckTimer) {
    els.bgm.volume = BGM_VOLUME;
  }
  els.bgm.play()
    .then(() => {
      game.bgmStarted = true;
      updateBgmButton();
    })
    .catch(() => {
      game.bgmStarted = false;
      updateBgmButton();
    });
}

function updateBgmButton() {
  if (!els.bgmButton) return;

  els.bgmButton.textContent = game.bgmEnabled ? "BGM ON" : "BGM OFF";
  els.bgmButton.setAttribute("aria-pressed", String(game.bgmEnabled));
}

function goToScene(sceneId) {
  const scene = game.sceneMap.get(sceneId);
  if (!scene) {
    showMissingScene(sceneId);
    return;
  }

  game.scene = scene;
  game.beatIndex = 0;

  if (!scene.beats.length) {
    const nextScene = resolveNextScene(scene);
    if (nextScene) {
      goToScene(nextScene);
      return;
    }
  }

  render();
}

function nextBeat() {
  if (!game.scene) return;

  if (game.beatIndex < game.scene.beats.length - 1) {
    game.beatIndex += 1;
    render();
    return;
  }

  if (game.scene.choices?.length) {
    return;
  }

  const nextScene = resolveNextScene(game.scene);
  if (nextScene) {
    goToScene(nextScene);
    return;
  }

  els.speaker.textContent = "시스템";
  els.dialogue.textContent = "현재 샘플 데이터의 끝입니다.";
  els.next.disabled = true;
}

function render() {
  const beat = game.scene.beats[game.beatIndex];
  const backgroundId = getBeatBackground(game.scene, game.beatIndex);
  renderBackground(backgroundId);
  renderStageMode(game.scene, backgroundId);
  renderCharacterFocus(beat);
  els.sceneTitle.textContent = game.scene.title;
  els.choices.innerHTML = "";
  els.stage.classList.remove("has-choices");
  els.next.disabled = false;

  if (!beat) {
    els.speaker.textContent = "시스템";
    els.dialogue.textContent = "이 장면에는 대사가 없습니다.";
    return;
  }

  renderBeat(beat);
  renderChoicesIfNeeded();
  renderState();
}

function renderBackground(backgroundId) {
  const backgroundUrl = getBackgroundUrl(backgroundId);
  if (game.currentBackgroundUrl === backgroundUrl) return;

  const nextLayer = game.activeBgLayer === "a" ? els.bgB : els.bgA;
  const currentLayer = game.activeBgLayer === "a" ? els.bgA : els.bgB;
  const image = new Image();

  image.onload = () => {
    nextLayer.style.backgroundImage = `url("${backgroundUrl}")`;
    nextLayer.classList.add("is-active");
    currentLayer.classList.remove("is-active");
    game.activeBgLayer = game.activeBgLayer === "a" ? "b" : "a";
    game.currentBackgroundUrl = backgroundUrl;
  };
  image.src = backgroundUrl;
}

function getBackgroundUrl(backgroundId) {
  if (MOBILE_BACKGROUND_QUERY.matches && MOBILE_BACKGROUNDS[backgroundId]) {
    return MOBILE_BACKGROUNDS[backgroundId];
  }

  return BACKGROUNDS[backgroundId] || BACKGROUNDS.cafe_hall_open;
}

function getBeatBackground(scene, beatIndex) {
  const isChoiceBeat = beatIndex === scene.beats.length - 1 && scene.choices?.length;
  if (isChoiceBeat && MOBILE_BACKGROUND_QUERY.matches) return "scene_00_title";
  if (isChoiceBeat && scene.choiceBackground) return scene.choiceBackground;
  const beat = scene.beats[beatIndex];
  if (beat?.background) return beat.background;
  return beatIndex === 0 && scene.introBackground ? scene.introBackground : scene.background;
}

function renderStageMode(scene, backgroundId) {
  const isCompositeScene = typeof backgroundId === "string" && (
    backgroundId.startsWith("scene_") || backgroundId.startsWith("cg_")
  );
  els.stage.classList.toggle("has-composite-bg", isCompositeScene);
  els.stage.classList.toggle("speaker-focus", !isCompositeScene && scene.stageMode === "speaker");
}

function renderCharacterFocus(beat) {
  const activeSpeaker = beat?.type === "line" && CHARACTER_IDS.includes(beat.speaker) ? beat.speaker : "";
  if (activeSpeaker) {
    updateStandeeExpression(activeSpeaker, beat.expression);
  }

  for (const characterId of CHARACTER_IDS) {
    els.standees[characterId].classList.toggle("is-speaking", characterId === activeSpeaker);
  }
}

function updateStandeeExpression(characterId, expression = "neutral") {
  const img = els.standees[characterId]?.querySelector("img");
  const imageSet = CHARACTER_IMAGES[characterId];
  if (!img || !imageSet) return;

  const imageUrl = imageSet[expression] || imageSet.neutral;
  if (img.getAttribute("src") !== imageUrl) {
    img.src = imageUrl;
  }
}

function renderBeat(beat) {
  recordBacklog(beat);

  if (beat.type === "line") {
    const character = game.data.characters[beat.speaker];
    els.speaker.textContent = character?.name || CHARACTER_NAMES[beat.speaker] || beat.speaker;
    els.speaker.style.color = character?.color || "";
    els.dialogue.textContent = beat.text;
    return;
  }

  if (beat.type === "narration") {
    els.speaker.textContent = "";
    els.speaker.style.color = "";
    els.dialogue.textContent = beat.text;
    return;
  }

  if (beat.type === "system") {
    els.speaker.textContent = "시스템";
    els.speaker.style.color = "";
    els.dialogue.textContent = beat.text;
    return;
  }

  if (beat.type === "sfx") {
    playSfx(beat.name);
    window.setTimeout(() => {
      if (game.scene?.beats[game.beatIndex] === beat) {
        nextBeat();
      }
    }, 0);
    return;
  }

  els.speaker.textContent = "시스템";
  els.speaker.style.color = "";
  els.dialogue.textContent = `지원하지 않는 beat type: ${beat.type}`;
}

function playSfx(name) {
  if (name !== "open_bell") return;
  duckBgm();

  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!AudioContext) return;

  if (!game.sfxContext) {
    game.sfxContext = new AudioContext();
  }

  const context = game.sfxContext;
  if (context.state === "suspended") {
    context.resume();
  }

  playBellTone(context, 0);
  playBellTone(context, 0.12, 1.18);
}

function duckBgm(duration = 1300) {
  if (!els.bgm || els.bgm.paused) return;

  window.clearTimeout(game.bgmDuckTimer);
  els.bgm.volume = BGM_DUCK_VOLUME;
  game.bgmDuckTimer = window.setTimeout(() => {
    els.bgm.volume = BGM_VOLUME;
    game.bgmDuckTimer = null;
  }, duration);
}

function playBellTone(context, delay, pitch = 1) {
  const start = context.currentTime + delay;
  const gain = context.createGain();
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(0.18, start + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.1);
  gain.connect(context.destination);

  const partials = [
    { frequency: 880 * pitch, level: 1 },
    { frequency: 1320 * pitch, level: 0.42 },
    { frequency: 1760 * pitch, level: 0.22 }
  ];

  for (const partial of partials) {
    const oscillator = context.createOscillator();
    const partialGain = context.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(partial.frequency, start);
    partialGain.gain.setValueAtTime(partial.level, start);
    oscillator.connect(partialGain);
    partialGain.connect(gain);
    oscillator.start(start);
    oscillator.stop(start + 1.12);
  }
}

function renderChoicesIfNeeded() {
  const isLastBeat = game.beatIndex === game.scene.beats.length - 1;
  if (!isLastBeat || !game.scene.choices?.length) return;

  els.next.disabled = true;

  for (const choice of game.scene.choices) {
    if (choice.condition && !evaluateCondition(choice.condition)) continue;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "choice-button";
    button.textContent = choice.label;
    button.addEventListener("click", () => choose(choice));
    els.choices.append(button);
  }

  els.stage.classList.toggle("has-choices", els.choices.children.length > 0);
}

function choose(choice) {
  applyEffects(choice.effects || []);
  if (choice.next) {
    goToScene(choice.next);
  }
}

function applyEffects(effects) {
  for (const effect of effects) {
    if (effect.type === "affection") {
      game.state.affection[effect.target] += effect.delta;
    }

    if (effect.type === "flag") {
      game.state.flags[effect.key] = effect.value;
    }

    if (effect.type === "trust") {
      game.state.trust += effect.delta;
    }

    if (effect.type === "reset") {
      resetState();
    }
  }
}

function recordBacklog(beat) {
  if (!["line", "narration", "system"].includes(beat.type)) return;

  const key = `${game.scene.id}:${game.beatIndex}:${beat.type}:${beat.speaker || ""}:${beat.text}`;
  if (game.lastLogKey === key) return;

  const character = beat.type === "line" ? game.data.characters[beat.speaker] : null;
  game.backlog.push({
    sceneTitle: game.scene.title,
    speaker: beat.type === "line" ? character?.name || CHARACTER_NAMES[beat.speaker] || beat.speaker : beat.type === "system" ? "시스템" : "",
    text: beat.text
  });
  game.lastLogKey = key;
}

function saveGame() {
  if (!game.scene) return;

  const payload = {
    sceneId: game.scene.id,
    beatIndex: game.beatIndex,
    state: game.state,
    backlog: game.backlog,
    savedAt: new Date().toISOString()
  };

  localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
  showToast("저장했습니다.");
}

function loadGame() {
  const rawSave = localStorage.getItem(SAVE_KEY);
  if (!rawSave) {
    showToast("저장 데이터가 없습니다.");
    return;
  }

  try {
    const save = JSON.parse(rawSave);
    const scene = game.sceneMap.get(save.sceneId);
    if (!scene) throw new Error("Saved scene is missing");

    game.scene = scene;
    game.beatIndex = Math.min(save.beatIndex || 0, scene.beats.length - 1);
    game.state = structuredClone(save.state || game.data.state);
    game.backlog = structuredClone(save.backlog || []);
    game.lastLogKey = "";
    render();
    showToast("불러왔습니다.");
  } catch (error) {
    console.error(error);
    showToast("저장 데이터를 불러오지 못했습니다.");
  }
}

function openBacklog() {
  els.logList.innerHTML = "";

  if (!game.backlog.length) {
    const empty = document.createElement("p");
    empty.className = "log-empty";
    empty.textContent = "아직 백로그가 없습니다.";
    els.logList.append(empty);
  }

  for (const entry of game.backlog) {
    const item = document.createElement("article");
    item.className = "log-entry";

    const meta = document.createElement("div");
    meta.className = "log-meta";
    meta.textContent = entry.speaker ? `${entry.sceneTitle} · ${entry.speaker}` : entry.sceneTitle;

    const text = document.createElement("p");
    text.textContent = entry.text;

    item.append(meta, text);
    els.logList.append(item);
  }

  els.logDialog.showModal();
  els.logList.scrollTop = els.logList.scrollHeight;
}

function resolveNextScene(scene) {
  if (scene.branches?.length) {
    const branch = scene.branches.find((item) => evaluateCondition(item.condition));
    return branch?.next || null;
  }

  return scene.next || null;
}

function evaluateCondition(condition) {
  if (!condition) return true;
  if (Object.keys(condition).length === 0) return true;

  if (condition.closingRoute) {
    return resolveClosingRoute() === condition.closingRoute;
  }

  if (condition.flagEquals) {
    const [key, value] = Object.entries(condition.flagEquals)[0];
    return game.state.flags[key] === value;
  }

  if (condition.flagTruthy) {
    return Boolean(game.state.flags[condition.flagTruthy]);
  }

  if (condition.affectionAtLeast) {
    const { target, value } = condition.affectionAtLeast;
    return game.state.affection[target] >= value;
  }

  if (condition.all) {
    return condition.all.every(evaluateCondition);
  }

  if (condition.any) {
    return condition.any.some(evaluateCondition);
  }

  return false;
}

function resolveClosingRoute() {
  const maxAffection = Math.max(...CHARACTER_IDS.map((character) => game.state.affection[character]));
  if (maxAffection <= 0) return "normal";

  const candidates = CHARACTER_IDS.filter((character) => game.state.affection[character] === maxAffection);
  const priorityFlags = ["complaintPartner", "lunchPartner", "morningPartner"];

  for (const flagKey of priorityFlags) {
    const preferred = game.state.flags[flagKey];
    if (candidates.includes(preferred)) return preferred;
  }

  return candidates[0] || "normal";
}

function renderState() {
  for (const character of CHARACTER_IDS) {
    const value = Math.max(0, Math.min(5, game.state.affection[character]));
    els.affection[character].textContent = CHARACTER_NAMES[character];
    els.affection[character].style.setProperty("--heart-fill", `${(value / 5) * 100}%`);
    els.affection[character].setAttribute("aria-label", `${CHARACTER_NAMES[character]} 호감도 ${value} / 5`);
  }
}

function showToast(message) {
  els.speaker.textContent = "시스템";
  els.speaker.style.color = "";
  els.dialogue.textContent = message;
}

function showMissingScene(sceneId) {
  els.sceneTitle.textContent = "샘플 데이터";
  els.speaker.textContent = "시스템";
  els.dialogue.textContent = `아직 "${sceneId}" 장면은 샘플 JSON에 없습니다.`;
  els.choices.innerHTML = "";
  els.next.disabled = true;
  renderState();
}
