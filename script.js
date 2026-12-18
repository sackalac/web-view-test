"use strict";

const form = document.querySelector("form");
const password = document.getElementById("pass");
const show = document.getElementById("show");
const statusLabel = document.getElementById("status");
const target = document.getElementById("target");

show.addEventListener("click", () => {
  const hidden = password.type === "password";
  password.type = hidden ? "text" : "password";
  show.textContent = hidden ? "Ẩn" : "Hiện";
});

function setup(request) {
  statusLabel.textContent = request.preview ? "Xem trước · Không chuyển trang" : "Kiểm tra địa chỉ trước khi tiếp tục";
  target.textContent = request.uri;
  if (!request.preview) form.before(statusLabel.parentElement);

  function finish(outcome) {
    const url = buildCallback(request, outcome, document.getElementById("code").value);
    statusLabel.textContent = request.preview ? "Kết quả xem trước" : "URL trả về";
    target.textContent = url;
    if (request.preview) target.scrollIntoView({ block: "nearest" });
    else window.location.assign(url);
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    finish("success");
  });
  document.getElementById("fail").addEventListener("click", () => finish("fail"));
  document.getElementById("cancel").addEventListener("click", () => finish("cancel"));
  document.getElementById("submit").disabled = false;
}

try {
  setup(readRequest(window.location.search));
} catch (error) {
  form.hidden = true;
  statusLabel.parentElement.classList.add("error");
  statusLabel.textContent = error.message;
}
