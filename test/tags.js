/* eslint-env node, mocha */
const assert = require("assert");
const { parseTag, hasTag } = require("../src/utils/tags");

describe("title tags", () => {
  it("accepts a bare name or a quoted hashtag", () => {
    assert.strictEqual(parseTag("work"), "#work");
    assert.strictEqual(parseTag(" #café "), "#café");
  });

  it("rejects empty and multi-word tags", () => {
    for (const value of ["", "#", "##team", "two words"]) {
      assert.throws(() => parseTag(value), /single tag/);
    }
  });

  it("matches a complete tag regardless of case or position", () => {
    assert(hasTag("#Home Plan the day #Work", "#work"));
    assert(hasTag("#Home Plan the day #Work", "#home"));
    assert(!hasTag("Work on #workshop", "#work"));
    assert(!hasTag("See issue#123", "#123"));
  });
});
