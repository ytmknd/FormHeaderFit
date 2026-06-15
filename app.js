const translations = {
  en: {
    appTitle: "Google Form Header Fit",
    loadingImage: "Loading image...",
    chooseImage: "Choose image",
    savePng: "Save PNG",
    saveJpeg: "Save JPEG",
    previewAreaLabel: "Header image preview",
    canvasLabel: "Adjusted header preview",
    dragHint: "Drag on the preview to adjust the visible position.",
    controlsLabel: "Adjustment panel",
    outputSize: "Output size",
    width: "Width",
    height: "Height",
    googlePreset: "Google Forms preset 1600 x 400",
    fitMode: "Fit mode",
    modeCover: "Crop",
    modeContain: "Fit",
    modeStretch: "Stretch",
    modeManual: "Manual",
    manualAdjustments: "Manual adjustments",
    zoom: "Zoom",
    scaleX: "Scale X",
    scaleY: "Scale Y",
    offsetX: "Left/right",
    offsetY: "Up/down",
    resetAdjustments: "Reset adjustments",
    padding: "Padding",
    backgroundColor: "Background",
    backgroundNote: "This color is used when padding appears in Fit mode.",
    emptyCanvas: "Choose an image",
    imageError: "The image could not be loaded. Choose another image.",
    imageInfo: "{name} / source {sourceWidth} x {sourceHeight} / output {outputWidth} x {outputHeight}"
  },
  ja: {
    appTitle: "Google\u30d5\u30a9\u30fc\u30e0 \u30d8\u30c3\u30c0\u30fc\u8abf\u6574",
    loadingImage: "\u753b\u50cf\u3092\u8aad\u307f\u8fbc\u3093\u3067\u3044\u307e\u3059...",
    chooseImage: "\u753b\u50cf\u3092\u9078\u629e",
    savePng: "PNG\u4fdd\u5b58",
    saveJpeg: "JPEG\u4fdd\u5b58",
    previewAreaLabel: "\u30d8\u30c3\u30c0\u30fc\u753b\u50cf\u30d7\u30ec\u30d3\u30e5\u30fc",
    canvasLabel: "\u8abf\u6574\u5f8c\u306e\u30d8\u30c3\u30c0\u30fc\u30d7\u30ec\u30d3\u30e5\u30fc",
    dragHint: "\u30d7\u30ec\u30d3\u30e5\u30fc\u4e0a\u3067\u30c9\u30e9\u30c3\u30b0\u3057\u3066\u8868\u793a\u4f4d\u7f6e\u3092\u8abf\u6574\u3067\u304d\u307e\u3059\u3002",
    controlsLabel: "\u8abf\u6574\u30d1\u30cd\u30eb",
    outputSize: "\u51fa\u529b\u30b5\u30a4\u30ba",
    width: "\u5e45",
    height: "\u9ad8\u3055",
    googlePreset: "Google\u30d5\u30a9\u30fc\u30e0\u6a19\u6e96 1600 x 400",
    fitMode: "\u5408\u308f\u305b\u65b9",
    modeCover: "\u5207\u308a\u629c\u304d",
    modeContain: "\u5168\u4f53\u8868\u793a",
    modeStretch: "\u5909\u5f62",
    modeManual: "\u624b\u52d5",
    manualAdjustments: "\u624b\u52d5\u8abf\u6574",
    zoom: "\u62e1\u5927",
    scaleX: "\u6a2a\u5909\u5f62",
    scaleY: "\u7e26\u5909\u5f62",
    offsetX: "\u5de6\u53f3",
    offsetY: "\u4e0a\u4e0b",
    resetAdjustments: "\u8abf\u6574\u3092\u30ea\u30bb\u30c3\u30c8",
    padding: "\u4f59\u767d",
    backgroundColor: "\u80cc\u666f\u8272",
    backgroundNote: "\u300c\u5168\u4f53\u8868\u793a\u300d\u3067\u4f59\u767d\u304c\u51fa\u308b\u5834\u5408\u306e\u8272\u3067\u3059\u3002",
    emptyCanvas: "\u753b\u50cf\u3092\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044",
    imageError: "\u753b\u50cf\u3092\u8aad\u307f\u8fbc\u3081\u307e\u305b\u3093\u3067\u3057\u305f\u3002\u5225\u306e\u753b\u50cf\u3092\u9078\u629e\u3057\u3066\u304f\u3060\u3055\u3044\u3002",
    imageInfo: "{name} / \u5143\u753b\u50cf {sourceWidth} x {sourceHeight} / \u51fa\u529b {outputWidth} x {outputHeight}"
  }
};

