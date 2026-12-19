const test = require("node:test");
const assert = require("node:assert/strict");
const vm = require("node:vm");
const fs = require("node:fs");
const read = (file) => fs.readFileSync(file, "utf8");
const scripts = [
  ...read("index.html").matchAll(/script defer src="([^"]+)"/g),
].map((m) => m[1]);
function app(localStorage = {}) {
  const nodes = {};
  const document = {
    getElementById(id) {
      return (nodes[id] ??= {
        value: id === "kind" ? "-1" : "",
        innerHTML: "",
      });
    },
  };
  const context = vm.createContext({
    localStorage,
    document,
    setInterval() {},
    scrollTo() {},
    confirm: () => true,
  });
  const run = (code) => vm.runInContext(code, context);
  for (const file of scripts) run(read(file));
  return { run, nodes, localStorage };
}
test("all practice items are grouped and have a guide", () => {
  const { run } = app();
  assert.equal(run("lessons.length"), 13);
  assert.equal(run("new Set(lessons.flatMap((_,i)=>group(i+1))).size"), 200);
  assert.ok(
    run(
      "Q.length===210 && Q.every((q,i)=>why[i]?.trim() && (type(i)!==0 || q[letters.indexOf(correct(i))+1]))",
    ),
  );
});
test("diagrams resolve to local files", () => {
  const { run, nodes } = app();
  let count = 0;
  for (let i = 0; i < 210; i++) {
    run("start([" + i + "])");
    const image = nodes.app.innerHTML.match(/<img .*?src="([^"]+)"/);
    if (image) {
      count++;
      assert.ok(fs.existsSync(image[1]));
    }
  }
  assert.equal(count, 9);
});
test("written solutions can be revealed and self-marked after typing", () => {
  const { run, nodes } = app();
  run("start([100]);session.ans[100]='steps';question()");
  assert.doesNotMatch(nodes.app.innerHTML, /Compare your work/);
  run("grade(100);question()");
  assert.match(nodes.app.innerHTML, /Compare your work/);
  run("record(100,1);finish()");
  assert.match(nodes.app.innerHTML, /1 \/ 1 correct/);
});
test("mock formats both total 100 marks and hide answers during tests", () => {
  for (const list of [
    "mock",
    "[10,4,4,2].flatMap((n,k)=>all.filter(i=>type(i)==k).slice(0,n))",
  ]) {
    const { run, nodes } = app();
    run("start(" + list + ",120)");
    assert.doesNotMatch(nodes.app.innerHTML, /Check answer|Reveal steps/);
    run(
      'session.a.forEach(i=>session.ans[i]=correct(i)||"steps");submit();session.a.filter(i=>type(i)>0).forEach(i=>record(i,1));finish()',
    );
    assert.match(nodes.app.innerHTML, /100 \/ 100 marks/);
  }
});
test("expired sessions submit after reload", () => {
  const { run, localStorage } = app();
  run("start([0],5);session.end=1;save()");
  assert.ok(app(localStorage).run("session.submitted && progress[0]===0"));
});
test("practice marks survive reload and invalid imports are refused", () => {
  const { run, localStorage } = app();
  run("start([0]);session.ans[0]=correct(0);grade(0);finish()");
  assert.equal(app(localStorage).run("progress[0]"), 1);
  assert.ok(run("validBackup({version:1,progress,history:[]})"));
  assert.ok(!run("validBackup({version:1,progress:{300:1},history:[]})"));
});
test("all timed practice lengths use unique questions", () => {
  const { run } = app();
  for (const m of [5, 10, 15])
    assert.equal(
      run("mins=" + m + ";timed();new Set(session.a).size"),
      (m / 5) * 3,
    );
});
