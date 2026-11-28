const DEFAULT_OWNER = "H1gor1";
const DEFAULT_REPO = "Limi";
const CACHE_TTL_SECONDS = 300;

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, HEAD, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

function jsonResponse(body, status, cacheControl) {
  return new Response(JSON.stringify(body, null, 2), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": cacheControl,
      ...CORS_HEADERS,
    },
  });
}

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      ...CORS_HEADERS,
      "Access-Control-Max-Age": "86400",
    },
  });
}

export async function onRequestGet(context) {
  const { env, request } = context;
  const owner = env.GITHUB_OWNER || DEFAULT_OWNER;
  const repo = env.GITHUB_REPO || DEFAULT_REPO;
  const releasesUrl = `https://github.com/${owner}/${repo}/releases`;
  const upstreamUrl = `${releasesUrl}/latest/download/latest.json`;

  const cache = caches.default;
  const cacheKey = new Request(upstreamUrl, { method: "GET" });
  const cached = await cache.match(cacheKey);
  if (cached) {
    const resp = new Response(cached.body, cached);
    resp.headers.set("Access-Control-Allow-Origin", "*");
    return resp;
  }

  let upstream;
  try {
    upstream = await fetch(upstreamUrl, {
      headers: {
        "User-Agent": "limi-website-updater/1.0",
        Accept: "application/json",
      },
      cf: {
        cacheEverything: true,
        cacheTtl: CACHE_TTL_SECONDS,
      },
    });
  } catch {
    return jsonResponse(
      { error: "Unable to reach release feed.", releases_url: releasesUrl },
      502,
      "no-store"
    );
  }

  if (upstream.status === 404) {
    return jsonResponse(
      { error: "No release published yet.", releases_url: releasesUrl },
      404,
      "public, max-age=60"
    );
  }

  if (!upstream.ok) {
    return jsonResponse(
      { error: "Upstream release feed returned an error.", releases_url: releasesUrl },
      502,
      "no-store"
    );
  }

  let manifest;
  try {
    manifest = await upstream.json();
  } catch {
    return jsonResponse(
      { error: "Invalid release manifest format.", releases_url: releasesUrl },
      502,
      "no-store"
    );
  }

  if (!manifest || manifest.schema !== 1 || typeof manifest.version !== "string") {
    return jsonResponse(
      { error: "Unsupported release manifest schema.", releases_url: releasesUrl },
      502,
      "no-store"
    );
  }

  const response = jsonResponse(
    manifest,
    200,
    `public, max-age=${CACHE_TTL_SECONDS}, s-maxage=${CACHE_TTL_SECONDS}`
  );
  if (request.method === "GET") {
    context.waitUntil(cache.put(cacheKey, response.clone()));
  }
  return response;
}
