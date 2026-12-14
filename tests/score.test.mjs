import test from "node:test";
import assert from "node:assert/strict";
import { average, parseTranscript, toCsv, weightedScore } from "../lib/score.mjs";

test("weighted score clamps out-of-range model output", () => {
  const c = [{ weight: 3 }, { weight: 1 }];
  assert.equal(weightedScore(c, [{ points: 2 }, { points: 0 }]), 75);
  assert.equal(weightedScore(c, [{ points: 99 }, { points: -5 }]), 75);
  assert.equal(weightedScore(c, []), 0);
});
test("average", () => { assert.equal(average([]), null); assert.equal(average([70, 81]), 76); });
test("csv neutralises formulas and escapes quotes", () => assert.equal(toCsv([["=1+1", 'a"b']]), `"'=1+1","a""b"`));
test("transcript parsing", () => assert.deepEqual(parseTranscript("WEBVTT\n1\n00:00.000 --> 00:02.000\nSam: Hello\nthere"), [{ who: "Sam", text: "Hello" }, { who: "Speaker", text: "there" }]));
