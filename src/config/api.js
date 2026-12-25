const rawApiUrl = (process.env.REACT_APP_API_URL || "").trim().replace(/\/+$/, "");

const isBrowser = typeof window !== "undefined";
const isLocalhost =
  isBrowser &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1");

// When served from Vercel, route requests to the Render backend through the
// same-origin /backend rewrite in vercel.json so session cookies (nearmart.sid)
// are first-party and work even when browsers block third-party cookies.
const shouldUseSameOriginProxy =
  isBrowser &&
  !isLocalhost &&
  window.location.hostname.endsWith(".vercel.app") &&
  (!rawApiUrl || rawApiUrl.includes("onrender.com"));

const API_URL = shouldUseSameOriginProxy
  ? "/backend"
  : rawApiUrl || (isLocalhost ? "http://localhost:5000" : "/backend");

export default API_URL;
