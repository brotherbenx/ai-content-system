(() => {
  const STORAGE_KEY = "rep-sop-state-v1";
  const TOTAL_STEPS = 5;

  /** @type {{ checks: Record<string, boolean>, notes: Record<string, string> }} */
  const state = loadState();

  const stepEls = Array.from(document.querySelectorAll(".step"));
  const checkEls = Array.from(document.querySelectorAll("[data-step-check]"));
  const noteEls = Array.from(document.querySelectorAll("[data-note-key]"));
  const progressFill = document.getElementById("progress-fill");
  const progressLabel = document.getElementById("progress-label");
  const finish = document.getElementById("finish");
  const copyStatus = document.getElementById("copy-status");

  // Restore checks
  checkEls.forEach((el) => {
    const id = el.dataset.stepCheck;
    el.checked = !!state.checks[id];
    el.addEventListener("change", () => {
      state.checks[id] = el.checked;
      saveState();
      render();
    });
  });

  // Restore notes / inputs
  noteEls.forEach((el) => {
    const key = el.dataset.noteKey;
    if (state.notes[key] != null) el.value = state.notes[key];
    el.addEventListener("input", () => {
      state.notes[key] = el.value;
      saveState();
    });
  });

  // Click step header to collapse/expand (but ignore clicks on the checkbox label)
  stepEls.forEach((step) => {
    const head = step.querySelector(".step-head");
    head.addEventListener("click", (e) => {
      if (e.target.closest(".check")) return;
      step.classList.toggle("is-collapsed");
    });
  });

  // Copy buttons
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const sel = btn.getAttribute("data-copy");
      const node = document.querySelector(sel);
      if (!node) return;
      await copy(node.innerText.trim());
      flashCopy(btn);
    });
  });
  document.querySelectorAll("[data-copy-text]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      await copy(btn.getAttribute("data-copy-text"));
      flashCopy(btn);
    });
  });

  // Reset buttons
  document.getElementById("reset-btn").addEventListener("click", reset);
  document.getElementById("reset-btn-2").addEventListener("click", reset);

  function reset() {
    if (!confirm("Reset progress and clear lead notes for this device?")) return;
    localStorage.removeItem(STORAGE_KEY);
    state.checks = {};
    state.notes = {};
    checkEls.forEach((el) => (el.checked = false));
    noteEls.forEach((el) => (el.value = ""));
    stepEls.forEach((s) => s.classList.remove("is-collapsed"));
    render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function render() {
    let done = 0;
    stepEls.forEach((step) => {
      const id = step.dataset.step;
      const isDone = !!state.checks[id];
      step.classList.toggle("is-done", isDone);
      // Auto-collapse a step the first time it's marked done
      if (isDone && !step.dataset.collapsedOnce) {
        step.classList.add("is-collapsed");
        step.dataset.collapsedOnce = "1";
      }
      if (isDone) done++;
    });
    const pct = Math.round((done / TOTAL_STEPS) * 100);
    progressFill.style.width = pct + "%";
    progressLabel.textContent = `${done} of ${TOTAL_STEPS} complete`;
    finish.classList.toggle("show", done === TOTAL_STEPS);
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
  }

  function flashCopy(btn) {
    const original = btn.textContent;
    btn.textContent = "Copied ✓";
    btn.disabled = true;
    if (copyStatus) copyStatus.textContent = "Script copied to clipboard.";
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
      if (copyStatus) copyStatus.textContent = "";
    }, 1400);
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { checks: {}, notes: {} };
      const parsed = JSON.parse(raw);
      return {
        checks: parsed.checks || {},
        notes: parsed.notes || {},
      };
    } catch {
      return { checks: {}, notes: {} };
    }
  }

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  render();
})();
