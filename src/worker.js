const DEFAULT_OWNER = "H1gor1";
const DEFAULT_REPO = "Limi";
const CACHE_TTL_SECONDS = 300;
const MANIFEST_CACHE_KEY = "https://limi-cache.internal/updates/latest.json?v=2";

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

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function getRepoConfig(env) {
  const owner = env?.GITHUB_OWNER || DEFAULT_OWNER;
  const repo = env?.GITHUB_REPO || DEFAULT_REPO;
  const releasesUrl = `https://github.com/${owner}/${repo}/releases`;
  const manifestUrl = `${releasesUrl}/latest/download/latest.json`;
  return { releasesUrl, manifestUrl };
}

function jsonResponse(body, status, cacheControl, method = "GET") {
  return new Response(method === "HEAD" ? null : JSON.stringify(body, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl,
      "X-Content-Type-Options": "nosniff",
      ...CORS_HEADERS,
    },
  });
}

function isSafeDownloadUrl(rawUrl) {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:" && ALLOWED_DOWNLOAD_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

async function handleManifest(request, env, ctx) {
  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        ...CORS_HEADERS,
        "Access-Control-Max-Age": "86400",
      },
    });
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse({ error: "Method not allowed." }, 405, "no-store", request.method);
  }

  const { releasesUrl, manifestUrl } = getRepoConfig(env);
  const cache = typeof caches !== "undefined" ? caches.default : null;
  const cacheKey = new Request(MANIFEST_CACHE_KEY, { method: "GET" });

  if (cache) {
    const cached = await cache.match(cacheKey);
    if (cached && cached.status === 200) {
      const headers = new Headers(cached.headers);
      headers.set("Access-Control-Allow-Origin", "*");
      headers.set("X-Content-Type-Options", "nosniff");
      return new Response(request.method === "HEAD" ? null : cached.body, {
        status: cached.status,
        headers,
      });
    }
  }

  let upstream;
  try {
    upstream = await fetch(manifestUrl, {
      headers: {
        "User-Agent": "limi-website-updater/1.0",
        Accept: "application/json",
      },
      cf: {
        cacheTtlByStatus: {
          "200-299": CACHE_TTL_SECONDS,
          "404": 15,
          "500-599": 0,
        },
      },
    });
  } catch {
    return jsonResponse(
      { error: "Unable to reach release feed.", releases_url: releasesUrl },
      502,
      "no-store",
      request.method
    );
  }

  if (upstream.status === 404) {
    return jsonResponse(
      { error: "No release published yet.", releases_url: releasesUrl },
      404,
      "public, max-age=60",
      request.method
    );
  }

  if (!upstream.ok) {
    return jsonResponse(
      { error: "Upstream release feed returned an error.", releases_url: releasesUrl },
      502,
      "no-store",
      request.method
    );
  }

  let manifest;
  try {
    manifest = await upstream.json();
  } catch {
    return jsonResponse(
      { error: "Invalid release manifest format.", releases_url: releasesUrl },
      502,
      "no-store",
      request.method
    );
  }

  if (!manifest || manifest.schema !== 1 || typeof manifest.version !== "string") {
    return jsonResponse(
      { error: "Unsupported release manifest schema.", releases_url: releasesUrl },
      502,
      "no-store",
      request.method
    );
  }

  const cacheableResponse = jsonResponse(
    manifest,
    200,
    `public, max-age=${CACHE_TTL_SECONDS}, s-maxage=${CACHE_TTL_SECONDS}`,
    "GET"
  );

  if (cache && ctx && typeof ctx.waitUntil === "function") {
    ctx.waitUntil(cache.put(cacheKey, cacheableResponse.clone()));
  }

  if (request.method === "HEAD") {
    return new Response(null, {
      status: cacheableResponse.status,
      headers: cacheableResponse.headers,
    });
  }

  return cacheableResponse;
}

async function handleDownload(request, env, rawPlatform) {
  if (request.method !== "GET" && request.method !== "HEAD") {
    return jsonResponse({ error: "Method not allowed." }, 405, "no-store", request.method);
  }

  const platformKey = PLATFORM_MAP[String(rawPlatform || "").toLowerCase()];
  if (!platformKey) {
    return jsonResponse({ error: "Unsupported platform." }, 404, "no-store", request.method);
  }

  const { releasesUrl, manifestUrl } = getRepoConfig(env);
  try {
    const cache = typeof caches !== "undefined" ? caches.default : null;
    const cacheKey = new Request(MANIFEST_CACHE_KEY, { method: "GET" });
    let manifestResponse = cache ? await cache.match(cacheKey) : null;
    if (!manifestResponse || manifestResponse.status !== 200) {
      manifestResponse = await fetch(manifestUrl, {
        headers: {
          "User-Agent": "limi-website-downloader/1.0",
          Accept: "application/json",
        },
        cf: {
          cacheTtlByStatus: {
            "200-299": CACHE_TTL_SECONDS,
            "404": 15,
            "500-599": 0,
          },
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

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const { pathname } = url;

    if (pathname === "/updates/latest.json") {
      return handleManifest(request, env, ctx);
    }

    if (pathname.startsWith("/download/")) {
      const slug = pathname.slice("/download/".length).replace(/\/+$/, "");
      return handleDownload(request, env, slug);
    }

    return env.ASSETS.fetch(request);
  },
};