const locale = getLocale();
const copy = translations[locale];

const canvas = document.querySelector("#previewCanvas");
const ctx = canvas.getContext("2d");
const imageInput = document.querySelector("#imageInput");
const imageInfo = document.querySelector("#imageInfo");
const downloadPng = document.querySelector("#downloadPng");
const downloadJpeg = document.querySelector("#downloadJpeg");
const targetWidth = document.querySelector("#targetWidth");
const targetHeight = document.querySelector("#targetHeight");
const googlePreset = document.querySelector("#googlePreset");
const backgroundColor = document.querySelector("#backgroundColor");
const resetAdjustments = document.querySelector("#resetAdjustments");
const modes = [...document.querySelectorAll(".mode")];

const controls = {
  zoom: document.querySelector("#zoom"),
  scaleX: document.querySelector("#scaleX"),
  scaleY: document.querySelector("#scaleY"),
  offsetX: document.querySelector("#offsetX"),
  offsetY: document.querySelector("#offsetY")
};

const outputs = {
  zoom: document.querySelector("#zoomValue"),
  scaleX: document.querySelector("#scaleXValue"),
  scaleY: document.querySelector("#scaleYValue"),
  offsetX: document.querySelector("#offsetXValue"),
  offsetY: document.querySelector("#offsetYValue")
};

const state = {
  image: null,
  imageName: "Google Form Header.png",
  mode: "cover",
  dragStart: null
};

function getLocale() {
  const languages = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language || ""];
  const primaryLanguage = languages[0] || "";
  return primaryLanguage.toLowerCase().startsWith("ja") ? "ja" : "en";
}

function t(key, values = {}) {
  const template = copy[key] || translations.en[key] || key;
  return template.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "");
}

function applyTranslations() {
  document.documentElement.lang = locale;
  document.title = t("appTitle");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-aria]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAria));
  });
}

function numericValue(input, fallback) {
  const value = Number(input.value);
  return Number.isFinite(value) && value > 0 ? value : fallback;
}

function targetSize() {
  return {
    width: numericValue(targetWidth, 1600),
    height: numericValue(targetHeight, 400)
  };
}

function updateCanvasSize() {
  const { width, height } = targetSize();
  canvas.width = width;
  canvas.height = height;
  canvas.parentElement.style.aspectRatio = `${width} / ${height}`;
}

function updateImageInfo() {
  if (!state.image) return;

  imageInfo.textContent = t("imageInfo", {
    name: state.imageName,
    sourceWidth: state.image.width,
    sourceHeight: state.image.height,
    outputWidth: canvas.width,
    outputHeight: canvas.height
  });
}

function setMode(nextMode) {
  state.mode = nextMode;
  modes.forEach((button) => {
    button.classList.toggle("active", button.dataset.mode === nextMode);
  });

  if (nextMode === "cover") {
    controls.zoom.value = 100;
    controls.scaleX.value = 100;
    controls.scaleY.value = 100;
  }

  if (nextMode === "contain") {
    controls.zoom.value = 100;
    controls.scaleX.value = 100;
    controls.scaleY.value = 100;
  }

  if (nextMode === "stretch") {
    controls.zoom.value = 100;
    controls.scaleX.value = 100;
    controls.scaleY.value = 100;
    controls.offsetX.value = 0;
    controls.offsetY.value = 0;
  }

  updateOutputs();
  draw();
}

function updateOutputs() {
  outputs.zoom.value = `${controls.zoom.value}%`;
  outputs.scaleX.value = `${controls.scaleX.value}%`;
  outputs.scaleY.value = `${controls.scaleY.value}%`;
  outputs.offsetX.value = controls.offsetX.value;
  outputs.offsetY.value = controls.offsetY.value;
}

function baseRect(image, width, height) {
  if (state.mode === "stretch") {
    return { drawWidth: width, drawHeight: height };
  }

  const imageRatio = image.width / image.height;
  const targetRatio = width / height;
  let drawWidth;
  let drawHeight;

  if (state.mode === "contain") {
    if (imageRatio > targetRatio) {
      drawWidth = width;
      drawHeight = width / imageRatio;
    } else {
      drawHeight = height;
      drawWidth = height * imageRatio;
    }
  } else {
    if (imageRatio > targetRatio) {
      drawHeight = height;
      drawWidth = height * imageRatio;
    } else {
      drawWidth = width;
      drawHeight = width / imageRatio;
    }
  }

  return { drawWidth, drawHeight };
}

