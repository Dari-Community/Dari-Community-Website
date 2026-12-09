// Builds a stable browser fingerprint (same in normal and private windows)
// plus a random token kept in localStorage. Both are sent with a vote.

async function sha256(text: string) {
  const data = new TextEncoder().encode(text);
  const digest = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

function canvasSignature() {
  try {
    const canvas = document.createElement("canvas");
    canvas.width = 240;
    canvas.height = 60;
    const ctx = canvas.getContext("2d");
    if (!ctx) return "no-canvas";
    ctx.textBaseline = "top";
    ctx.font = "16px Arial";
    ctx.fillStyle = "#075BFF";
    ctx.fillRect(10, 10, 100, 30);
    ctx.fillStyle = "#00D9FF";
    ctx.fillText("Dari Community دری ✓", 4, 20);
    return canvas.toDataURL();
  } catch {
    return "canvas-blocked";
  }
}

function webglSignature() {
  try {
    const gl = document.createElement("canvas").getContext("webgl");
    const info = gl?.getExtension("WEBGL_debug_renderer_info");
    return info && gl ? `${gl.getParameter(info.UNMASKED_VENDOR_WEBGL)}|${gl.getParameter(info.UNMASKED_RENDERER_WEBGL)}` : "no-webgl";
  } catch {
    return "webgl-blocked";
  }
}

export async function getFingerprint() {
  const parts = [
    navigator.userAgent,
    navigator.language,
    navigator.languages?.join(","),
    navigator.hardwareConcurrency,
    (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
    navigator.maxTouchPoints,
    screen.width,
    screen.height,
    screen.colorDepth,
    window.devicePixelRatio,
    Intl.DateTimeFormat().resolvedOptions().timeZone,
    canvasSignature(),
    webglSignature(),
  ];
  return sha256(parts.join("||"));
}

export function getLocalToken() {
  const KEY = "dc_vote_token";
  let token = localStorage.getItem(KEY);
  if (!token) {
    token = crypto.randomUUID();
    localStorage.setItem(KEY, token);
  }
  return token;
}
