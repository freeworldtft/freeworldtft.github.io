// FreeWorld_Korea 사이트 공용 스크립트

// ── 커피 한 잔 링크 ────────────────────────────────────
// 링크를 넣으면 "소개" 페이지 맨 아래에 한 줄로만 보입니다. 비워 두면 아무것도 안 보여요.
const COFFEE_URL = "";

// ── 다운로드 수 ──────────────────────────────────────
// 프로그램을 추가하면 여기에 저장소 이름과 받는 파일 형식을 한 줄 더합니다.
const REPOS = { "freeworld-tft": /\.apk$/i, "freeworld-capture": /\.(zip|exe|msix)$/i };
const SHOW_FROM = 100;   // 이 수가 넘으면 프로그램 카드에도 보입니다
(async () => {
  const el = document.getElementById("sDl");
  if (!el) return;
  try {
    const each = await Promise.all(Object.entries(REPOS).map(async ([repo, re]) => {
      const r = await fetch(`https://api.github.com/repos/freeworldtft/${repo}/releases?per_page=100`);
      if (!r.ok) throw r.status;
      let n = 0;
      for (const rel of await r.json()) for (const a of rel.assets) if (re.test(a.name)) n += a.download_count;
      const c = document.querySelector(`.cnt[data-repo="${repo}"]`);
      if (c && n >= SHOW_FROM) { c.textContent = `지금까지 ${n.toLocaleString("ko-KR")}회 다운로드`; c.hidden = false; }
      return n;
    }));
    el.textContent = each.reduce((a, b) => a + b, 0).toLocaleString("ko-KR");
  } catch (e) { /* 실패하면 기본값 그대로 */ }
})();

// ── 커피 한 줄 ─────────────────────────────────────────
const cf = document.getElementById("coffee");
if (cf && COFFEE_URL) {
  cf.innerHTML = `고마운 마음에 커피 한 잔 사 주고 싶으시면 <a href="${COFFEE_URL}" target="_blank" rel="noopener">여기</a> 두고 갈게요. 안 하셔도 정말 괜찮아요.`;
  cf.hidden = false;
}

// ── 공유 ───────────────────────────────────────────────
const toast = (msg) => {
  let t = document.querySelector(".toast");
  if (!t) { t = document.createElement("div"); t.className = "toast"; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add("on");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("on"), 1800);
};
document.querySelectorAll("[data-share]").forEach(b => b.addEventListener("click", async () => {
  const url = b.dataset.share;
  const text = b.dataset.text || "";
  if (navigator.share) {
    try { await navigator.share({ title: document.title, text, url }); return; } catch (e) { if (e.name === "AbortError") return; }
  }
  try { await navigator.clipboard.writeText(text ? `${text} ${url}` : url); toast("링크를 복사했어요"); }
  catch (e) { prompt("이 링크를 복사해 주세요", url); }
}));
