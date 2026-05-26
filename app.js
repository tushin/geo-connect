const FEATURES = [
  {
    id: "oman_gulf",
    name: "오만만",
    type: "sea",
    coords: [57.2, 24.8],
    description: "아라비아해와 호르무즈 해협 사이의 만",
    neighbors: ["arabian_sea", "iran"],
    hints: ["아라비아반도 동쪽 해역입니다.", "호르무즈 해협과 가깝습니다.", "오만과 이란 사이 바다입니다."],
  },
  {
    id: "arabian_sea",
    name: "아라비아해",
    type: "sea",
    coords: [64.0, 15.0],
    description: "인도양 북서부의 대형 해역",
    neighbors: ["oman_gulf", "iran", "india", "mekong_river"],
    hints: ["인도양 북서쪽입니다.", "인도 서쪽, 아라비아반도 남동쪽입니다.", "오만만 남쪽으로 이어지는 해역입니다."],
  },
  {
    id: "baltic_mountains",
    name: "발트산맥",
    type: "mountain_range",
    coords: [23.5, 58.5],
    description: "발트해 인근 고위도 지역 학습용 산악 포인트",
    neighbors: ["rhine_river"],
    hints: ["북유럽 쪽 고위도입니다.", "발트해 주변으로 기억하면 쉽습니다.", "북유럽-동유럽 경계권과 가깝습니다."],
  },
  {
    id: "andes_mountains",
    name: "안데스산맥",
    type: "mountain_range",
    coords: [-72.0, -18.0],
    description: "남아메리카 서부를 따라 길게 이어지는 산맥",
    neighbors: ["sahara_desert"],
    hints: ["남아메리카 대륙의 서쪽입니다.", "칠레-페루-볼리비아 축으로 떠올리면 쉽습니다.", "세계에서 가장 긴 산맥 중 하나입니다."],
  },
  {
    id: "everest",
    name: "에베레스트산",
    type: "mountain",
    coords: [86.925, 27.9881],
    description: "히말라야의 최고봉",
    neighbors: ["china", "himalaya"],
    hints: ["히말라야 권역입니다.", "네팔-중국 접경 부근입니다.", "세계 최고봉입니다."],
  },
  {
    id: "himalaya",
    name: "히말라야산맥",
    type: "mountain_range",
    coords: [84.0, 29.0],
    description: "남아시아 북단을 가로지르는 거대 산맥",
    neighbors: ["everest", "china", "ganges_river"],
    hints: ["인도 북쪽 거대 산맥입니다.", "네팔-부탄-티베트와 연결됩니다.", "에베레스트가 포함된 산맥입니다."],
  },
  {
    id: "mekong_river",
    name: "메콩강",
    type: "river",
    coords: [104.8, 15.0],
    description: "중국 남부에서 동남아로 흐르는 국제하천",
    neighbors: ["china", "himalaya"],
    hints: ["동남아시아를 지나는 강입니다.", "라오스/캄보디아/베트남과 연관됩니다.", "상류는 중국 남부에서 시작합니다."],
  },
  {
    id: "rhine_river",
    name: "라인강",
    type: "river",
    coords: [7.6, 50.0],
    description: "서유럽의 핵심 국제하천",
    neighbors: ["baltic_mountains"],
    hints: ["유럽 서부입니다.", "독일을 관통하는 대표 하천입니다.", "북해로 흘러갑니다."],
  },
  {
    id: "sahara_desert",
    name: "사하라사막",
    type: "desert",
    coords: [13.0, 23.0],
    description: "북아프리카의 거대 사막",
    neighbors: ["nile_river", "arabian_sea"],
    hints: ["아프리카 북부입니다.", "이집트, 알제리, 리비아 인근 대규모 건조 지대입니다.", "세계 최대 규모의 온난 사막입니다."],
  },
  {
    id: "nile_river",
    name: "나일강",
    type: "river",
    coords: [31.2, 26.0],
    description: "북동아프리카 대표 하천",
    neighbors: ["sahara_desert"],
    hints: ["북동아프리카입니다.", "이집트와 강하게 연관됩니다.", "지중해로 흘러드는 긴 강입니다."],
  },
  {
    id: "baikal_lake",
    name: "바이칼호",
    type: "lake",
    coords: [108.1, 53.6],
    description: "시베리아의 거대 담수호",
    neighbors: ["china"],
    hints: ["러시아 시베리아 권역입니다.", "몽골 북쪽과 가깝습니다.", "세계에서 가장 깊은 호수로 알려져 있습니다."],
  },
  {
    id: "iran",
    name: "이란",
    type: "country",
    countryName: "Iran",
    aliases: ["iran, islamic republic of", "islamic republic of iran"],
    coords: [53.7, 32.2],
    description: "서아시아 국가",
    neighbors: ["oman_gulf", "arabian_sea"],
    hints: ["중동 서아시아입니다.", "카스피해 남쪽, 페르시아만 북쪽입니다.", "이라크 동쪽에 위치합니다."],
  },
  {
    id: "china",
    name: "중국",
    type: "country",
    countryName: "China",
    aliases: ["people's republic of china", "china (mainland)"],
    coords: [104.0, 35.0],
    description: "동아시아 대국",
    neighbors: ["everest", "mekong_river", "himalaya", "japan", "baikal_lake"],
    hints: ["동아시아 본토 대륙입니다.", "몽골 남쪽, 한반도 서쪽에 인접합니다.", "세계에서 가장 인구가 많은 국가 중 하나입니다."],
  },
  {
    id: "japan",
    name: "일본",
    type: "country",
    countryName: "Japan",
    coords: [138.2, 36.2],
    description: "동아시아 도서 국가",
    neighbors: ["china"],
    hints: ["동아시아 태평양 연안 도서국입니다.", "한반도 동쪽 바다 건너에 있습니다.", "홋카이도, 혼슈, 시코쿠, 규슈로 기억하면 쉽습니다."],
  },
];

