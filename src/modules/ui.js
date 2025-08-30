import { $, h, on, formatMoney, toYMD, clearForm, fillForm } from "../../utils/helpers.js";

const els = {
  form: $("#bookForm"),
  submitBtn: $("#submitButton") || $("#createButton") || $("button[type='submit']"),
  cancelBtn: $("#cancelButton"),
  tableBody: $("#bookTableBody"),
  errors: {
    title: $("#error-title"),
    author: $("#error-author"),
    isbn: $("#error-isbn"),
    price: $("#error-price"),
    publishDate: $("#error-publishDate"),
    publisher: $("#error-publisher")
  },
  bannerMsg: $("#bannerMsg")
};

let editState = { editingId: null };

function renderRow(book) {
  const tr = h("tr", { dataset: { id: book.id } },
    h("td", {}, book.id ?? ""),
    h("td", {}, book.title ?? ""),
    h("td", {}, book.author ?? ""),
    h("td", {}, book.isbn ?? ""),
    h("td", {}, formatMoney(book.price)),
    h("td", {}, toYMD(book.publishDate)),
    h("td", {}, book.publisher ?? ""),
    h("td", {},
      h("button", { className: "btn btn-sm btn-edit", dataset: { id: book.id } }, "수정"),
      " ",
      h("button", { className: "btn btn-sm btn-danger btn-delete", dataset: { id: book.id } }, "삭제")
    )
  );
  return tr;
}

export function renderTable(books = []) {
  els.tableBody.innerHTML = "";
  books.forEach(b => els.tableBody.append(renderRow(b)));
}

export function showErrors(errors = {}) {
  Object.values(els.errors).forEach(el => el && (el.textContent = ""));
  for (const [field, msg] of Object.entries(errors)) {
    const box = els.errors[field];
    if (box) box.textContent = msg;
  }
}

export function clearErrors() {
  Object.values(els.errors).forEach(el => el && (el.textContent = ""));
}

export function enterEditMode(book) {
  editState.editingId = book.id;
  fillForm(els.form, {
    title: book.title,
    author: book.author,
    isbn: book.isbn,
    price: book.price,
    publishDate: toYMD(book.publishDate),
    publisher: book.publisher ?? ""
  });
  if (els.submitBtn) els.submitBtn.textContent = "수정 완료";
  if (els.bannerMsg) els.bannerMsg.textContent = `수정 모드: #${book.id} (${book.title})`;
}

export function exitEditMode() {
  editState.editingId = null;
  clearForm(els.form);
  if (els.submitBtn) els.submitBtn.textContent = "등록";
  if (els.bannerMsg) els.bannerMsg.textContent = "";
}

export function getEditingId() {
  return editState.editingId;
}

export function bindTableEvents({ onEdit, onDelete }) {
  on(els.tableBody, "click", ".btn-edit", (e, btn) => onEdit?.(btn.dataset.id));
  on(els.tableBody, "click", ".btn-delete", (e, btn) => onDelete?.(btn.dataset.id));
}

export function getFormEl() {
  return els.form;
}