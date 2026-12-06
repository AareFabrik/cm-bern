/* eslint-disable @typescript-eslint/no-require-imports -- plain CommonJS entry point, run by node directly */
// Starts the Next.js standalone server with a longer request timeout.
//
// Node's HTTP servers cut off any request that takes longer than `requestTimeout` (default 5 min)
// to arrive in full. Next's standalone server.js never changes it, so a 200 MB video over a slow
// mobile connection would be aborted. Next creates its server with http.createServer, so we patch
// that to set a longer timeout before loading server.js.

const http = require("node:http");
const https = require("node:https");

const REQUEST_TIMEOUT_MS = 30 * 60 * 1000;

for (const mod of [http, https]) {
  const create = mod.createServer;
  mod.createServer = function createServer(...args) {
    const server = create.apply(this, args);
    server.requestTimeout = REQUEST_TIMEOUT_MS;
    return server;
  };
}

require("./server.js");
