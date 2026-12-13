// Live Countdown Timer (3h 14m 22s rolling session timer)
(function () {
  const timerEl = document.getElementById('countdown');
  if (!timerEl) return;

  const STORAGE_KEY = 'qtx_offer_end_ts';
  const DURATION_MS = (3 * 3600 + 14 * 60 + 22) * 1000;

  let endTime = Number(localStorage.getItem(STORAGE_KEY));
  if (!endTime || endTime <= Date.now()) {
    endTime = Date.now() + DURATION_MS;
    localStorage.setItem(STORAGE_KEY, String(endTime));
  }

  function pad(n) {
    return String(n).padStart(2, '0');
  }

  function updateTimer() {
    let diff = endTime - Date.now();
    if (diff <= 0) {
      endTime = Date.now() + DURATION_MS;
      localStorage.setItem(STORAGE_KEY, String(endTime));
      diff = DURATION_MS;
    }
    const totalSec = Math.floor(diff / 1000);
    const hrs = Math.floor(totalSec / 3600);
    const mins = Math.floor((totalSec % 3600) / 60);
    const secs = totalSec % 60;
    timerEl.textContent = `${pad(hrs)}:${pad(mins)}:${pad(secs)}`;
  }

  updateTimer();
  setInterval(updateTimer, 1000);
})();

// One-Click Promo Code Copy
(function () {
  const copyBtn = document.getElementById('copyCodeBtn');
  const codeEl = document.getElementById('promoCode');
  const statusEl = document.getElementById('copyStatus');
  if (!copyBtn || !codeEl || !statusEl) return;

  copyBtn.addEventListener('click', async () => {
    const code = codeEl.textContent.trim();
    try {
      await navigator.clipboard.writeText(code);
      statusEl.textContent = 'Copied!';
      setTimeout(() => {
        statusEl.textContent = 'Copy';
      }, 2000);
    } catch {
      const range = document.createRange();
      range.selectNodeContents(codeEl);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      statusEl.textContent = 'Selected';
    }
  });
})();
