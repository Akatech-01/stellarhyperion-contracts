import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { slice } from "../src/bytes.ts";

describe("byte slicing typed-array view boundaries", () => {
  it("slices a subarray with a nonzero byteOffset without leaking backing buffer bytes or mutating input", () => {
    const backing = new Uint8Array([0xaa, 0xbb, 0x11, 0x22, 0x33, 0x44, 0xcc, 0xdd]);
    const view = backing.subarray(2, 6); // [0x11, 0x22, 0x33, 0x44], byteOffset = 2

    const sliced = slice(view, 1, 3);
    assert.deepEqual(Array.from(sliced), [0x22, 0x33]);

    // Modifying the returned copy must not mutate the view or backing buffer
    sliced[0] = 0xff;
    assert.deepEqual(Array.from(view), [0x11, 0x22, 0x33, 0x44]);
    assert.equal(backing[3], 0x22);
  });
});
