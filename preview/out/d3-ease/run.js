// <stdin>
var d3 = window.d3;
var g = d3.select("svg").selectAll("g").data(["easeLinear", "easeQuad", "easeCubic", "easeSin", "easeBack", "easeBounce", "easeElastic"]).join("g").attr("transform", (_, i) => "translate(0," + (90 + i * 85) + ")");
g.append("text").text((d) => d).attr("fill", "white").attr("font-size", 20);
var c = g.append("circle").attr("r", 16).attr("fill", (_, i) => d3.interpolateRainbow(i / 7));
d3.timer((t) => c.attr("cx", (k) => 220 + 340 * d3[k](Math.abs(t % 4e3 - 2e3) / 2e3)));
