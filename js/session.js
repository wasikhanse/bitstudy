function start(a, min = 0) {
  if (
    session &&
    !confirm("Replace your current session? Graded progress stays saved.")
  )
    return;
  session = {
    a,
    min,
    end: min ? Date.now() + min * 60000 : 0,
    j: 0,
    ans: {},
    grades: {},
    submitted: false,
  };
  save();
  question();
}
function record(i, g) {
  session.grades[i] = g;
  if (i < 200) progress[i] = g;
  save();
}
function grade(i) {
  if (Q[i].length > 1) record(i, +(session.ans[i] === correct(i)));
  else if (!session.ans[i]?.trim()) record(i, 0);
  else {
    session.revealed = i;
    save();
  }
}
function submit() {
  let s = session;
  s.submitted = true;
  s.a.forEach(grade);
  s.j = 0;
  save();
  question();
}
function tick() {
  let s = session;
  if (!s?.min || s.submitted) return;
  let t = Math.ceil((s.end - Date.now()) / 1000);
  if (t <= 0) return submit();
  let c = document.getElementById("clock");
  if (c)
    c.textContent = Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
}
