const API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:1010";

// week_0: 인증 기능 제거 → token/Authorization 헤더 제거
function baseHeaders() {
  return { "Content-Type": "application/json" };
}

export async function httpGet(path) {
  const res = await fetch(`${API_BASE}${path}`, { headers: baseHeaders() });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function httpPost(path, body) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "POST",
    headers: baseHeaders(),
    body: JSON.stringify(body ?? {}),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export async function httpDelete(path, body) {
  const res = await fetch(`${API_BASE}${path}`, {
    method: "DELETE",
    headers: baseHeaders(),
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

export { API_BASE };
