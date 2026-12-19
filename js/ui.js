const esc = (x) => String(x).replaceAll("&", "&amp;").replaceAll("<", "&lt;"),
  btn = (t, f, c = "") =>
    '<button class="' + c + '" onclick="' + f + '">' + t + "</button>",
  done = (a) => a.filter((i) => progress[i] != null).length,
  miss = () => all.filter((i) => progress[i] === 0),
  bar = (n) => '<div class=bar><div style="width:' + n + '%"></div></div>',
  shuffle = (a) => {
    const copy = a.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
function show(s) {
  document.getElementById("nav").innerHTML =
    "<strong><i>⌘</i> BitStudy</strong>" +
    ["Overview", "Questions", "Formula sheet", "Mock exam", "Review"]
      .map((t, j) => btn(t, "go(" + j + ")", tab == j ? "on" : ""))
      .join("") +
    "<i>WR</i>";
  document.getElementById("app").innerHTML = s;
  scrollTo(0, 0);
}
function art() {
  let a = "";
  for (let r of [1, -1])
    for (let k = 0; k < 10; k++) {
      let y = 90 + k * 13;
      a +=
        '<g transform="translate(245 0) scale(' +
        r +
        ' 1)" stroke="#69d9b5" fill="none" opacity=".46"><path d="M0 146 L130 ' +
        y +
        " l32 " +
        (k - 5) * 6 +
        " h" +
        (22 + (k % 4) * 24) +
        '"/><circle cx="' +
        (184 + (k % 4) * 24) +
        '" cy="' +
        (y + (k - 5) * 6) +
        '" r="3"/></g>';
    }
  for (let y of [175, 149, 121]) {
    a +=
      '<g transform="translate(245 ' +
      y +
      ')"><path d="M-121 0L0 62 121 0V13L0 78 -121 13Z" fill="#092529" stroke="#6ed6b4"/><path d="M-121 0L0 -65 121 0 0 65Z" fill="url(#g)" stroke="#a1ffe0" stroke-width="2"/>';
    for (let k = 1; k < 12; k++)
      for (let r of [-1, 1])
        a +=
          '<path stroke="#fcd28c" stroke-width="5" d="M' +
          r * k * 10 +
          " " +
          (66 - k * 5.4) +
          'v9"/>';
    a += "</g>";
  }
  return (
    '<svg viewBox="0 0 490 300"><defs><linearGradient id="g" x2="1" y2="1"><stop stop-color="#96ffdc"/><stop offset="1" stop-color="#088676"/></linearGradient></defs>' +
    a +
    '<g transform="matrix(1 .53 -1 .53 245 117)"><rect x="-44" y="-44" width="88" height="88" rx="8" fill="#103b3b" stroke="#e1fff1" stroke-width="2"/><text text-anchor="middle" y="9" fill="#bcffe3" font-size="28" font-weight="700">CPU</text></g></svg>'
  );
}