const TYPE_LABEL = {
  country: "국가",
  sea: "해양/만",
  mountain_range: "산맥",
  mountain: "산",
  river: "강",
  desert: "사막",
  lake: "호수",
};

const COUNTRY_GEOJSON_URLS = [
  "https://raw.githubusercontent.com/datasets/geo-countries/master/data/countries.geojson",
  "https://datahub.io/core/geo-countries/r/countries.geojson",
];

const PHYSICAL_FEATURES = FEATURES.filter((f) => f.type !== "country");
const MAP_COLOR_PALETTE = ["#d7eefb", "#ffe3c4", "#dff4d7", "#f3dcff"];
const KO_REGION_NAMES =
  typeof Intl !== "undefined" && typeof Intl.DisplayNames === "function"
    ? new Intl.DisplayNames(["ko"], { type: "region" })
    : null;

const state = {
  map: null,
  countriesLayer: null,
  physicalLayer: null,
  solvedLayer: null,
  answerLayer: null,
  startMarker: null,
  quizCountries: [],
  countryById: new Map(),
  neighborById: new Map(),
  countryColorById: new Map(),
  solvedCountryIds: new Set(),
  remainingCountryIds: new Set(),
  startCountryId: null,
  lastCountryId: null,
  askedCount: 0,
  totalQuestions: 0,
  currentQuestion: null,
  attempts: 0,
  resolved: false,
  score: { correct: 0, total: 0, startId: null },
};

const el = {
  startQuizButton: document.getElementById("startQuizButton"),
  startInfo: document.getElementById("startInfo"),
  progressText: document.getElementById("progressText"),
  questionText: document.getElementById("questionText"),
  attemptText: document.getElementById("attemptText"),
  revealButton: document.getElementById("revealButton"),
  nextButton: document.getElementById("nextButton"),
  feedbackText: document.getElementById("feedbackText"),
  resultLog: document.getElementById("resultLog"),
};

init();

async function init() {
  initMap();
  await loadCountriesAndBindToCountryFeatures();
  renderPhysicalFeaturesLayer();
  updateStartInfo();
  bindEvents();
}

