function rows(a) {
  return (
    '<div class="box list">' +
    a
      .map((i) =>
        btn(
          "<span class=grow><span class=sub>Q" +
            i +
            " · Lecture " +
            L(i) +
            " · " +
            types[type(i)] +
            "</span>" +
            esc(Q[i][0].slice(0, 85)) +
            "…</span>" +
            (progress[i] == 1 ? "✓" : progress[i] == 0 ? "↻" : "›"),
          "start([" + i + "])",
          "row lesson",
        ),
      )
      .join("") +
    "</div>"
  );
}
function bank(k = -1) {
  tab = 1;
  show(
    '<h1>Question bank</h1><div class="row wrap"><input id=find placeholder="Search topic or number" oninput="filterBank()"><select style="width:auto" id=kind onchange="filterBank()"><option value="-1">All types</option>' +
      types
        .map(
          (x, i) =>
            '<option value="' +
            i +
            '" ' +
            (k == i ? "selected" : "") +
            ">" +
            x +
            "</option>",
        )
        .join("") +
      "</select></div><div id=results></div>",
  );
  filterBank();
}
function filterBank() {
  let v = document.getElementById("find").value.toLowerCase().trim(),
    a = all.filter(
      (i) =>
        (document.getElementById("kind").value < 0 ||
          type(i) == document.getElementById("kind").value) &&
        (!v ||
          (/^\d+$/.test(v)
            ? i == +v
            : (Q[i][0] + lessons[L(i) - 1][0]).toLowerCase().includes(v))),
    );
  document.getElementById("results").innerHTML =
    "<p>" + a.length + " questions</p>" + rows(a);
}
let bits = 53;
function binary() {
  document.getElementById("bits").innerHTML =
    '<p>Tap a bit to switch it on or off.</p><div class="row wrap">' +
    [128, 64, 32, 16, 8, 4, 2, 1]
      .map((n) =>
        btn(
          n + "<br>" + (bits & n ? 1 : 0),
          "bits^=" + n + ";binary()",
          bits & n ? "active" : "",
        ),
      )
      .join("") +
    "</div><h3>" +
    ([128, 64, 32, 16, 8, 4, 2, 1].filter((n) => bits & n).join(" + ") || 0) +
    " = " +
    bits +
    " decimal</h3>";
}
function lesson(n) {
  let [t, p, f, e] = lessons[n - 1],
    a = group(n);
  show(
    "<div class=narrow>" +
      btn("‹ All lectures", "go(0)") +
      "<h1>" +
      t +
      "</h1><div class=box><small>Lecture " +
      n +
      "</small><h2>How it works</h2><p>" +
      p +
      "</p><div class=answer><b>" +
      f +
      "</b></div><h3>Try an example</h3><p>" +
      e +
      "</p>" +
      (n == 2 ? "<div id=bits></div>" : "") +
      btn(
        "Practice this lecture →",
        "start(group(" +
          n +
          ").sort((a,b)=>(progress[a]??-1)-(progress[b]??-1)))",
        "primary",
      ) +
      "</div>" +
      rows(a) +
      "</div>",
  );
  if (n == 2) binary();
}
