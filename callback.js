"use strict";

// Only send results to known application callbacks.
const allowedCallbacks = ["myapp://callback", "http://127.0.0.1/"];

function readRequest(search) {
  const params = new URLSearchParams(search);
  const preview = !params.has("redirect_uri");
  const uri = preview ? allowedCallbacks[0] : params.get("redirect_uri");
  if (params.getAll("redirect_uri").length > 1 || !allowedCallbacks.includes(uri)) {
    throw new Error("redirect_uri không nằm trong danh sách cho phép.");
  }
  return { uri, preview, state: params.get("state") };
}

function buildCallback(request, outcome, code) {
  const url = new URL(request.uri);
  if (outcome === "success") {
    url.searchParams.set("code", code.trim() || "MOCK_CODE_123456");
  } else {
    url.searchParams.set("error", outcome === "cancel" ? "access_denied" : "server_error");
  }
  if (request.state !== null) url.searchParams.set("state", request.state);
  return url.href;
}

if (typeof module !== "undefined") module.exports = { readRequest, buildCallback };