function initMap() {
  state.map = L.map("map", {
    center: [20, 15],
    zoom: 2,
    minZoom: 2,
    worldCopyJump: true,
    tapTolerance: 24,
  });

  L.tileLayer("https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}.png", {
    maxZoom: 6,
    minZoom: 2,
    subdomains: "abcd",
    attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
  }).addTo(state.map);
}

async function loadCountriesAndBindToCountryFeatures() {
  let geojson = null;
  for (const url of COUNTRY_GEOJSON_URLS) {
    try {
      const resp = await fetch(url);
      if (resp.ok) {
        geojson = await resp.json();
        break;
      }
    } catch (err) {
      // 다음 URL 시도
    }
  }

  if (!geojson?.features?.length) {
    el.feedbackText.textContent = "국가 경계 데이터를 불러오지 못해 일부 기능이 제한됩니다.";
    el.feedbackText.style.color = "#9a5b00";
    return;
  }

  const quizCountries = buildQuizCountries(geojson.features);
  state.quizCountries = quizCountries;
  state.countryById = new Map(quizCountries.map((c) => [c.id, c]));
  state.neighborById = buildCountryNeighborMap(quizCountries);
  state.countryColorById = colorCountriesByAdjacency(quizCountries, state.neighborById);

  state.countriesLayer = L.geoJSON(geojson, {
    style: (feature) => styleCountry(feature),
    interactive: true,
    onEachFeature: (feature, layer) => {
      const countryId = String(feature?.properties?.__quizCountryId || "").trim();
      if (!countryId) return;
      layer.on("click", (e) => {
        L.DomEvent.stopPropagation(e);
        evaluateCountrySelection(countryId);
      });
    },
  }).addTo(state.map);

  ensureSolvedHatchPattern();
  refreshSolvedLayer();
}

function renderPhysicalFeaturesLayer() {
  if (state.physicalLayer) {
    state.physicalLayer.remove();
    state.physicalLayer = null;
  }

  const group = L.layerGroup();
  for (const item of PHYSICAL_FEATURES) {
    if (!item.coords) continue;
    const [lon, lat] = item.coords;
    const marker = L.circleMarker([lat, lon], {
      radius: 5,
      color: "#27384f",
      weight: 1.5,
      fillColor: colorByType(item.type),
      fillOpacity: 0.9,
    });
    marker.bindTooltip(`${item.name} (${TYPE_LABEL[item.type] || item.type})`, {
      permanent: true,
      direction: "top",
      className: "feature-label",
      offset: [0, -4],
    });
    marker.bindPopup(`<strong>${item.name}</strong><br/>${item.description || ""}`);
    marker.addTo(group);
  }
  state.physicalLayer = group.addTo(state.map);
}

function styleCountry(feature) {
  const props = feature?.properties || {};
  const countryId = String(props.__quizCountryId || "").trim();
  const colorIndex = state.countryColorById.get(countryId);
  let color = MAP_COLOR_PALETTE[(typeof colorIndex === "number" ? colorIndex : 0) % MAP_COLOR_PALETTE.length];

  if (!countryId) {
    const seed = String(props.ISO_A3 || props.iso_a3 || props.ADMIN || props.name || Math.random());
    color = MAP_COLOR_PALETTE[Math.abs(hashString(seed)) % MAP_COLOR_PALETTE.length];
  }

  return {
    fillColor: color,
    fillOpacity: 0.78,
    color: "#3a4f68",
    weight: 1.35,
    opacity: 0.9,
  };
}

