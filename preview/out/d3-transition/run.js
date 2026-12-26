// <stdin>
var d3 = window.d3;
var g = d3.select("svg").selectAll("circle").data(d3.range(72)).join("circle").attr("r", 9).attr("fill", (i) => d3.interpolateRainbow(i / 72));
function play() {
  g.transition().delay((i) => i * 12).duration(900).attr("cx", (i) => 350 + 255 * Math.cos(i * 0.08726)).attr("cy", (i) => 350 + 255 * Math.sin(i * 0.08726)).transition().duration(900).attr("cx", (i) => 40 + 8.6 * i).attr("cy", (i) => 350 + 155 * Math.sin(i * 0.27)).end().then(play);
}
play();
