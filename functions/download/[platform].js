const DEFAULT_OWNER = "H1gor1";
const DEFAULT_REPO = "Limi";
const CACHE_TTL_SECONDS = 300;

const PLATFORM_MAP = {
  windows: "windows-x86_64",
  "windows-x86_64": "windows-x86_64",
  win: "windows-x86_64",
  exe: "windows-x86_64",
  linux: "linux-x86_64",
  "linux-x86_64": "linux-x86_64",
  appimage: "linux-x86_64",
  macos: "macos-universal",
  "macos-universal": "macos-universal",
  mac: "macos-universal",
  dmg: "macos-universal",
};

const ALLOWED_DOWNLOAD_HOSTS = new Set([
  "github.com",
  "objects.githubusercontent.com",
  "release-assets.githubusercontent.com",
]);

function isSafeDownloadUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:" && ALLOWED_DOWNLOAD_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export async function onRequestGet(context) {
  const { env, params } = context;
  const rawPlatform = String(params.platform || "").toLowerCase();
  const platformKey = PLATFORM_MAP[rawPlatform];

  if (!platformKey) {
    return new Response(JSON.stringify({ error: "Unsupported platform." }), {
      status: 404,
      headers: { "Content-Type": "application/json; charset=utf-8" },
    });
  }

  const owner = env.GITHUB_OWNER || DEFAULT_OWNER;
  const repo = env.GITHUB_REPO || DEFAULT_REPO;
  const releasesUrl = `https://github.com/${owner}/${repo}/releases`;
  const manifestUrl = `${releasesUrl}/latest/download/latest.json`;

  try {
    const cache = caches.default;
    const cacheKey = new Request(manifestUrl, { method: "GET" });
    let manifestResponse = await cache.match(cacheKey);
    if (!manifestResponse) {
      manifestResponse = await fetch(manifestUrl, {
        headers: {
          "User-Agent": "limi-website-downloader/1.0",
          Accept: "application/json",
        },
        cf: {
          cacheEverything: true,
          cacheTtl: CACHE_TTL_SECONDS,
        },
      });
    }

    if (manifestResponse && manifestResponse.ok) {
      const manifest = await manifestResponse.json();
      const targetUrl = manifest?.installers?.[platformKey]?.url;
      if (typeof targetUrl === "string" && isSafeDownloadUrl(targetUrl)) {
        return new Response(null, {
          status: 302,
          headers: {
            Location: targetUrl,
            "Cache-Control": "public, max-age=120",
          },
        });
      }
    }
  } catch {
    // Fall back to the GitHub Releases page below.
  }

  return new Response(null, {
    status: 302,
    headers: {
      Location: releasesUrl,
      "Cache-Control": "public, max-age=60",
    },
  });
}