function ensureSolvedHatchPattern() {
  const overlayPane = state.map?.getPanes?.().overlayPane;
  if (!overlayPane) return;
  const svg = overlayPane.querySelector("svg");
  if (!svg) return;
  if (svg.querySelector("#gc-solved-hatch")) return;

  const ns = "http://www.w3.org/2000/svg";
  let defs = svg.querySelector("defs");
  if (!defs) {
    defs = document.createElementNS(ns, "defs");
    svg.insertBefore(defs, svg.firstChild);
  }

  const pattern = document.createElementNS(ns, "pattern");
  pattern.setAttribute("id", "gc-solved-hatch");
  pattern.setAttribute("patternUnits", "userSpaceOnUse");
  pattern.setAttribute("width", "8");
  pattern.setAttribute("height", "8");
  pattern.setAttribute("patternTransform", "rotate(35)");

  const bg = document.createElementNS(ns, "rect");
  bg.setAttribute("width", "8");
  bg.setAttribute("height", "8");
  bg.setAttribute("fill", "rgba(255,255,255,0.06)");

  const line = document.createElementNS(ns, "line");
  line.setAttribute("x1", "0");
  line.setAttribute("y1", "0");
  line.setAttribute("x2", "0");
  line.setAttribute("y2", "8");
  line.setAttribute("stroke", "#26374f");
  line.setAttribute("stroke-width", "2");
  line.setAttribute("stroke-opacity", "0.8");

  pattern.appendChild(bg);
  pattern.appendChild(line);
  defs.appendChild(pattern);
}

function refreshSolvedLayer() {
  if (!state.map) return;
  ensureSolvedHatchPattern();

  if (state.solvedLayer) {
    state.solvedLayer.remove();
    state.solvedLayer = null;
  }

  if (state.solvedCountryIds.size === 0) return;

  const features = [];
  for (const countryId of state.solvedCountryIds) {
    const country = state.countryById.get(countryId);
    if (!country?.geometry) continue;
    features.push({
      type: "Feature",
      properties: { id: countryId, name: country.name },
      geometry: country.geometry,
    });
  }
  if (!features.length) return;

  state.solvedLayer = L.geoJSON(
    { type: "FeatureCollection", features },
    {
      style: {
        color: "#26374f",
        weight: 1.4,
        opacity: 0.9,
        fillColor: "url(#gc-solved-hatch)",
        fillOpacity: 1,
      },
      interactive: false,
    }
  ).addTo(state.map);
}

function markCountrySolved(countryId) {
  if (!countryId) return;
  if (state.solvedCountryIds.has(countryId)) return;
  state.solvedCountryIds.add(countryId);
  refreshSolvedLayer();
}

function bindEvents() {
  el.startQuizButton.addEventListener("click", () => {
    startQuizRandom();
  });

  el.revealButton.addEventListener("click", () => {
    if (!state.currentQuestion || state.resolved) return;
    revealAnswerAndPrepareNext("failed");
  });

  el.nextButton.addEventListener("click", () => {
    nextQuestion();
  });

  state.map.on("click", (e) => {
    if (!state.currentQuestion || state.resolved) return;
    evaluateAnswer(e.latlng);
  });
}

function updateStartInfo() {
  el.startInfo.textContent = `시작 국가는 랜덤으로 선택됩니다. 출제 대상: ${state.quizCountries.length}개 국가`;
}

function startQuizRandom() {
  if (!state.quizCountries.length) {
    el.feedbackText.textContent = "국가 데이터를 아직 불러오지 못했습니다.";
    el.feedbackText.style.color = "#9a5b00";
    return;
  }
  const startFeature = pickRandomFromArray(state.quizCountries);
  startQuiz(startFeature);
}

function startQuiz(startFeature) {
  if (!startFeature.coords) {
    el.feedbackText.textContent = "시작 지점 좌표를 찾을 수 없습니다.";
    el.feedbackText.style.color = "#9a5b00";
    return;
  }

  state.remainingCountryIds = new Set(state.quizCountries.map((c) => c.id));
  state.remainingCountryIds.delete(startFeature.id);
  state.startCountryId = startFeature.id;
  state.lastCountryId = startFeature.id;
  state.askedCount = 0;
  state.totalQuestions = state.remainingCountryIds.size;
  state.score = { correct: 0, total: 0, startId: startFeature.id };

  if (state.startMarker) state.startMarker.remove();
  state.startMarker = L.circleMarker([startFeature.coords[1], startFeature.coords[0]], {
    radius: 7,
    color: "#005a9c",
    fillColor: "#00a3a3",
    fillOpacity: 0.95,
    weight: 2,
  })
    .addTo(state.map)
    .bindPopup(`시작 지점: ${startFeature.name}`)
    .openPopup();

  state.map.setView([startFeature.coords[1], startFeature.coords[0]], 4, { animate: true });
  el.startInfo.textContent = `랜덤 시작 국가: ${startFeature.name}`;
  el.resultLog.innerHTML = "";
  nextQuestion();
}