function drawEmpty() {
  const { width, height } = targetSize();
  ctx.fillStyle = backgroundColor.value;
  ctx.fillRect(0, 0, width, height);
  ctx.fillStyle = "#5d6975";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `${Math.max(18, Math.round(height * 0.08))}px sans-serif`;
  ctx.fillText(t("emptyCanvas"), width / 2, height / 2);
}

function draw() {
  updateCanvasSize();
  const { width, height } = targetSize();
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = backgroundColor.value;
  ctx.fillRect(0, 0, width, height);

  if (!state.image) {
    drawEmpty();
    return;
  }

  const { drawWidth, drawHeight } = baseRect(state.image, width, height);
  const zoom = Number(controls.zoom.value) / 100;
  const scaleX = Number(controls.scaleX.value) / 100;
  const scaleY = Number(controls.scaleY.value) / 100;
  const finalWidth = drawWidth * zoom * scaleX;
  const finalHeight = drawHeight * zoom * scaleY;
  const offsetX = (Number(controls.offsetX.value) / 100) * width;
  const offsetY = (Number(controls.offsetY.value) / 100) * height;
  const x = (width - finalWidth) / 2 + offsetX;
  const y = (height - finalHeight) / 2 + offsetY;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(state.image, x, y, finalWidth, finalHeight);
}

function loadImageFromUrl(src, name) {
  const image = new Image();
  image.onload = () => {
    state.image = image;
    state.imageName = name;
    draw();
    updateImageInfo();
  };
  image.onerror = () => {
    imageInfo.textContent = t("imageError");
    draw();
  };
  image.src = src;
}

function loadFile(file) {
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => loadImageFromUrl(reader.result, file.name);
  reader.readAsDataURL(file);
}

function download(type) {
  if (!state.image) return;

  draw();
  const extension = type === "image/jpeg" ? "jpg" : "png";
  const baseName = state.imageName.replace(/\.[^.]+$/, "") || "google-form-header";
  const link = document.createElement("a");
  link.download = `${baseName}-google-form-header.${extension}`;
  link.href = canvas.toDataURL(type, 0.92);
  link.click();
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

Object.values(controls).forEach((input) => {
  input.addEventListener("input", () => {
    if (state.mode !== "manual") {
      setMode("manual");
      return;
    }
    updateOutputs();
    draw();
  });
});

[targetWidth, targetHeight, backgroundColor].forEach((input) => {
  input.addEventListener("input", () => {
    updateOutputs();
    draw();
    updateImageInfo();
  });
});

modes.forEach((button) => {
  button.addEventListener("click", () => setMode(button.dataset.mode));
});

googlePreset.addEventListener("click", () => {
  targetWidth.value = 1600;
  targetHeight.value = 400;
  draw();
  updateImageInfo();
});

resetAdjustments.addEventListener("click", () => {
  controls.zoom.value = 100;
  controls.scaleX.value = 100;
  controls.scaleY.value = 100;
  controls.offsetX.value = 0;
  controls.offsetY.value = 0;
  updateOutputs();
  draw();
});

imageInput.addEventListener("change", (event) => {
  loadFile(event.target.files[0]);
});

downloadPng.addEventListener("click", () => download("image/png"));
downloadJpeg.addEventListener("click", () => download("image/jpeg"));

canvas.addEventListener("pointerdown", (event) => {
  canvas.setPointerCapture(event.pointerId);
  state.dragStart = {
    x: event.clientX,
    y: event.clientY,
    offsetX: Number(controls.offsetX.value),
    offsetY: Number(controls.offsetY.value)
  };
});

canvas.addEventListener("pointermove", (event) => {
  if (!state.dragStart) return;

  const rect = canvas.getBoundingClientRect();
  const deltaX = ((event.clientX - state.dragStart.x) / rect.width) * 100;
  const deltaY = ((event.clientY - state.dragStart.y) / rect.height) * 100;
  controls.offsetX.value = clamp(Math.round(state.dragStart.offsetX + deltaX), -100, 100);
  controls.offsetY.value = clamp(Math.round(state.dragStart.offsetY + deltaY), -100, 100);

  if (state.mode !== "manual") {
    state.mode = "manual";
    modes.forEach((button) => button.classList.toggle("active", button.dataset.mode === "manual"));
  }

  updateOutputs();
  draw();
});

canvas.addEventListener("pointerup", () => {
  state.dragStart = null;
});

canvas.addEventListener("pointercancel", () => {
  state.dragStart = null;
});

applyTranslations();
updateOutputs();
draw();
loadImageFromUrl("Google%20Form%20Header.png", "Google Form Header.png");
