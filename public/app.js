import { COPY } from "./copy.mjs";

(() => {
  "use strict";

  const GITHUB_RELEASES_URL = "https://github.com/H1gor1/Limi/releases";
  const GITHUB_MANIFEST_URL = `${GITHUB_RELEASES_URL}/latest/download/latest.json`;
  const ALLOWED_DOWNLOAD_HOSTS = new Set([
    "github.com",
    "objects.githubusercontent.com",
    "release-assets.githubusercontent.com",
  ]);

  const currentLang = document.documentElement.lang === "pt-BR" ? "pt" : "en";
  const copy = COPY[currentLang];
  let currentSide = "left";
  let loadedManifest = null;
  let functionsAvailable = false;
  const detectedOS = detectOS();

  function detectOS() {
    const { userAgent, platform, maxTouchPoints, userAgentData } = navigator;
    const isTabletMac = platform === "MacIntel" && maxTouchPoints > 1;
    if (userAgentData?.mobile || isTabletMac || /Android|iPhone|iPad|iPod/i.test(userAgent)) {
      return null;
    }
    const raw = (
      userAgentData?.platform ||
      platform ||
      userAgent ||
      ""
    ).toLowerCase();
    if (raw.includes("mac") || raw.includes("darwin")) return "macos";
    if (raw.includes("win")) return "windows";
    if (raw.includes("linux") || raw.includes("x11")) return "linux";
    return null;
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    const mb = bytes / (1024 * 1024);
    return `${mb.toFixed(1)} MB`;
  }

  function isSafeExternalUrl(raw) {
    try {
      const parsed = new URL(raw);
      return parsed.protocol === "https:" && ALLOWED_DOWNLOAD_HOSTS.has(parsed.hostname.toLowerCase());
    } catch {
      return false;
    }
  }

  function updateHeroCta() {
    const cta = document.getElementById("hero-primary-cta");
    const secondary = document.getElementById("hero-secondary-cta");
    const label = document.getElementById("hero-primary-label");
    const meta = document.getElementById("hero-primary-meta");
    if (!cta || !label || !meta) return;

    const map = {
      windows: { key: "hero.ctaWindows", ext: ".exe", platform: "windows", asset: "windows-x86_64" },
      linux: { key: "hero.ctaLinux", ext: ".AppImage", platform: "linux", asset: "linux-x86_64" },
      macos: { key: "hero.ctaMac", ext: ".dmg", platform: "macos", asset: "macos-universal" },
    };
    const info = detectedOS ? map[detectedOS] : null;
    if (secondary) secondary.hidden = !info;
    if (info) {
      label.textContent = copy[info.key];
      meta.textContent = `(${info.ext})`;
      cta.href = resolvePlatformHref(info.platform, info.asset);
    } else {
      label.textContent = copy["hero.ctaDefault"];
      meta.textContent = "";
      cta.href = "#download";
    }
  }

  function resolvePlatformHref(routeSlug, manifestKey) {
    if (functionsAvailable) {
      return `/download/${routeSlug}`;
    }
    const direct = loadedManifest?.installers?.[manifestKey]?.url;
    if (typeof direct === "string" && isSafeExternalUrl(direct)) {
      return direct;
    }
    return GITHUB_RELEASES_URL;
  }

  function highlightDetectedCard() {
    for (const card of document.querySelectorAll(".platform-card")) {
      const match = detectedOS && card.dataset.platform === detectedOS;
      card.classList.toggle("is-detected", Boolean(match));
      const badge = card.querySelector(".system-badge");
      if (badge) {
        badge.hidden = !match;
      }
    }
  }

  function updateStageSide(side, movePointer = true) {
    currentSide = side === "right" ? "right" : "left";
    const leftCard = document.getElementById("screen-left");
    const rightCard = document.getElementById("screen-right");
    const focusLabel = document.getElementById("stage-focus-label");
    const arena = document.getElementById("desk-arena");
    const pointer = document.getElementById("stage-pointer");

    if (!leftCard || !rightCard || !focusLabel || !arena || !pointer) return;
    const isLeft = currentSide === "left";
    leftCard.setAttribute("aria-pressed", String(isLeft));
    rightCard.setAttribute("aria-pressed", String(!isLeft));
    arena.dataset.activeSide = currentSide;
    const label = copy[isLeft ? "stage.focusLeft" : "stage.focusRight"];
    if (focusLabel.textContent !== label) focusLabel.textContent = label;

    if (movePointer) {
      arena.classList.remove("is-live");
      pointer.style.removeProperty("left");
      pointer.style.removeProperty("top");
    }
  }

  function initInteractiveStage() {
    const arena = document.getElementById("desk-arena");
    const pointer = document.getElementById("stage-pointer");
    const leftCard = document.getElementById("screen-left");
    const rightCard = document.getElementById("screen-right");
    const toggleBtn = document.getElementById("stage-toggle-btn");
    if (!arena || !pointer || !leftCard || !rightCard || !toggleBtn) return;

    arena.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const rect = arena.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const xPct = Math.min(92, Math.max(8, ((event.clientX - rect.left) / rect.width) * 100));
      const yPct = Math.min(86, Math.max(14, ((event.clientY - rect.top) / rect.height) * 100));
      arena.classList.add("is-live");
      pointer.style.left = `${xPct}%`;
      pointer.style.top = `${yPct}%`;
      const nextSide = xPct < 50 ? "left" : "right";
      if (nextSide !== currentSide) updateStageSide(nextSide, false);
    });

    arena.addEventListener("pointerleave", () => {
      updateStageSide(currentSide, true);
    });

    leftCard.addEventListener("click", () => updateStageSide("left", true));
    rightCard.addEventListener("click", () => updateStageSide("right", true));
    toggleBtn.addEventListener("click", () => {
      updateStageSide(currentSide === "left" ? "right" : "left", true);
    });
  }

  function renderManifest() {
    const versionEl = document.getElementById("release-version-text");
    const dateEl = document.getElementById("release-date-text");
    const linkEl = document.getElementById("release-link");
    const heroReleaseLabel = document.getElementById("hero-release-label");
    const notesBox = document.getElementById("release-notes-box");
    const notesText = document.getElementById("release-notes-text");

    const winLink = document.getElementById("dl-windows");
    const linuxLink = document.getElementById("dl-linux");
    const macLink = document.getElementById("dl-macos");

    if (winLink) winLink.href = resolvePlatformHref("windows", "windows-x86_64");
    if (linuxLink) linuxLink.href = resolvePlatformHref("linux", "linux-x86_64");
    if (macLink) macLink.href = resolvePlatformHref("macos", "macos-universal");

    if (!loadedManifest) {
      if (versionEl) versionEl.textContent = copy["download.noRelease"];
      if (dateEl) dateEl.textContent = "";
      return;
    }

    if (versionEl) versionEl.textContent = `v${loadedManifest.version}`;
    if (heroReleaseLabel) {
      heroReleaseLabel.textContent = `v${loadedManifest.version} · ${copy["hero.eyebrow"]}`;
    }

    if (dateEl && loadedManifest.published_at) {
      const parsed = new Date(loadedManifest.published_at);
      if (!Number.isNaN(parsed.getTime())) {
        const formatted = new Intl.DateTimeFormat(currentLang === "pt" ? "pt-BR" : "en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }).format(parsed);
        dateEl.textContent = `${copy["download.publishedPrefix"]} ${formatted}`;
      }
    }

    if (linkEl && isSafeExternalUrl(loadedManifest.release_url)) {
      linkEl.href = loadedManifest.release_url;
    }

    if (notesBox && notesText && typeof loadedManifest.notes === "string" && loadedManifest.notes.trim()) {
      notesText.textContent = loadedManifest.notes.trim().slice(0, 320);
      notesBox.hidden = false;
    }

    const installers = loadedManifest.installers || {};
    const pairs = [
      ["windows-x86_64", "size-windows", "sha-windows"],
      ["linux-x86_64", "size-linux", "sha-linux"],
      ["macos-universal", "size-macos", "sha-macos"],
    ];
    for (const [key, sizeId, shaId] of pairs) {
      const asset = installers[key];
      const sizeEl = document.getElementById(sizeId);
      const shaEl = document.getElementById(shaId);
      if (sizeEl) sizeEl.textContent = asset?.size ? formatBytes(asset.size) : "";
      if (shaEl) shaEl.textContent = typeof asset?.sha256 === "string" ? asset.sha256 : "—";
    }
    updateHeroCta();
  }

  async function loadManifest() {
    const endpointEl = document.getElementById("update-endpoint-url");
    if (endpointEl && window.location.protocol.startsWith("http")) {
      endpointEl.textContent = `${window.location.origin}/updates/latest.json`;
    }

    try {
      const localResp = await fetch("/updates/latest.json", {
        headers: { Accept: "application/json" },
      });
      if (localResp.ok) {
        const json = await localResp.json();
        if (json && json.schema === 1 && typeof json.version === "string") {
          functionsAvailable = true;
          loadedManifest = json;
          renderManifest();
          return;
        }
      } else if (localResp.status === 404) {
        const contentType = localResp.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          // Cloudflare Pages Function is active, just no release tag published yet.
          functionsAvailable = true;
          renderManifest();
          return;
        }
      }
    } catch {
      // Try GitHub fallback next.
    }

    try {
      const ghResp = await fetch(GITHUB_MANIFEST_URL, {
        headers: { Accept: "application/json" },
      });
      if (ghResp.ok) {
        const json = await ghResp.json();
        if (json && json.schema === 1 && typeof json.version === "string") {
          loadedManifest = json;
        }
      }
    } catch {
      // Keep clean GitHub Releases fallback UI.
    }
    renderManifest();
  }

  highlightDetectedCard();
  initInteractiveStage();
  updateHeroCta();
  loadManifest();
})();