function pickNextCountry() {
  const anchorId = state.lastCountryId;
  const neighborSet = state.neighborById.get(anchorId) || new Set();
  const neighborPool = [];
  for (const neighborId of neighborSet) {
    if (!state.remainingCountryIds.has(neighborId)) continue;
    const item = state.countryById.get(neighborId);
    if (item) neighborPool.push(item);
  }

  if (neighborPool.length > 0) {
    return pickRandomFromArray(neighborPool);
  }

  const remainingPool = [];
  for (const countryId of state.remainingCountryIds) {
    const item = state.countryById.get(countryId);
    if (item) remainingPool.push(item);
  }
  if (!remainingPool.length) return null;
  return pickRandomFromArray(remainingPool);
}

function nextQuestion() {
  clearAnswerLayer();
  if (state.remainingCountryIds.size === 0) {
    const total = state.score.total;
    const correct = state.score.correct;
    const rate = total > 0 ? Math.round((correct / total) * 100) : 0;
    el.progressText.textContent = "학습 완료";
    el.questionText.textContent = `완료: ${correct}/${total} 정답 (${rate}%)`;
    el.attemptText.textContent = "학습 시작 버튼을 다시 눌러 다른 랜덤 국가로 반복 학습해보세요.";
    el.feedbackText.textContent = "";
    el.revealButton.disabled = true;
    el.nextButton.classList.add("hidden");
    return;
  }

  const nextCountry = pickNextCountry();
  if (!nextCountry) {
    el.feedbackText.textContent = "다음 문제를 만들 수 없습니다.";
    el.feedbackText.style.color = "#9a5b00";
    return;
  }

  state.currentQuestion = nextCountry;
  state.remainingCountryIds.delete(nextCountry.id);
  state.askedCount += 1;
  state.lastCountryId = nextCountry.id;
  state.attempts = 0;
  state.resolved = false;

  el.progressText.textContent = `문제 ${state.askedCount} / ${state.totalQuestions} · 정답 ${state.score.correct}/${state.score.total}`;
  renderQuestionHeadline(state.currentQuestion.name);
  el.attemptText.textContent = "클릭으로 정답을 입력합니다.";
  el.feedbackText.textContent = "";
  el.revealButton.disabled = false;
  el.nextButton.classList.add("hidden");
}

function renderQuestionHeadline(countryName) {
  el.questionText.innerHTML = `<span class="question-lead">지도의 위치를 클릭하세요</span><span class="question-country">${escapeHtml(countryName)}</span>`;
  const countryEl = el.questionText.querySelector(".question-country");
  if (countryEl) {
    countryEl.classList.remove("question-country-pop");
    void countryEl.offsetWidth;
    countryEl.classList.add("question-country-pop");
  }
}

function evaluateAnswer(latlng) {
  const ok = isCorrectClick(state.currentQuestion, latlng);
  state.attempts += 1;
  el.attemptText.textContent = `시도 횟수: ${state.attempts}`;

  if (ok) {
    applyCorrectAnswer();
    return;
  }

  el.feedbackText.textContent = "아쉽습니다. 다시 클릭해보거나 정답 보기를 눌러주세요.";
  el.feedbackText.style.color = "#9a5b00";
}

function evaluateCountrySelection(selectedCountryId) {
  if (!state.currentQuestion || state.resolved) return;
  state.attempts += 1;
  el.attemptText.textContent = `시도 횟수: ${state.attempts}`;

  if (selectedCountryId === state.currentQuestion.id) {
    applyCorrectAnswer();
    return;
  }

  el.feedbackText.textContent = "선택한 국가가 정답이 아닙니다. 다시 선택해보세요.";
  el.feedbackText.style.color = "#9a5b00";
}

function applyCorrectAnswer() {
  state.resolved = true;
  state.score.correct += 1;
  state.score.total += 1;
  markCountrySolved(state.currentQuestion.id);
  el.feedbackText.textContent = "정답입니다. 주변 지형과 함께 기억해보세요.";
  el.feedbackText.style.color = "#116149";
  addLog("success");
  showAnswerOnMap(state.currentQuestion);
  el.nextButton.classList.remove("hidden");
  el.revealButton.disabled = true;
}

