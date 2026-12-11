/* eslint-disable @typescript-eslint/no-require-imports -- static staged Docker safety regression */
"use strict";
const test=require("node:test");
const assert=require("node:assert/strict");
const {readFileSync}=require("node:fs");
const {resolve}=require("node:path");
const read=p=>readFileSync(resolve(__dirname,"..",p),"utf8");

test("no production credentials or uploaded images are included in the Docker image build",()=>{
  const dockerfile=read("infra/photo-scanner/Dockerfile.storage-probe");
  const ignore=read("infra/photo-scanner/Dockerfile.storage-probe.dockerignore");
  assert.match(ignore,/^\*\*/m);
  assert.match(ignore,/!package\.json/);
  assert.match(ignore,/!scripts\/photo-dev-storage-smoke\.cjs/);
  assert.doesNotMatch(ignore,/!\.private/);
  assert.match(dockerfile,/COPY scripts\/photo-dev-storage-smoke\.cjs/);
  assert.match(dockerfile,/USER node/);
  assert.doesNotMatch(dockerfile,/ARG CTG_CONTRIBUTE|ENV CTG_CONTRIBUTE|COPY \.private/);
});
test("development-only probe is separate from network-isolated ClamAV and has no ports",()=>{
  const compose=read("infra/photo-scanner/compose.storage-smoke.yml");
  const clamd=read("infra/photo-scanner/compose.smoke.yml");
  assert.match(compose,/wkgyajmdxygnbfwxdgrz\.supabase\.co/);
  assert.doesNotMatch(compose,/uvyojkqnuaxxellhomsp/);
  assert.match(compose,/CTG_PHOTO_UPLOADS_ENABLED: "0"/);
  assert.match(compose,/CTG_PHOTO_LAUNCH_READY: "0"/);
  assert.match(compose,/CTG_CLAMD_SOCKET: \/clamav\/clamd\.sock/);
  assert.match(compose,/file: \.\.\/\.\.\/\.private\/photo-smoke-dev-key\.txt/);
  assert.match(compose,/CTG_CONTRIBUTE_DB_SECRET_FILE: \/run\/secrets\/ctg_dev_key/);
  assert.match(compose,/read_only: true/);
  assert.match(compose,/ports: \[\]/);
  assert.match(clamd,/clamd:[\s\S]*?network_mode: none/);
  assert.doesNotMatch(compose,/CTG_CONTRIBUTE_DB_SECRET_KEY:|CTG_CONTRIBUTE_DB_SECRET_KEY\$/);
});
test("one-time interactive runner destroys credentials and does not leak keys to Git",()=>{
  const script=read("scripts/run-photo-dev-storage-smoke.sh");
  const ignore=read(".gitignore");
  assert.match(script,/read -r -s -p "Development Supabase key: "/);
  assert.match(script,/umask 077/);
  assert.match(script,/chmod 600 "\$secret_file"/);
  assert.match(script,/trap cleanup EXIT/);
  assert.match(script,/rm -f "\$secret_file"/);
  assert.match(script,/unset dev_key/);
  assert.doesNotMatch(script,/echo "\$dev_key"|set -x|curl.*secret/);
  assert.match(ignore,/^\/\.private\/$/m);
});
test("Storage verification additionally requires actual launch settings paused in dev DB",()=>{
  const source=read("scripts/photo-dev-storage-smoke.cjs");
  assert.match(source,/from\("ctg_photo_launch_settings"\)/);
  assert.match(source,/settings\.mode!=="controlled"/);
  assert.match(source,/settings\.paused!==true/);
  assert.match(source,/resolveDevSecret\(/);
  assert.match(source,/CTG_CONTRIBUTE_DB_SECRET_FILE/);
  assert.doesNotMatch(source,/getPublicUrl\(/);
  assert.doesNotMatch(source,/createSignedUrl\(/);
});
