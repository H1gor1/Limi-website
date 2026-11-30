export const COPY = {
  en: {
    skip: "Skip to content",
    "nav.aria": "Primary navigation",
    "nav.features": "Features",
    "nav.download": "Download",
    "nav.how": "How it works",
    "lang.aria": "Language",
    "hero.eyebrow": "Peer-to-peer over LAN · MIT License",
    "hero.title": "Two computers.",
    "hero.titleAccent": "One mouse and keyboard.",
    "hero.subtitle":
      "Move your cursor from one computer to the other over your local network. Share your clipboard, files, and system audio.",
    "hero.ctaDefault": "Download Limi",
    "hero.ctaWindows": "Download for Windows",
    "hero.ctaLinux": "Download for Linux",
    "hero.ctaMac": "Download for macOS",
    "hero.ctaAll": "All platforms",
    "stage.aria": "Interactive preview of control switching",
    "stage.focusLeft": "Local control",
    "stage.focusRight": "Remote control",
    "stage.swap": "Switch screens",
    "stage.leftRole": "This computer",
    "stage.rightRole": "Paired computer",
    "stage.hint":
      "Move the cursor across the gap or select either screen.",
    "download.title": "Download Limi",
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
    "features.title": "Limi features",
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
    "updater.title": "Download in background, restart to apply",
    "updater.desc":
      "Limi checks this domain's signed release feed (/updates/latest.json), streams the new package in the background, verifies its SHA-256 digest, and swaps it safely when you click Restart to update.",
    "updater.feedLabel": "Update feed endpoint",
    "updater.inspectFeed": "Inspect JSON feed",
    "faq.title": "Frequently asked questions",
    "faq.shareQuestion": "What can I share between computers?",
    "faq.shareAnswer": "Use one mouse and keyboard across computers. You can also sync clipboard text and images, send files, and listen to system audio from a paired computer.",
    "faq.networkQuestion": "Does Limi need an internet connection or an account?",
    "faq.networkAnswer": "Paired computers communicate directly over the same Wi-Fi or wired local network, without a cloud account or relay. Downloading the app and fetching updates require internet access.",
    "faq.systemsQuestion": "Can I share a mouse between Windows, macOS, and Linux?",
    "faq.systemsAnswer": "Yes. Install Limi on each computer and confirm the six-digit pairing code. Linux supports Wayland and X11. On macOS, grant Accessibility and Input Monitoring permissions. Capturing system audio on a Mac requires macOS 14.2 or newer.",
    "faq.licenseQuestion": "Is Limi free and open source?",
    "faq.licenseAnswer": "Yes. Limi is free to download and its source code is available on GitHub under the MIT License.",
    "footer.license": "MIT License · Open-source desktop utility",
    "footer.appRepo": "App source (GitHub)",
    "footer.releases": "Releases",
    "footer.webRepo": "Website repo",
    "footer.feed": "Update feed",
  },
  pt: {
    skip: "Ir para o conteúdo",
    "nav.aria": "Navegação principal",
    "nav.features": "Recursos",
    "nav.download": "Baixar",
    "nav.how": "Como funciona",
    "lang.aria": "Idioma",
    "hero.eyebrow": "Ponto a ponto na rede local · Licença MIT",
    "hero.title": "Dois computadores.",
    "hero.titleAccent": "Um mouse e teclado.",
    "hero.subtitle":
      "Passe o cursor de um computador para o outro pela rede local. Compartilhe a área de transferência, arquivos e áudio do sistema.",
    "hero.ctaDefault": "Baixar Limi",
    "hero.ctaWindows": "Baixar para Windows",
    "hero.ctaLinux": "Baixar para Linux",
    "hero.ctaMac": "Baixar para macOS",
    "hero.ctaAll": "Todas as plataformas",
    "stage.aria": "Demonstração interativa da troca de controle entre telas",
    "stage.focusLeft": "Controle local",
    "stage.focusRight": "Controle remoto",
    "stage.swap": "Trocar de tela",
    "stage.leftRole": "Este computador",
    "stage.rightRole": "Computador pareado",
    "stage.hint":
      "Passe o cursor de um lado para o outro ou selecione uma tela.",
    "download.title": "Baixe o Limi",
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
    "features.title": "Recursos do Limi",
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
    "updater.title": "Baixa em segundo plano, aplica ao reiniciar",
    "updater.desc":
      "O Limi consulta o manifesto deste domínio (/updates/latest.json), baixa o pacote em segundo plano, valida o SHA-256 e aplica a troca segura ao clicar em Restart to update.",
    "updater.feedLabel": "Endpoint do manifesto",
    "updater.inspectFeed": "Ver manifesto JSON",
    "faq.title": "Perguntas frequentes",
    "faq.shareQuestion": "O que dá para compartilhar entre computadores?",
    "faq.shareAnswer": "Use o mesmo mouse e teclado em vários computadores. Você também pode sincronizar textos e imagens da área de transferência, enviar arquivos e ouvir o áudio do sistema de um computador pareado.",
    "faq.networkQuestion": "O Limi precisa de internet ou de uma conta?",
    "faq.networkAnswer": "Os computadores pareados se comunicam diretamente pela mesma rede local, seja Wi-Fi ou cabeada, sem conta na nuvem ou servidor intermediário. Você precisa de internet para baixar e atualizar o aplicativo.",
    "faq.systemsQuestion": "Posso compartilhar o mouse entre Windows, macOS e Linux?",
    "faq.systemsAnswer": "Sim. Instale o Limi em cada computador e confirme o código de pareamento de seis dígitos. No Linux, há suporte a Wayland e X11. No macOS, conceda as permissões de Acessibilidade e Monitoramento de Entrada. A captura de áudio do sistema requer macOS 14.2 ou posterior.",
    "faq.licenseQuestion": "O Limi é gratuito e de código aberto?",
    "faq.licenseAnswer": "Sim. O download é gratuito e o código-fonte está disponível no GitHub sob a licença MIT.",
    "footer.license": "Licença MIT · Utilitário desktop de código aberto",
    "footer.appRepo": "Código do app (GitHub)",
    "footer.releases": "Releases",
    "footer.webRepo": "Repositório do site",
    "footer.feed": "Feed de updates",
  },
};
