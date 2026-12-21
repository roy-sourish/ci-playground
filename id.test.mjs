import test from "node:test";
import assert from "node:assert/strict";
import { makeId } from "./id.mjs";

test("id has 8 characters", () => {
  assert.equal(makeId().length, 8);
});