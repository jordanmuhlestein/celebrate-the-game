/* eslint-disable @typescript-eslint/no-require-imports */
const assert = require("node:assert/strict");
const test = require("node:test");
const athletic = require("../lib/verifiedAthleticColorPalettes.json");
const established = require("../lib/verifiedSchoolColorPalettes.json");

const supportingClasses = new Set([
  "identity-support", "uniform-neutral", "sport-specific-identity",
  "alternate", "throwback", "special-event",
]);

for (const [slug, row] of Object.entries(athletic)) {
  test(`${slug} has traceable athletics evidence and renderable swatches`, () => {
    assert.ok(Object.hasOwn(established, slug), "unknown school slug");
    assert.ok(row.context.trim() && row.note.trim());
    assert.match(row.checkedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.equal(new Date(row.checkedOn).toISOString().slice(0, 10), row.checkedOn);
    assert.equal(row.primary.length, 2);
    assert.ok(row.useSources.length && row.digitalSources.length);
    for (const source of [...row.useSources, ...row.digitalSources, ...row.supportingSources]) {
      assert.equal(new URL(source.href).protocol, "https:");
      assert.ok(source.title.trim());
    }
    const swatches = [...row.primary, ...row.additional];
    assert.equal(new Set(swatches.map(({ hex }) => hex)).size, swatches.length);
    assert.equal(new Set(swatches.map(({ name }) => name.toLowerCase())).size, swatches.length);
    for (const swatch of swatches) {
      assert.ok(swatch.name.trim());
      assert.match(swatch.hex, /^#[A-F0-9]{6}$/);
    }
    for (const swatch of row.primary) assert.equal(swatch.classification, "primary");
    for (const swatch of row.additional) assert.ok(supportingClasses.has(swatch.classification));
  });
}
