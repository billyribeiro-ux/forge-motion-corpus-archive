// <stdin>
var d3 = window.d3;
var globe = d3.geoOrthographic().translate([350, 350]).scale(290), path = d3.geoPath(globe), grid = d3.geoGraticule10(), p = d3.select("svg").append("path").attr("stroke", "#67e5ed").attr("fill", "none");
d3.timer((t) => {
  globe.rotate([t / 65, -25, 10]);
  p.attr("d", path(grid));
});