function revealAnswerAndPrepareNext(resultType) {
  state.resolved = true;
  state.score.total += 1;
  markCountrySolved(state.currentQuestion.id);
  showAnswerOnMap(state.currentQuestion);
  el.feedbackText.textContent = `정답: ${state.currentQuestion.name}. 다음 문제로 진행하세요.`;
  el.feedbackText.style.color = "#9a5b00";
  addLog(resultType);
  el.nextButton.classList.remove("hidden");
  el.revealButton.disabled = true;
}

function showAnswerOnMap(feature) {
  clearAnswerLayer();
  if (feature.type === "country" && feature.geometry) {
    state.answerLayer = L.geoJSON(
      { type: "Feature", properties: { name: feature.name }, geometry: feature.geometry },
      {
        style: {
          color: "#005a9c",
          weight: 3,
          fillOpacity: 0.15,
          fillColor: "#2f8ed9",
        },
      }
    ).addTo(state.map);
    state.map.fitBounds(state.answerLayer.getBounds().pad(0.7), { animate: true });
  } else if (feature.coords) {
    const [lon, lat] = feature.coords;
    state.answerLayer = L.circleMarker([lat, lon], {
      radius: 8,
      color: "#005a9c",
      fillColor: "#00a3a3",
      fillOpacity: 0.95,
      weight: 2,
    }).addTo(state.map);
    state.map.setView([lat, lon], Math.max(state.map.getZoom(), 4), { animate: true });
  }
}

function clearAnswerLayer() {
  if (state.answerLayer) {
    state.answerLayer.remove();
    state.answerLayer = null;
  }
}

function addLog(resultType) {
  const li = document.createElement("li");
  const mark = resultType === "success" ? "정답" : "오답";
  li.textContent = `${mark} · ${state.currentQuestion.name} · 시도 ${state.attempts}회`;
  el.resultLog.prepend(li);
}

function isCorrectClick(feature, latlng) {
  const point = [latlng.lng, latlng.lat];

  if (feature.type === "country" && feature.geometry) {
    if (pointInGeometry(point, feature.geometry)) return true;
  }

  if (!feature.coords) return false;
  const threshold = toleranceKm(feature.type);
  const dist = distanceKm(feature.coords, [latlng.lng, latlng.lat]);
  return dist <= threshold;
}

function toleranceKm(type) {
  switch (type) {
    case "country":
      return 500;
    case "sea":
      return 450;
    case "mountain_range":
      return 360;
    case "mountain":
      return 220;
    case "river":
      return 300;
    case "desert":
      return 360;
    case "lake":
      return 260;
    default:
      return 300;
  }
}

function colorByType(type) {
  switch (type) {
    case "sea":
      return "#2a9d8f";
    case "mountain_range":
    case "mountain":
      return "#bc6c25";
    case "river":
      return "#3a86ff";
    case "desert":
      return "#f4a261";
    case "lake":
      return "#4cc9f0";
    default:
      return "#8d99ae";
  }
}

function buildQuizCountries(geoFeatures) {
  const list = [];
  const usedIds = new Set();

  for (let i = 0; i < geoFeatures.length; i += 1) {
    const feature = geoFeatures[i];
    const geometry = feature?.geometry;
    if (!geometry || (geometry.type !== "Polygon" && geometry.type !== "MultiPolygon")) continue;

    const props = feature.properties || {};
    const sourceName = String(props.ADMIN || props.admin || props.name || props.NAME || `Country ${i + 1}`);
    const iso3 = String(props.ISO_A3 || props.iso_a3 || "").trim();
    const iso2 = String(props["ISO3166-1-Alpha-2"] || props.ISO_A2 || props.iso_a2 || "").trim();
    const name = toKoreanCountryName(iso2, sourceName);
    const baseId = (iso3 && iso3 !== "-99" ? iso3 : normalizeName(name).replace(/\s+/g, "_")) || `country_${i + 1}`;
    const id = uniqueId(baseId, usedIds);
    usedIds.add(id);

    const coords = geometryCentroid(geometry);
    if (!coords) continue;

    list.push({
      id,
      name,
      type: "country",
      geometry,
      coords,
      description: `${name} 국가`,
      hints: buildCountryHints(props, name),
    });

    // style callback에서 국가별 색상을 참조할 수 있도록 원본 feature에 ID를 주입
    feature.properties = feature.properties || {};
    feature.properties.__quizCountryId = id;
  }

  return list;
}

