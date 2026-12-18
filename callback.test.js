"use strict";

const assert = require("node:assert/strict");
const { readRequest, buildCallback } = require("./callback");

const preview = readRequest("");
assert.equal(preview.preview, true);
assert.equal(buildCallback(preview, "success", ""), "myapp://callback?code=MOCK_CODE_123456");

const app = readRequest("?redirect_uri=myapp%3A%2F%2Fcallback&state=x%2By%26z");
assert.equal(app.preview, false);
assert.equal(buildCallback(app, "success", "a&b=c"), "myapp://callback?code=a%26b%3Dc&state=x%2By%26z");
assert.equal(buildCallback(app, "cancel"), "myapp://callback?error=access_denied&state=x%2By%26z");
assert.equal(buildCallback(app, "fail"), "myapp://callback?error=server_error&state=x%2By%26z");

const local = readRequest("?redirect_uri=http%3A%2F%2F127.0.0.1%2F");
assert.equal(buildCallback(local, "success", "test"), "http://127.0.0.1/?code=test");

for (const uri of ["https://example.org/oauth/cb", "http://localhost:8181/done",
  "myapp://callback.evil", "com.example.mobile:/oauth/callback", "demo+app://auth/done"]) {
  const request = readRequest("?redirect_uri=" + encodeURIComponent(uri));
  assert.equal(request.preview, false);
  assert.equal(buildCallback(request, "success", "123"), uri + "?code=123");
}

const existing = readRequest("?redirect_uri=" +
  encodeURIComponent("https://example.org/cb?lang=vi&code=old&error=old#done") + "&state=ok");
assert.equal(buildCallback(existing, "success", "new"), "https://example.org/cb?lang=vi&code=new&state=ok#done");
assert.equal(buildCallback(existing, "cancel"), "https://example.org/cb?lang=vi&error=access_denied&state=ok#done");

for (const uri of ["", "/relative", "javascript:alert(1)", "JaVaScRiPt://test", "data:text/html,abc",
  "file:///test", "intent://test", "http://127.0.0.1@evil.example/", "myapp://callback&redirect_uri=myapp://callback"]) {
  assert.throws(() => readRequest("?redirect_uri=" + uri), /redirect_uri/);
}
console.log("Callback tests passed");
