(() => {
  "use strict";

  const GITHUB_RELEASES_URL = "https://github.com/H1gor1/Limi/releases";
  const GITHUB_MANIFEST_URL = `${GITHUB_RELEASES_URL}/latest/download/latest.json`;
  const ALLOWED_DOWNLOAD_HOSTS = new Set([
    "github.com",
    "objects.githubusercontent.com",
    "release-assets.githubusercontent.com",
  ]);

  const COPY = {
    en: {
      title: "Limi — Two computers. One mouse and keyboard.",
      skip: "Skip to content",
      "nav.aria": "Primary navigation",
      "nav.features": "Features",
      "nav.download": "Download",
      "nav.how": "How it works",
      "lang.aria": "Language",
      "hero.eyebrow": "LAN Peer-to-Peer · MIT Open Source",
      "hero.title": "Two computers. One mouse and keyboard.",
      "hero.subtitle":
        "Named after limiar — Portuguese for threshold — Limi lets your pointer cross cleanly from one screen onto another over your local network, carrying clipboard content, files, and system audio along with it.",
      "hero.ctaDefault": "Download Limi",
      "hero.ctaWindows": "Download for Windows",
      "hero.ctaLinux": "Download for Linux",
      "hero.ctaMac": "Download for macOS",
      "hero.ctaAll": "All platforms",
      "hero.trust1": "No cloud accounts or relay servers",
      "hero.trust2": "6-digit pairing & Noise XX encryption",
      "hero.trust3": "Automatic background updates",
      "stage.aria": "Interactive desk threshold preview",
      "stage.focusLeft": "Controlling This computer",
      "stage.focusRight": "Controlling Studio Laptop",
      "stage.swap": "Cross threshold",
      "stage.leftRole": "This computer",
      "stage.rightRole": "Paired computer",
      "stage.activeCursor": "Pointer here",
      "stage.idleCursor": "Ready at edge",
      "stage.remoteControl": "Receiving input",
      "stage.seam": "limiar",
      "stage.chipInput": "Input · Ready",
      "stage.chipClip": "Clipboard · Synced",
      "stage.chipAudio": "Audio · Playing",
      "stage.hint":
        "Move your cursor across the threshold line or click a screen to preview switching.",
      "download.kicker": "Installers",
      "download.title": "Download for every desk",
      "download.subtitle":
        "Linux, Windows, and macOS computers pair directly with each other over your local network.",
      "download.latestLabel": "Latest release",
      "download.checking": "Checking releases…",
      "download.noRelease": "No release published yet",
      "download.viewAll": "View all releases on GitHub",
      "download.notesLabel": "Release notes",
      "download.yourSystem": "Your system",
      "download.publishedPrefix": "Published",
      "download.win.format": "Installer (.exe) · x86_64",
      "download.win.desc":
        "Per-user installer for Windows 10 & 11. Installs without an administrator prompt and supports automatic background updates.",
      "download.win.cta": "Download .exe",
      "download.win.note":
        "Installs to %LOCALAPPDATA%\\Programs\\Limi. If SmartScreen prompts on first launch, choose More info → Run anyway.",
      "download.linux.format": "AppImage · x86_64",
      "download.linux.desc":
        "Portable AppImage supporting Wayland and X11, PipeWire/PulseAudio, and one-click in-app replacement on update.",
      "download.linux.cta": "Download .AppImage",
      "download.linux.note":
        "Make executable with chmod +x before running. Limi can prompt via pkexec when input device access is needed.",
      "download.mac.format": "Disk Image (.dmg) · Universal",
      "download.mac.desc":
        "Universal bundle for Apple Silicon and Intel Macs. Drag Limi.app to Applications; system audio requires macOS 14.2+.",
      "download.mac.cta": "Download .dmg",
      "download.mac.note":
        "Allow Accessibility & Input Monitoring in Privacy & Security. If Gatekeeper flags an unsigned build, use Open Anyway.",
      "download.checksumTitle": "Verify download integrity (SHA-256 checksums)",
      "download.checksumIntro":
        "Limi automatically verifies SHA-256 digests before applying in-app updates. To check a manual download yourself:",
      "features.kicker": "Everyday workflow",
      "features.title": "Built for calm, mixed-OS desks",
      "features.subtitle":
        "Keep each computer clearly arranged on your desk without switching cables, dongles, or cloud logins.",
      "features.inputTitle": "Pointer & keyboard across edges",
      "features.inputDesc":
        "Choose push, touch, or Ctrl-hold edge switching with corner guards and multi-monitor layouts. Press Ctrl + Alt + F12 anytime to regain local control.",
      "features.clipTitle": "Clipboard & file transfers",
      "features.clipDesc":
        "Copy text or images on one computer and paste on another, or drop files straight into the Limi window with streaming checksum verification.",
      "features.audioTitle": "Remote system audio",
      "features.audioDesc":
        "Route audio from a paired Windows, Linux, or macOS machine directly to your headphones with per-peer toggles and local volume control.",
      "features.securityTitle": "Private & self-updating",
      "features.securityDesc":
        "Peers verify a 6-digit code once and encrypt traffic with Noise_XX_25519_ChaChaPoly_BLAKE2s. Updates download silently and apply on restart.",
      "how.kicker": "Getting started",
      "how.title": "Pair in three steps",
      "how.step1Title": "Open Limi on both computers",
      "how.step1Desc":
        "Connect both machines to the same Wi-Fi or wired network and click Add computer on each one (mDNS discovery or manual IP:port).",
      "how.step2Title": "Confirm the six-digit code",
      "how.step2Desc":
        "Check that the code matches on both screens to trust the device keys and establish an encrypted peer session.",
      "how.step3Title": "Arrange your screens",
      "how.step3Desc":
        "Drag the remote card in My desk to match your physical monitors, then move the pointer straight across the edge.",
      "updater.badge": "Zero-hassle updates",
      "updater.title": "Download in background, restart to apply",
      "updater.desc":
        "Limi checks this domain's signed release feed (/updates/latest.json), streams the new package in the background, verifies its SHA-256 digest, and swaps it safely when you click Restart to update.",
      "updater.feedLabel": "Update feed endpoint",
      "updater.inspectFeed": "Inspect JSON feed",
      "footer.license": "MIT License · Open-source desktop utility",
      "footer.appRepo": "App source (GitHub)",
      "footer.releases": "Releases",
      "footer.webRepo": "Website repo",
      "footer.feed": "Update feed",
    },
    pt: {
      title: "Limi — Dois computadores. Um mouse e teclado.",
      skip: "Ir para o conteúdo",
      "nav.aria": "Navegação principal",
      "nav.features": "Recursos",
      "nav.download": "Baixar",
      "nav.how": "Como funciona",
      "lang.aria": "Idioma",
      "hero.eyebrow": "LAN Peer-to-Peer · Código Aberto MIT",
      "hero.title": "Dois computadores. Um mouse e teclado.",
      "hero.subtitle":
        "Com nome vindo de limiar, o Limi leva o cursor suavemente de uma tela para outra pela rede local — junto com área de transferência, arquivos e áudio do sistema.",
      "hero.ctaDefault": "Baixar Limi",
      "hero.ctaWindows": "Baixar para Windows",
      "hero.ctaLinux": "Baixar para Linux",
      "hero.ctaMac": "Baixar para macOS",
      "hero.ctaAll": "Todas as plataformas",
      "hero.trust1": "Sem contas na nuvem nem servidores intermediários",
      "hero.trust2": "Pareamento com 6 dígitos e criptografia Noise XX",
      "hero.trust3": "Atualizações automáticas em segundo plano",
      "stage.aria": "Prévia interativa do limiar entre telas",
      "stage.focusLeft": "Controlando Este computador",
      "stage.focusRight": "Controlando Studio Laptop",
      "stage.swap": "Cruzar limiar",
      "stage.leftRole": "Este computador",
      "stage.rightRole": "Computador pareado",
      "stage.activeCursor": "Cursor aqui",
      "stage.idleCursor": "Pronto na borda",
      "stage.remoteControl": "Recebendo entrada",
      "stage.seam": "limiar",
      "stage.chipInput": "Entrada · Pronta",
      "stage.chipClip": "Área de transferência · Ativa",
      "stage.chipAudio": "Áudio · Reproduzindo",
      "stage.hint":
        "Mova o cursor pela linha do limiar ou clique em uma tela para testar a troca.",
      "download.kicker": "Instaladores",
      "download.title": "Baixe para qualquer mesa",
      "download.subtitle":
        "Computadores com Linux, Windows e macOS pareiam diretamente entre si pela mesma rede local.",
      "download.latestLabel": "Versão mais recente",
      "download.checking": "Verificando versões…",
      "download.noRelease": "Nenhuma release publicada ainda",
      "download.viewAll": "Ver releases no GitHub",
      "download.notesLabel": "Notas da versão",
      "download.yourSystem": "Seu sistema",
      "download.publishedPrefix": "Publicada em",
      "download.win.format": "Instalador (.exe) · x86_64",
      "download.win.desc":
        "Instalador por usuário para Windows 10 e 11. Instala sem pedir permissão de administrador e suporta atualização automática.",
      "download.win.cta": "Baixar .exe",
      "download.win.note":
        "Instala em %LOCALAPPDATA%\\Programs\\Limi. Se o SmartScreen avisar na primeira vez, clique em Mais informações → Executar mesmo assim.",
      "download.linux.format": "AppImage · x86_64",
      "download.linux.desc":
        "AppImage portátil com suporte a Wayland e X11, PipeWire/PulseAudio e substituição direta ao reiniciar.",
      "download.linux.cta": "Baixar .AppImage",
      "download.linux.note":
        "Dê permissão com chmod +x antes de abrir. O Limi usa pkexec quando precisa liberar acesso aos dispositivos de entrada.",
      "download.mac.format": "Imagem de Disco (.dmg) · Universal",
      "download.mac.desc":
        "Pacote universal para Macs Apple Silicon e Intel. Arraste o Limi.app para Aplicativos; áudio do sistema requer macOS 14.2+.",
      "download.mac.cta": "Baixar .dmg",
      "download.mac.note":
        "Autorize Acessibilidade e Monitoramento de Entrada em Privacidade e Segurança. Se o Gatekeeper avisar, use Abrir Mesmo Assim.",
      "download.checksumTitle": "Verificar integridade do download (SHA-256)",
      "download.checksumIntro":
        "O Limi confere o hash SHA-256 automaticamente nas atualizações internas. Para conferir um download manual:",
      "features.kicker": "Fluxo diário",
      "features.title": "Feito para mesas com vários sistemas",
      "features.subtitle":
        "Organize cada computador na mesa sem trocar cabos, adaptadores ou depender de contas na nuvem.",
      "features.inputTitle": "Mouse e teclado entre bordas",
      "features.inputDesc":
        "Escolha troca por empurrão, toque ou Ctrl+toque, com proteção nos cantos e suporte a múltiplos monitores. Ctrl + Alt + F12 retoma o controle local.",
      "features.clipTitle": "Área de transferência e arquivos",
      "features.clipDesc":
        "Copie textos ou imagens de um computador para o outro, ou arraste arquivos para a janela do Limi com validação de integridade.",
      "features.audioTitle": "Áudio do sistema remoto",
      "features.audioDesc":
        "Ouça o áudio de outro computador Windows, Linux ou macOS nos seus fones com controle por dispositivo e volume local.",
      "features.securityTitle": "Privado e com auto-atualização",
      "features.securityDesc":
        "Os computadores confirmam um código de 6 dígitos uma única vez e criptografam tudo com Noise_XX_25519_ChaChaPoly_BLAKE2s.",
      "how.kicker": "Primeiros passos",
      "how.title": "Pareie em três passos",
      "how.step1Title": "Abra o Limi nos dois computadores",
      "how.step1Desc":
        "Conecte as máquinas à mesma rede Wi-Fi ou cabo e clique em Add computer em cada uma (descoberta mDNS ou IP:porta).",
      "how.step2Title": "Confirme o código de seis dígitos",
      "how.step2Desc":
        "Confira se o código é idêntico nas duas telas para confiar nas chaves dos dispositivos e abrir a sessão criptografada.",
      "how.step3Title": "Organize suas telas",
      "how.step3Desc":
        "Arraste o cartão remoto em My desk para espelhar seus monitores físicos e cruze a borda com o ponteiro.",
      "updater.badge": "Atualizações sem atrito",
      "updater.title": "Baixa em segundo plano, aplica ao reiniciar",
      "updater.desc":
        "O Limi consulta o manifesto deste domínio (/updates/latest.json), baixa o pacote em segundo plano, valida o SHA-256 e aplica a troca segura ao clicar em Restart to update.",
      "updater.feedLabel": "Endpoint do manifesto",
      "updater.inspectFeed": "Ver manifesto JSON",
      "footer.license": "Licença MIT · Utilitário desktop de código aberto",
      "footer.appRepo": "Código do app (GitHub)",
      "footer.releases": "Releases",
      "footer.webRepo": "Repositório do site",
      "footer.feed": "Feed de updates",
    },
  };

  let currentLang = detectInitialLanguage();
  let currentSide = "left";
  let loadedManifest = null;
  let functionsAvailable = false;
  const detectedOS = detectOS();

  function detectInitialLanguage() {
    try {
      const saved = localStorage.getItem("limi-lang");
      if (saved === "en" || saved === "pt") {
        return saved;
      }
    } catch {
      // Ignore storage failures.
    }
    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("pt") ? "pt" : "en";
  }

  function detectOS() {
    const raw = (
      navigator.userAgentData?.platform ||
      navigator.platform ||
      navigator.userAgent ||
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

  function applyLanguage(lang) {
    currentLang = lang;
    const dict = COPY[lang] || COPY.en;
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    document.title = dict.title;

    for (const el of document.querySelectorAll("[data-i18n]")) {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    }
    for (const el of document.querySelectorAll("[data-i18n-aria]")) {
      const key = el.getAttribute("data-i18n-aria");
      if (key && dict[key] !== undefined) {
        el.setAttribute("aria-label", dict[key]);
      }
    }
    for (const btn of document.querySelectorAll(".lang-btn")) {
      btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");
    }

    updateHeroCta();
    updateStageSide(currentSide, false);
    renderManifest();
  }

  function updateHeroCta() {
    const dict = COPY[currentLang];
    const cta = document.getElementById("hero-primary-cta");
    const label = document.getElementById("hero-primary-label");
    const meta = document.getElementById("hero-primary-meta");
    if (!cta || !label || !meta) return;

    const map = {
      windows: { key: "hero.ctaWindows", ext: ".exe", platform: "windows", asset: "windows-x86_64" },
      linux: { key: "hero.ctaLinux", ext: ".AppImage", platform: "linux", asset: "linux-x86_64" },
      macos: { key: "hero.ctaMac", ext: ".dmg", platform: "macos", asset: "macos-universal" },
    };
    const info = detectedOS ? map[detectedOS] : null;
    if (info) {
      label.textContent = dict[info.key];
      meta.textContent = `(${info.ext})`;
      cta.href = resolvePlatformHref(info.platform, info.asset);
    } else {
      label.textContent = dict["hero.ctaDefault"];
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
    const dict = COPY[currentLang];
    const leftCard = document.getElementById("screen-left");
    const rightCard = document.getElementById("screen-right");
    const focusLabel = document.getElementById("stage-focus-label");
    const pointer = document.getElementById("stage-pointer");

    if (!leftCard || !rightCard || !focusLabel) return;
    const isLeft = currentSide === "left";
    leftCard.classList.toggle("is-active", isLeft);
    rightCard.classList.toggle("is-active", !isLeft);

    const leftPill = leftCard.querySelector(".screen-pill");
    const rightPill = rightCard.querySelector(".screen-pill");
    if (leftPill && rightPill) {
      leftPill.textContent = isLeft ? dict["stage.activeCursor"] : dict["stage.idleCursor"];
      rightPill.textContent = isLeft ? dict["stage.remoteControl"] : dict["stage.activeCursor"];
    }
    focusLabel.textContent = isLeft ? dict["stage.focusLeft"] : dict["stage.focusRight"];

    if (movePointer && pointer) {
      pointer.style.left = isLeft ? "24%" : "76%";
      pointer.style.top = "56%";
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
      updateStageSide(xPct < 50 ? "left" : "right", false);
    });

    arena.addEventListener("pointerleave", () => {
      arena.classList.remove("is-live");
      updateStageSide(currentSide, true);
    });

    leftCard.addEventListener("click", () => updateStageSide("left", true));
    rightCard.addEventListener("click", () => updateStageSide("right", true));
    leftCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        updateStageSide("left", true);
      }
    });
    rightCard.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        updateStageSide("right", true);
      }
    });
    toggleBtn.addEventListener("click", () => {
      updateStageSide(currentSide === "left" ? "right" : "left", true);
    });
  }

  function renderManifest() {
    const dict = COPY[currentLang];
    const versionEl = document.getElementById("release-version-text");
    const dateEl = document.getElementById("release-date-text");
    const linkEl = document.getElementById("release-link");
    const heroPill = document.getElementById("hero-version-pill");
    const notesBox = document.getElementById("release-notes-box");
    const notesText = document.getElementById("release-notes-text");

    const winLink = document.getElementById("dl-windows");
    const linuxLink = document.getElementById("dl-linux");
    const macLink = document.getElementById("dl-macos");

    if (winLink) winLink.href = resolvePlatformHref("windows", "windows-x86_64");
    if (linuxLink) linuxLink.href = resolvePlatformHref("linux", "linux-x86_64");
    if (macLink) macLink.href = resolvePlatformHref("macos", "macos-universal");

    if (!loadedManifest) {
      if (versionEl) versionEl.textContent = dict["download.noRelease"];
      if (dateEl) dateEl.textContent = "";
      return;
    }

    if (versionEl) versionEl.textContent = `v${loadedManifest.version}`;
    if (heroPill) {
      heroPill.textContent = `v${loadedManifest.version} · ${dict["hero.eyebrow"]}`;
    }

    if (dateEl && loadedManifest.published_at) {
      const parsed = new Date(loadedManifest.published_at);
      if (!Number.isNaN(parsed.getTime())) {
        const formatted = new Intl.DateTimeFormat(currentLang === "pt" ? "pt-BR" : "en-US", {
          year: "numeric",
          month: "short",
          day: "numeric",
        }).format(parsed);
        dateEl.textContent = `${dict["download.publishedPrefix"]} ${formatted}`;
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

  for (const btn of document.querySelectorAll(".lang-btn")) {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang === "pt" ? "pt" : "en";
      try {
        localStorage.setItem("limi-lang", next);
      } catch {
        // Ignore storage failures.
      }
      applyLanguage(next);
    });
  }

  highlightDetectedCard();
  initInteractiveStage();
  applyLanguage(currentLang);
  loadManifest();
})();
