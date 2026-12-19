function finish() {
  let { a, grades, min } = session,
    b = a.filter((i) => !grades[i]),
    score =
      min == 120
        ? a.reduce(
            (r, i) =>
              r +
              grades[i] *
                (a.length == 35 ? [1, 4, 6, 6] : [2, 5, 10, 10])[type(i)],
            0,
          ) + " / 100 marks"
        : a.length - b.length + " / " + a.length + " correct",
    h = JSON.parse(localStorage.historyBits || "[]");
  h.unshift(
    new Date().toLocaleDateString() +
      " · " +
      (min ? min + " min" : "Practice") +
      " · " +
      score,
  );
  localStorage.historyBits = JSON.stringify(h.slice(0, 20));
  session = null;
  save();
  show(
    "<h1>" +
      score +
      "</h1>" +
      btn("Overview", "go(0)") +
      (b.length
        ? btn("Retry missed questions", "start([" + b + "])", "primary") +
          rows(b)
        : "<h2>All correct!</h2>"),
  );
}
