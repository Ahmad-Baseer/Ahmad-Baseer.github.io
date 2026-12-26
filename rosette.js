// Guilloche rosette, the fine-line pattern printed on banknotes and cheques.
(function () {
  var svg = document.getElementById("rosette");
  if (!svg) return;
  function ring(base, amp, lobes, copies, twist, cls) {
    for (var k = 0; k < copies; k++) {
      var phase = (k / copies) * Math.PI * 2, d = "";
      for (var i = 0; i <= 720; i++) {
        var t = (i / 720) * Math.PI * 2;
        var r = base + amp * Math.sin(lobes * t + phase) + amp * 0.35 * Math.sin(lobes * twist * t - phase);
        d += (i ? "L" : "M") + (r * Math.cos(t)).toFixed(1) + " " + (r * Math.sin(t)).toFixed(1);
      }
      var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d + "Z");
      if (cls) p.setAttribute("class", cls);
      svg.appendChild(p);
    }
  }
  ring(214, 26, 12, 10, 2);
  ring(150, 34, 8, 12, 3);
  ring(82, 26, 6, 10, 2);
  ring(32, 14, 5, 6, 2, "core");
})();
