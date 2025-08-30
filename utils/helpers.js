export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  Object.entries(props || {}).forEach(([k, v]) => {
    if (k === "dataset" && v && typeof v === "object") {
      Object.entries(v).forEach(([dk, dv]) => (el.dataset[dk] = dv));
    } else if (k in el) {
      el[k] = v;
    } else {
      el.setAttribute(k, v);
    }
  });
  for (const child of children) {
    if (child == null) continue;
    if (Array.isArray(child)) child.forEach(c => el.append(c));
    else if (child instanceof Node) el.append(child);
    else el.append(document.createTextNode(String(child)));
  }
  return el;
}

export function formatMoney(n) {
  if (n == null || n === "") return "";
  const num = Number(n);
  if (Number.isNaN(num)) return String(n);
  return num.toLocaleString("ko-KR");
}

export function toYMD(d) {
  if (!d) return "";
  const date = d instanceof Date ? d : new Date(d);
  if (Number.isNaN(date.getTime())) return "";
  const yyyy = String(date.getFullYear());
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const dd = String(date.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function formToObject(form) {
  const data = new FormData(form);
  const obj = {};
  for (const [k, v] of data.entries()) obj[k] = v.trim ? v.trim() : v;
  if ("price" in obj && obj.price !== "") obj.price = Number(obj.price);
  return obj;
}

export function fillForm(form, values) {
  if (!form || !values) return;
  Object.entries(values).forEach(([k, v]) => {
    const field = form.elements.namedItem(k);
    if (!field) return;
    if (field.type === "date") field.value = toYMD(v);
    else field.value = v ?? "";
  });
}

export function clearForm(form) {
  if (form) form.reset();
}

export function debounce(fn, wait = 300) {
  let t;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), wait);
  };
}

export function on(el, event, selector, handler) {
  el.addEventListener(event, (e) => {
    const target = e.target.closest(selector);
    if (target && el.contains(target)) handler(e, target);
  });
}