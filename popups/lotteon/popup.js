// copy.js 의 문구를 [data-copy] 요소에 채워 넣습니다. 수정할 필요 없음.
(function () {
  var c = window.POPUP_COPY;
  var root = document.documentElement.style;
  root.setProperty("--brand", c.brandColor);
  root.setProperty("--brand-dark", c.brandColorDark);
  root.setProperty("--accent", c.accentColor);

  document.querySelectorAll("[data-copy]").forEach(function (el) {
    var v = c[el.getAttribute("data-copy")];
    if (v != null) el.textContent = v;
  });

  var list = document.querySelector("[data-benefits]");
  if (list) {
    c.benefits.forEach(function (b, i) {
      var li = document.createElement("li");
      li.className = "benefit";
      li.innerHTML =
        '<span class="benefit-no">0' + (i + 1) + "</span>" +
        '<div class="benefit-text"><strong></strong><small></small></div>' +
        '<span class="benefit-value"></span>';
      li.querySelector("strong").textContent = b.label;
      li.querySelector("small").textContent = b.note;
      li.querySelector(".benefit-value").textContent = b.value;
      list.appendChild(li);
    });
  }
  document.documentElement.setAttribute("data-ready", "1");
})();
