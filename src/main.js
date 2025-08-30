import { formToObject, $ } from "../utils/helpers.js";
import { BookAPI } from "./modules/api.js";
import { validateBook } from "./modules/validation.js";
import {
  renderTable,
  showErrors,
  clearErrors,
  enterEditMode,
  exitEditMode,
  bindTableEvents,
  getEditingId,
  getFormEl
} from "./modules/ui.js";

async function loadBooks() {
  try {
    const books = await BookAPI.list();
    renderTable(books);
  } catch (err) {
    console.error(err);
    alert(`도서 목록을 불러오지 못했습니다.\n${err.message || err}`);
  }
}

async function handleEdit(id) {
  try {
    const book = await BookAPI.get(id);
    enterEditMode(book);
  } catch (err) {
    console.error(err);
    alert(`도서 상세 조회 실패 (#${id})\n${err.message || err}`);
  }
}

async function handleDelete(id) {
  if (!confirm(`정말 삭제하시겠습니까? (#${id})`)) return;
  try {
    await BookAPI.remove(id);
    await loadBooks();
  } catch (err) {
    console.error(err);
    alert(`삭제 실패 (#${id})\n${err.message || err}`);
  }
}

function initForm() {
  const form = getFormEl();
  const cancelBtn = $("#cancelButton");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    clearErrors();

    const payload = formToObject(form);
    const { valid, errors } = validateBook(payload);
    if (!valid) {
      showErrors(errors);
      return;
    }

    try {
      const editingId = getEditingId();
      if (editingId) {
        await BookAPI.update(editingId, payload);
        exitEditMode();
      } else {
        await BookAPI.create(payload);
      }
      await loadBooks();
      form.reset();
    } catch (err) {
      console.error(err);
      const serverMsg = err?.details?.message || err.message || "요청 실패";
      alert(serverMsg);
    }
  });

  if (cancelBtn) {
    cancelBtn.addEventListener("click", (e) => {
      e.preventDefault();
      exitEditMode();
      clearErrors();
    });
  }
}

function initTable() {
  bindTableEvents({
    onEdit: handleEdit,
    onDelete: handleDelete,
  });
}

async function bootstrap() {
  initForm();
  initTable();
  await loadBooks();
}

bootstrap();