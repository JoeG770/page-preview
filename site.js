/* Copy and print, for the person filling in a form. No trackers, no cookies, and nothing loads from anywhere but this site. */
(function () {
  "use strict";
  document.querySelectorAll(".copybox .copy").forEach(function (b) {
    b.addEventListener("click", function () {
      var p = b.parentNode.querySelector("p");
      /* plain spaces only: the page keeps names on one line with non-breaking spaces, and a grant form may show those as odd letters */
      var text = p.textContent.replace(/\s+/g, " ").trim();
      function done() {
        b.textContent = "Copied";
        setTimeout(function () { b.textContent = "Copy"; }, 1600);
      }
      function older() {
        /* the browser refused the clipboard: copy the old way, and if that fails too, select the words so Ctrl+C takes them */
        var t = document.createElement("textarea"), ok = false;
        t.value = text;
        t.readOnly = true;
        t.className = "offscreen";
        document.body.appendChild(t);
        t.select();
        try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
        document.body.removeChild(t);
        if (ok) { done(); return; }
        var r = document.createRange();
        r.selectNodeContents(p);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(r);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(text).then(done, older); } else { older(); }
    });
  });
  document.querySelectorAll("[data-print]").forEach(function (b) {
    b.addEventListener("click", function () { window.print(); });
  });
})();
