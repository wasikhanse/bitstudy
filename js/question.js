function question() {
  let s = session,
    { a, j, ans, grades, min, submitted } = s,
    i = a[j],
    q = Q[i],
    mc = q.length > 1,
    open = submitted || grades[i] != null || s.revealed === i,
    exam = min && !submitted,
    g = grades[i],
    v = ans[i] || "",
    last = j === a.length - 1;
  show(`<div class=narrow><div class=row>${btn("‹ Overview", "go(0)")}<b class=grow>${j + 1} of ${a.length}</b><span id=clock class=clock></span></div>${bar((100 * (j + 1)) / a.length)}<div class=box><small>${min == 120 ? "Mock " + (j + 1) : i < 200 ? "Q" + i + " · Lecture " + L(i) : "Mock"} · ${types[type(i)]}</small><p></p><div class=question>${esc(q[0].replace(/ \n/g, " "))}</div>${[102, 132, 133, 156, 162, 168, 176, 199, 209].includes(i) ? '<img alt="Question diagram" src="assets/diagrams/' + i + '.png">' : ""}<br>${
    mc
      ? q
          .slice(1)
          .map(
            (o, k) =>
              '<button class="full choice ' +
              (v == letters[k] ? "on" : "") +
              '" ' +
              (open ? "disabled" : "") +
              ' onclick="session.ans[' +
              i +
              "]=letters[" +
              k +
              '];save();question()"><b>' +
              letters[k] +
              "</b>" +
              esc(o) +
              "</button>",
          )
          .join("")
      : '<textarea placeholder="Write your answer or steps here…" ' +
        (open ? "readonly" : "") +
        ' oninput="session.ans[' +
        i +
        ']=this.value;save()">' +
        esc(v) +
        "</textarea>"
  }
${
  open
    ? "<div class=answer><b>" +
      (g == null ? "Compare your work" : g ? "Correct" : "Needs review") +
      (mc
        ? " · Answer " +
          correct(i) +
          " — " +
          esc(q[letters.indexOf(correct(i)) + 1])
        : "") +
      "</b><ol>" +
      why[i]
        .split("→")
        .map((x) => "<li>" + esc(x) + "</li>")
        .join("") +
      "</ol>" +
      (g == null
        ? btn("Got it", "record(" + i + ",1);question()", "primary") +
          btn("Need practice", "record(" + i + ",0);question()")
        : "") +
      "</div>"
    : ""
}
<div class="row wrap">${j ? btn("Previous", "session.j--;save();question()") : ""}${!open && !exam ? btn(mc ? "Check answer" : "Reveal steps", "grade(" + i + ");question()", "primary") : ""}${exam || g != null ? btn(last ? (exam ? "Submit session" : "See results") : "Next →", last ? (exam ? "submit()" : "finish()") : "session.j++;save();question()", "primary") : ""}</div></div>${exam ? "<p>" + Object.values(ans).filter((x) => x.trim()).length + ' answered. Review before submitting.</p><div class="row wrap">' + a.map((n, k) => btn(k + 1, "session.j=" + k + ";save();question()", ans[n] ? "on" : "")).join("") + "</div>" : ""}<p class=sub>Study explanations are independently worked. Written answers are self-marked.</p></div>`);
  tick();
}
