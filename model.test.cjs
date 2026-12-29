const test = require("node:test");
const assert = require("node:assert/strict");
const { faqStep, faqView } = require("./model.js");

test("visits a nested answer and returns without changing the prior path", () => {
  const branch = faqStep([], "visit");
  const answer = faqStep(branch, "entrance");
  assert.equal(faqView(answer).choices.length, 0);
  assert.deepEqual(faqStep(answer, "back"), branch);
  assert.deepEqual(branch, ["visit"]);
});
test("cross-branch or unknown choices fail", () => {
  assert.throws(() => faqStep(["visit"], "paper"));
  assert.throws(() => faqView(["constructor"]));
  assert.equal(faqView(["materials", "paper"]).label, "Can I bring paper?");
});
test("exit clears all choices until restarted", () => {
  const closed = faqStep(["materials"], "exit");
  assert.deepEqual(faqView(closed).choices, []);
  assert.throws(() => faqStep(closed, "visit"));
  assert.deepEqual(faqStep(closed, "restart"), []);
});
