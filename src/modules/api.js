const DEFAULT_BASE = "http://localhost:8080";
const API_PREFIX = "/api/books";

// Vite .env 에서 VITE_API_BASE 설정 가능 (없으면 8080 사용)
const BASE_URL = (import.meta.env?.VITE_API_BASE || DEFAULT_BASE) + API_PREFIX;

async function request(path = "", options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    let err;
    try { err = JSON.parse(text); } catch { err = { message: text || res.statusText }; }
    throw Object.assign(new Error(err.message || "Request failed"), {
      status: res.status,
      details: err,
    });
  }
  if (res.status === 204) return null; // No Content
  return res.json();
}

export const BookAPI = {
  list() { return request(""); },
  get(id) { return request(`/${encodeURIComponent(id)}`); },
  create(payload) { return request("", { method: "POST", body: JSON.stringify(payload) }); },
  update(id, payload) { return request(`/${encodeURIComponent(id)}`, { method: "PUT", body: JSON.stringify(payload) }); },
  remove(id) { return request(`/${encodeURIComponent(id)}`, { method: "DELETE" }); },
  getByIsbn(isbn) { return request(`/isbn/${encodeURIComponent(isbn)}`); }, // 백엔드에 있으면 사용
};