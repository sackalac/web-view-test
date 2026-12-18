"use strict";

function readRequest(search) {
  const params = new URLSearchParams(search);
  const callbacks = params.getAll("redirect_uri");
  if (callbacks.length > 1) throw new Error("Chỉ truyền một redirect_uri.");

  const preview = callbacks.length === 0;
  let url;
  try {
    url = new URL(preview ? "myapp://callback" : callbacks[0]);
  } catch {
    throw new Error("redirect_uri cần là URL đầy đủ, ví dụ https://example.org/callback hoặc myapp://callback.");
  }

  // Accept arbitrary web hosts and app schemes, excluding executable and local resources.
  const blocked = ["javascript:", "vbscript:", "file:", "data:", "blob:", "about:",
    "content:", "intent:", "filesystem:", "chrome:", "resource:", "view-source:"];
  if (blocked.includes(url.protocol) || url.username || url.password ||
      !url.href.slice(url.protocol.length).startsWith("/")) {
    throw new Error("redirect_uri cần là URL HTTP, HTTPS hoặc deep link dạng myapp://callback hay myapp:/callback.");
  }
  return { uri: url.href, preview, state: params.get("state") };
}

function buildCallback(request, outcome, code) {
  const url = new URL(request.uri);
  url.searchParams.delete("code");
  url.searchParams.delete("error");
  if (outcome === "success") {
    url.searchParams.set("code", code.trim() || "MOCK_CODE_123456");
  } else {
    url.searchParams.set("error", outcome === "cancel" ? "access_denied" : "server_error");
  }
  if (request.state !== null) url.searchParams.set("state", request.state);
  return url.href;
}

if (typeof module !== "undefined") module.exports = { readRequest, buildCallback };
