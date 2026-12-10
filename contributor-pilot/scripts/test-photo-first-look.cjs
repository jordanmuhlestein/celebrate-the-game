/* eslint-disable @typescript-eslint/no-require-imports -- Isolated TypeScript route rehearsal. */
"use strict";

const assert = require("node:assert/strict");
const {createHash} = require("node:crypto");
const fs = require("node:fs");
const Module = require("node:module");
const path = require("node:path");
const test = require("node:test");
const sharp = require("sharp");
const ts = require("typescript");
const {NextRequest} = require("next/server");

test("first look authorizes the reviewer, serves only a bound synthetic derivative, and holds it", async () => {
  const photoId = "01111111-1111-4111-8111-111111111111";
  const origin = "https://preview.example.invalid";
  const webp = await sharp({
    create: {width: 8, height: 8, channels: 3, background: "#00675b"},
  }).webp().toBuffer();
  const candidate = {
    preview_path: "safe/" + photoId + "/fixture.webp",
    preview_sha256: createHash("sha256").update(webp).digest("hex"),
  };
  let held = false;
  let holdDuringDownload = false;
  const query = {
    select() { return this; },
    eq() { return this; },
    async maybeSingle() { return {data: held ? null : candidate}; },
  };
  const db = {
    from(name) { assert.equal(name, "ctg_photo_first_look_pending"); return query; },
    storage: {from(bucket) {
      assert.equal(bucket, "ctg-fan-photo-safe-previews");
      return {async download(file) {
        assert.equal(file, candidate.preview_path);
        if (holdDuringDownload) held = true;
        return {data: new Blob([webp], {type: "image/webp"})};
      }};
    }},
    async rpc(name, args) {
      assert.equal(name, "ctg_photo_first_look_decide");
      assert.deepEqual(args, {p_photo_id: photoId, p_reviewer: "founder", p_action: "hold"});
      held = true;
      return {data: true};
    },
  };
  class PublicError extends Error {
    constructor(statusCode, message) { super(message); this.statusCode = statusCode; }
  }
  const server = {
    noStore: {"Cache-Control": "private, no-store"}, PublicError,
    async requireFounder(req) {
      if (req.headers.get("authorization") !== "Bearer founder") throw new PublicError(403, "Forbidden");
      return {id: "founder"};
    },
    assertSameOrigin(req) {
      if (req.headers.get("origin") !== origin) throw new PublicError(403, "Forbidden");
    },
    serviceClient: () => db,
    responseError: error => new Response(null, {status: error.statusCode ?? 500}),
  };
  const filename = path.resolve(__dirname, "../app/api/editor/photo-first-look/route.ts");
  const source = ts.transpileModule(fs.readFileSync(filename, "utf8"), {
    compilerOptions: {module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022},
  }).outputText;
  const route = new Module(filename, module);
  route.require = name => name.endsWith("/lib/server") ? server : require(name);
  route._compile(source, filename);

  const request = (founder = true) => new NextRequest(origin + "/api/editor/photo-first-look?photoId=" + photoId,
    {headers: {Authorization: founder ? "Bearer founder" : "Bearer ordinary"}});
  const previous = [process.env.CTG_PHOTO_FIRST_LOOK_STAGING, process.env.VERCEL_ENV];
  try {
    process.env.CTG_PHOTO_FIRST_LOOK_STAGING = "1";
    process.env.VERCEL_ENV = "production";
    assert.equal((await route.exports.GET(request())).status, 503);
    process.env.VERCEL_ENV = "preview";
    assert.equal((await route.exports.GET(request(false))).status, 403);
    const response = await route.exports.GET(request());
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "private, no-store");
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), webp);

    holdDuringDownload = true;
    assert.equal((await route.exports.GET(request())).status, 404);
    held = false;
    holdDuringDownload = false;
    const result = await route.exports.POST(new NextRequest(origin + "/api/editor/photo-first-look", {
      method: "POST", headers: {Authorization: "Bearer founder", Origin: origin},
      body: JSON.stringify({photoId, action: "hold"}),
    }));
    assert.equal(result.status, 200);
    assert.equal((await route.exports.GET(request())).status, 404);
  } finally {
    for (const [index, key] of ["CTG_PHOTO_FIRST_LOOK_STAGING", "VERCEL_ENV"].entries()) {
      if (previous[index] === undefined) delete process.env[key];
      else process.env[key] = previous[index];
    }
  }
});
