function quick() {
  return (
    '<div class=box><h2>◷ &nbsp; Timed practice</h2><p>Try a random mix from the bank.</p><div class="row wrap">' +
    [5, 10, 15]
      .map((n) =>
        btn(n + " min", "mins=" + n + ";go(0)", n == mins ? "on" : ""),
      )
      .join("") +
    "</div><br>" +
    btn(
      "Start " + (mins / 5) * 3 + " questions &nbsp; →",
      "timed()",
      "full primary",
    ) +
    "</div>"
  );
}
function timed() {
  let n = mins / 5;
  start(
    shuffle([
      ...shuffle(all.slice(0, 100)).slice(0, n * 2),
      ...shuffle(all.slice(100)).slice(0, n),
    ]),
    mins,
  );
}
function go(j) {
  tab = j;
  let d = done(all),
    m = miss().length,
    next = all.find((i) => progress[i] == null) ?? miss()[0] ?? 0;
  if (j == 0)
    show(
      `<div class=hero>${art()}<section><small>Final exam &nbsp; / &nbsp; 8 January 2027</small><h1>Computer Organization</h1><p>13 lectures &nbsp; · &nbsp; 200 practice questions &nbsp; · &nbsp; 120-minute final</p><div class="row wrap">${btn(session ? "Resume session &nbsp; →" : d ? "Continue studying &nbsp; →" : "Start studying &nbsp; →", session ? "question()" : "lesson(" + L(next) + ")", "primary")}${btn("Take mock exam", "go(3)", "ghost")}</div></section></div><div class=grid><section><h2>Study by lecture</h2><div class="box list">${lessons
        .map(([title], k) => {
          let n = k + 1,
            a = group(n);
          return btn(
            "<i>" +
              String(n).padStart(2, "0") +
              "</i><span class=grow>" +
              title +
              "<span class=sub>Lecture " +
              n +
              (n == 2 ? " & 2b" : "") +
              " &nbsp; · &nbsp; " +
              a.length +
              " questions</span></span><span class=sub>" +
              done(a) +
              " / " +
              a.length +
              "</span> &nbsp; ›",
            "lesson(" + n + ")",
            "row lesson",
          );
        })
        .join(
          "",
        )}</div></section><aside><div class=box><h2>Your progress</h2><div class=row><span class="num grow">` +
        Math.round(d / 2) +
        "%</span><span class=sub>" +
        d +
        " of 200 attempted</span></div>" +
        bar(d / 2) +
        "<div class=row><span class=grow>✓ " +
        (d - m) +
        " correct</span>" +
        btn(m + " to review", "go(4)") +
        "</div></div>" +
        quick() +
        "<div class=box><h2>Calculation practice</h2><p>Calculations carry 40 marks. Start with place values, then try signed numbers and timing.</p>" +
        btn("Practice calculations", "bank(2)") +
        "</div></aside></div>",
    );
  else if (j == 1) bank();
  else if (j == 2)
    show(
      "<h1>Formula sheet</h1>" +
        lessons
          .map(
            ([t, p, f, e], k) =>
              "<div class=box><small>Lecture " +
              (k + 1) +
              "</small><h2>" +
              t +
              "</h2><b>" +
              f +
              "</b><details><summary>See an example</summary>" +
              e +
              "</details>" +
              btn("Study lecture", "lesson(" + (k + 1) + ")") +
              "</div>",
          )
          .join(""),
    );
  else if (j == 3)
    show(
      "<h1>Mock exam</h1><p>Closed book · 120 minutes · 100 marks. Answers stay hidden until submission. Mark written work against the guide.</p><div class=box><small>Latest exam format</small><h2>20-question simulation</h2><p>10 multiple choice × 2 marks<br>4 short answers × 5 marks<br>4 calculations × 10 marks<br>2 practical tasks × 10 marks</p>" +
        btn(
          "Start randomized final",
          "start([10,4,4,2].flatMap((n,k)=>shuffle(all.filter(i=>type(i)==k)).slice(0,n)),120)",
          "primary",
        ) +
        "</div><div class=box><small>Original course PDF</small><h2>35-question mock</h2><p>20 multiple choice, 5 short answers, 6 calculations and 4 practical tasks.</p>" +
        btn("Start original mock", "start(mock,120)") +
        "</div>",
    );
  else
    show(
      "<h1>Review</h1><p>" +
        m +
        " practice questions to revisit. Progress is saved in this browser.</p>" +
        (session ? btn("Resume session", "question()", "primary") : "") +
        (m
          ? btn("Retry missed questions", "start(miss())") + rows(miss())
          : "<p>Missed bank questions will appear here.</p>") +
        backupControls() +
        "<h2>Recent sessions</h2>" +
        JSON.parse(localStorage.historyBits || "[]")
          .map((x) => "<p>" + esc(x) + "</p>")
          .join(""),
    );
}