function buildCountryHints(props, name) {
  const continent = String(props.CONTINENT || props.continent || "").trim();
  const region = String(props.REGION_UN || props.region_un || props.SUBREGION || props.subregion || "").trim();
  const iso3 = String(props.ISO_A3 || props.iso_a3 || "").trim();

  const hints = [];
  if (continent) hints.push(`${continent} 대륙에 속한 국가입니다.`);
  if (region) hints.push(`UN 지역 구분상 ${region} 권역으로 분류됩니다.`);
  if (iso3 && iso3 !== "-99") hints.push(`ISO A3 코드는 ${iso3} 입니다.`);

  if (hints.length < 3) hints.push(`${name}의 국경선을 따라 주변국과 위치를 함께 기억해보세요.`);
  if (hints.length < 3) hints.push("지도 확대 후 국경 형태를 보면 더 쉽게 찾을 수 있습니다.");
  return hints.slice(0, 3);
}

function toKoreanCountryName(iso2, fallbackName) {
  const code = (iso2 || "").toUpperCase();
  if (KO_REGION_NAMES && /^[A-Z]{2}$/.test(code)) {
    const ko = KO_REGION_NAMES.of(code);
    if (ko && ko !== code) return ko;
  }

  const fallbackMap = {
    "United States of America": "미국",
    "United Kingdom": "영국",
    "Russian Federation": "러시아",
    "Korea, Republic of": "대한민국",
    "Korea, Democratic People's Republic of": "북한",
    Czechia: "체코",
    "Viet Nam": "베트남",
    "Lao PDR": "라오스",
    "Syrian Arab Republic": "시리아",
    "Brunei Darussalam": "브루나이",
    "Cabo Verde": "카보베르데",
    "Bolivia (Plurinational State of)": "볼리비아",
    "Moldova, Republic of": "몰도바",
    "Venezuela (Bolivarian Republic of)": "베네수엘라",
    "Iran (Islamic Republic of)": "이란",
    "Tanzania, United Republic of": "탄자니아",
  };

  return fallbackMap[fallbackName] || fallbackName;
}

function uniqueId(baseId, usedIds) {
  if (!usedIds.has(baseId)) return baseId;
  let seq = 2;
  while (usedIds.has(`${baseId}_${seq}`)) {
    seq += 1;
  }
  return `${baseId}_${seq}`;
}

function buildCountryNeighborMap(countries) {
  const segments = new Map();
  const neighbors = new Map();

  for (const country of countries) {
    neighbors.set(country.id, new Set());
    collectCountrySegments(country, segments);
  }

  for (const owners of segments.values()) {
    if (owners.size < 2) continue;
    const ids = Array.from(owners);
    for (let i = 0; i < ids.length; i += 1) {
      for (let j = i + 1; j < ids.length; j += 1) {
        neighbors.get(ids[i]).add(ids[j]);
        neighbors.get(ids[j]).add(ids[i]);
      }
    }
  }

  return neighbors;
}

function colorCountriesByAdjacency(countries, neighborById) {
  const colorById = new Map();
  const order = [...countries].sort((a, b) => {
    const da = (neighborById.get(a.id) || new Set()).size;
    const db = (neighborById.get(b.id) || new Set()).size;
    return db - da;
  });

  for (const country of order) {
    const neighborIds = neighborById.get(country.id) || new Set();
    const used = new Set();
    for (const nId of neighborIds) {
      if (!colorById.has(nId)) continue;
      used.add(colorById.get(nId));
    }

    let picked = null;
    for (let i = 0; i < MAP_COLOR_PALETTE.length; i += 1) {
      if (!used.has(i)) {
        picked = i;
        break;
      }
    }

    // 데이터 오차(경계 분쟁/정밀도)로 4색으로 안 될 때만 최소 확장
    if (picked === null) {
      let extra = MAP_COLOR_PALETTE.length;
      while (used.has(extra)) {
        extra += 1;
      }
      picked = extra;
    }

    colorById.set(country.id, picked);
  }
  return colorById;
}

