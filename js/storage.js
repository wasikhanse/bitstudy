let progress = JSON.parse(localStorage.bits || "{}"),
  mins = 10,
  session = null,
  tab = 0;
function save() {
  localStorage.bits = JSON.stringify(progress);
  localStorage.currentBits = JSON.stringify(session);
}

// Export only marks and history. Never include written answers or course material.
function backupControls() {
  return `<section class="box"><h2>Move your progress</h2>
 <p>Back up completed practice marks and recent results. Finish any open session first. Active timers and draft answers stay in this browser.</p>
 <div class="row wrap"><button onclick="downloadProgress()">Download progress</button>
 <button onclick="document.getElementById('import-file').click()">Import progress</button>
 <input hidden type="file" accept=".json" id="import-file" onchange="importProgress(this)"></div></section>`;
}
function downloadProgress() {
  const data = {
    version: 1,
    progress,
    history: JSON.parse(localStorage.historyBits || "[]"),
  };
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([JSON.stringify(data)], { type: "application/json" }),
  );
  link.download = "bitstudy-progress.json";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 2000);
}
function validBackup(data) {
  return (
    data?.version === 1 &&
    data.progress &&
    typeof data.progress === "object" &&
    !Array.isArray(data.progress) &&
    Object.entries(data.progress).every(
      ([id, g]) =>
        String(+id) === id && all.includes(+id) && (g === 0 || g === 1),
    ) &&
    Array.isArray(data.history) &&
    data.history.length <= 20 &&
    data.history.every((x) => typeof x === "string" && x.length <= 300)
  );
}
async function importProgress(input) {
  if (session) {
    alert("Finish your current session before importing.");
    input.value = "";
    return;
  }
  try {
    const data = JSON.parse(await input.files[0].text());
    if (!validBackup(data)) throw Error();
    if (!confirm("Replace your practice marks and history with this backup?"))
      return;
    const oldMarks = localStorage.bits;
    try {
      localStorage.bits = JSON.stringify(data.progress);
      localStorage.historyBits = JSON.stringify(data.history);
    } catch (e) {
      if (oldMarks === undefined) localStorage.removeItem("bits");
      else localStorage.bits = oldMarks;
      throw e;
    }
    progress = data.progress;
    go(4);
  } catch {
    alert("Unable to import. Check your backup file and available storage.");
  } finally {
    input.value = "";
  }
}
