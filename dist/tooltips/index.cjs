"use client";
"use strict";
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/tooltips/index.ts
var tooltips_exports = {};
__export(tooltips_exports, {
  applyDialKitTooltips: () => applyDialKitTooltips,
  formatLabel: () => formatLabel,
  labelToKey: () => labelToKey,
  pathToLabel: () => pathToLabel,
  useDialKitTooltips: () => useDialKitTooltips
});
module.exports = __toCommonJS(tooltips_exports);

// src/tooltips/format-label.ts
function formatLabel(key) {
  return key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase()).trim();
}
function labelToKey(label) {
  const parts = label.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  return parts.map((part, index) => {
    const lower = part.toLowerCase();
    if (index === 0) return lower;
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  }).join("");
}
function pathToLabel(path) {
  const key = path.split(".").pop() ?? path;
  return formatLabel(key);
}

// src/tooltips/apply-tooltips.ts
function cleanLabelText(el) {
  if (!el) return "";
  const clone = el.cloneNode(true);
  clone.querySelectorAll(".dialkit-shortcut-pill").forEach((node) => node.remove());
  return (clone.textContent || "").replace(/\s+/g, " ").trim();
}
function folderPathKeys(from) {
  const keys = [];
  let node = from.parentElement;
  while (node) {
    if (node.classList.contains("dialkit-folder") && !node.classList.contains("dialkit-folder-root")) {
      const title = cleanLabelText(
        node.querySelector(
          ":scope > .dialkit-folder-header .dialkit-folder-title"
        )
      );
      if (title) keys.unshift(labelToKey(title));
    }
    if (node.classList.contains("dialkit-folder-root")) break;
    node = node.parentElement;
  }
  return keys;
}
function resolvePath(host, leafLabel) {
  const leaf = labelToKey(leafLabel);
  const folders = folderPathKeys(host);
  return [...folders, leaf].filter(Boolean).join(".");
}
function attachTip(host, labelEl, tip) {
  host.classList.add("dialkit-tooltip-host");
  host.setAttribute("data-dialkit-tooltip", tip);
  if (labelEl instanceof HTMLElement) {
    labelEl.setAttribute("title", "");
    labelEl.setAttribute("aria-description", tip);
  }
}
function applyDialKitTooltips(root = document, tooltips) {
  const entries = Object.entries(tooltips).filter(([, text]) => Boolean(text));
  if (entries.length === 0) return 0;
  let applied = 0;
  const wrappers = root.querySelectorAll(".dialkit-slider-wrapper");
  wrappers.forEach((wrapper) => {
    const labelEl = wrapper.querySelector(".dialkit-slider-label");
    const label = cleanLabelText(labelEl);
    if (!label) return;
    const path = resolvePath(wrapper, label);
    const tip = tooltips[path];
    if (!tip) return;
    attachTip(wrapper, labelEl, tip);
    applied += 1;
  });
  const labeled = root.querySelectorAll(
    ".dialkit-labeled-control, .dialkit-text-control, .dialkit-color-control, .dialkit-select-row"
  );
  labeled.forEach((row) => {
    const labelEl = row.querySelector(".dialkit-labeled-control-label") || row.querySelector(".dialkit-text-label") || row.querySelector(".dialkit-color-label") || row.querySelector(".dialkit-select-label");
    const label = cleanLabelText(labelEl);
    if (!label) return;
    const path = resolvePath(row, label);
    const tip = tooltips[path];
    if (!tip) return;
    attachTip(row, labelEl, tip);
    applied += 1;
  });
  return applied;
}

// src/tooltips/use-dialkit-tooltips.ts
var import_react = require("react");
function useDialKitTooltips(tooltips, options = {}) {
  const { root = "body", pollMs = 0 } = options;
  const tipKey = JSON.stringify(tooltips);
  (0, import_react.useEffect)(() => {
    if (typeof document === "undefined") return void 0;
    const parsed = JSON.parse(tipKey);
    const run = () => {
      const host2 = document.querySelector(root) ?? document.body;
      applyDialKitTooltips(host2, parsed);
    };
    run();
    const host = document.querySelector(root) ?? document.body;
    const observer = new MutationObserver(() => run());
    observer.observe(host, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["data-collapsed", "class"]
    });
    let intervalId;
    if (pollMs > 0) {
      intervalId = window.setInterval(run, pollMs);
    }
    return () => {
      observer.disconnect();
      if (intervalId) window.clearInterval(intervalId);
    };
  }, [tipKey, root, pollMs]);
}
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  applyDialKitTooltips,
  formatLabel,
  labelToKey,
  pathToLabel,
  useDialKitTooltips
});
//# sourceMappingURL=index.cjs.map