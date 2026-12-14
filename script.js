// Sayfanın HTTPS ile açılıp açılmadığını gösterir (rapordaki HTTPS kanıtı için).
(function () {
  var el = document.getElementById("https-durum");
  if (!el) return;
  if (window.location.protocol === "https:") {
    el.textContent = "🔒 Bu sayfa HTTPS ile güvenli olarak açıldı";
    el.className = "badge ok";
  } else {
    el.textContent = "⚠ Bu sayfa HTTPS olmadan açıldı (" + window.location.protocol + ")";
    el.className = "badge warn";
  }
})();