function collectCountrySegments(country, segmentMap) {
  const rings = geometryOuterRings(country.geometry);
  for (const ring of rings) {
    for (let i = 0; i < ring.length - 1; i += 1) {
      const a = ring[i];
      const b = ring[i + 1];
      if (!Array.isArray(a) || !Array.isArray(b)) continue;
      const key = segmentKey(a, b);
      if (!segmentMap.has(key)) segmentMap.set(key, new Set());
      segmentMap.get(key).add(country.id);
    }
  }
}

function geometryOuterRings(geometry) {
  if (geometry.type === "Polygon") {
    return geometry.coordinates.length ? [geometry.coordinates[0]] : [];
  }
  if (geometry.type === "MultiPolygon") {
    const out = [];
    for (const polygon of geometry.coordinates) {
      if (polygon.length) out.push(polygon[0]);
    }
    return out;
  }
  return [];
}

function segmentKey(a, b) {
  const p1 = `${roundCoord(a[0])},${roundCoord(a[1])}`;
  const p2 = `${roundCoord(b[0])},${roundCoord(b[1])}`;
  return p1 < p2 ? `${p1}|${p2}` : `${p2}|${p1}`;
}

function roundCoord(v) {
  return Number(v).toFixed(4);
}

function pickRandomFromArray(items) {
  if (!items.length) return null;
  return items[Math.floor(Math.random() * items.length)];
}

function normalizeName(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

function geometryCentroid(geometry) {
  const bounds = geometryBounds(geometry);
  if (!bounds) return null;
  const [minLon, minLat, maxLon, maxLat] = bounds;
  return [(minLon + maxLon) / 2, (minLat + maxLat) / 2];
}

function geometryBounds(geometry) {
  const coords = [];
  if (geometry.type === "Polygon") {
    for (const ring of geometry.coordinates) coords.push(...ring);
  } else if (geometry.type === "MultiPolygon") {
    for (const polygon of geometry.coordinates) {
      for (const ring of polygon) coords.push(...ring);
    }
  } else {
    return null;
  }
  if (!coords.length) return null;
  let minLon = Infinity;
  let minLat = Infinity;
  let maxLon = -Infinity;
  let maxLat = -Infinity;
  for (const [lon, lat] of coords) {
    if (lon < minLon) minLon = lon;
    if (lon > maxLon) maxLon = lon;
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
  }
  return [minLon, minLat, maxLon, maxLat];
}

function pointInGeometry(point, geometry) {
  if (geometry.type === "Polygon") {
    return pointInPolygon(point, geometry.coordinates);
  }
  if (geometry.type === "MultiPolygon") {
    return geometry.coordinates.some((poly) => pointInPolygon(point, poly));
  }
  return false;
}

function pointInPolygon(point, polygonCoords) {
  if (!polygonCoords.length) return false;
  if (!pointInRing(point, polygonCoords[0])) return false;
  for (let i = 1; i < polygonCoords.length; i += 1) {
    if (pointInRing(point, polygonCoords[i])) return false;
  }
  return true;
}

function pointInRing(point, ring) {
  let inside = false;
  const [x, y] = point;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersect = yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + Number.EPSILON) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function distanceKm(a, b) {
  const [lon1, lat1] = a;
  const [lon2, lat2] = b;
  const R = 6371;
  const dLat = deg2rad(lat2 - lat1);
  const dLon = deg2rad(lon2 - lon1);
  const la1 = deg2rad(lat1);
  const la2 = deg2rad(lat2);
  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(la1) * Math.cos(la2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return 2 * R * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function deg2rad(deg) {
  return (deg * Math.PI) / 180;
}

function hashString(value) {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
