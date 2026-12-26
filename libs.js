(function() {
  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "https://unpkg.com/family-chart@0.7.1/dist/styles/family-chart.css";
  document.head.appendChild(css);

  var d3 = document.createElement("script");
  d3.src = "https://unpkg.com/d3@6";
  d3.onload = function() {
    var f3s = document.createElement("script");
    f3s.src = "https://unpkg.com/family-chart@0.7.1";
    f3s.onload = function() { if (window.buildChart) window.buildChart(); };
    document.body.appendChild(f3s);
  };
  document.body.appendChild(d3);
})();
