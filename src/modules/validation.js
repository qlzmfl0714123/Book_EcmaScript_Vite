export function validateBook(book) {
  const errors = {};
  const req = (v) => v != null && String(v).trim() !== "";

  if (!req(book.title)) errors.title = "제목을 입력하세요.";
  if (!req(book.author)) errors.author = "저자를 입력하세요.";

  if (!req(book.isbn)) errors.isbn = "ISBN을 입력하세요.";
  else if (!/^(\d{10}|\d{13}|[0-9\-]{10,17})$/.test(book.isbn))
    errors.isbn = "ISBN 형식이 올바르지 않습니다.";

  if (book.price == null || book.price === "")
    errors.price = "가격을 입력하세요.";
  else if (Number.isNaN(Number(book.price)) || Number(book.price) < 0)
    errors.price = "가격은 0 이상의 숫자여야 합니다.";

  if (!req(book.publishDate)) errors.publishDate = "출판일을 입력하세요.";
  else if (Number.isNaN(new Date(book.publishDate).getTime()))
    errors.publishDate = "출판일 형식이 올바르지 않습니다.";

  return { valid: Object.keys(errors).length === 0, errors };
}