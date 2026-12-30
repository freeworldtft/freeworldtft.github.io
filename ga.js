// FreeWorld 홈페이지 공용 통계 설정. 롤체버블 페이지도 이 파일을 함께 씁니다.
(function () {
  var GA = "G-G0LVNGHYGW";    // 구글 애널리틱스 측정 ID
  var ADS = "";   // 애드센스 승인 뒤 ca-pub-숫자를 넣으면 <html data-ads> 페이지에만 광고가 켜집니다. 그 전에 privacy.html과 ads.txt부터 고치세요.
  if (location.hostname !== "freeworldtft.github.io") return;   // 미리보기에서는 세지 않음
  var q = new URLSearchParams(location.search), off = false;
  try {
    if (q.get("fw") === "me") localStorage.setItem("fw.noga", "1");   // 주소 뒤에 ?fw=me를 붙여 한 번 열면 내 방문은 빠짐
    off = localStorage.getItem("fw.noga") === "1";
  } catch (e) {}
  function load(src) { var s = document.createElement("script"); s.async = true; s.src = src; if (src.indexOf("adsby") > 0) s.crossOrigin = "anonymous"; document.head.appendChild(s); }
  if (GA && !off) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", GA, { allow_google_signals: false, allow_ad_personalization_signals: false });
    load("https://www.googletagmanager.com/gtag/js?id=" + GA);
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a[href]"); if (!a) return;
      if (a.dataset.dl) { gtag("event", "program_download", { program: a.dataset.dl }); return; }   // 받기 버튼
      if (/\/releases\/.*\.(apk|zip|exe|msix)$/i.test(a.href)) gtag("event", "program_download", { program: /freeworld-tft\//.test(a.href) ? "롤체버블" : /freeworld-capture\//.test(a.href) ? "FreeWorld Capture" : a.href.split("/")[4] });
    });
  }
  if (ADS && document.documentElement.hasAttribute("data-ads")) load("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADS);
})();
