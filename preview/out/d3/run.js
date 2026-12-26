// ../raw/05_dataviz_maps/d3__d3/docs/components/quadtreeVisitParent.js
function quadtree_visitParent(callback) {
  let quads = [], q, node = this._root, parent, child, x0, y0, x1, y1, xm, ym;
  if (node) quads.push({ node, x0: this._x0, y0: this._y0, x1: this._x1, y1: this._y1 });
  while (q = quads.pop()) {
    node = q.node, parent = q.parent;
    if (parent) callback(parent.x0, parent.y0, parent.x1, parent.y1);
    if (!node.length) continue;
    x0 = q.x0, y0 = q.y0, x1 = q.x1, y1 = q.y1, xm = (x0 + x1) / 2, ym = (y0 + y1) / 2;
    if (child = node[3]) quads.push({ parent: q, node: child, x0: xm, y0: ym, x1, y1 });
    if (child = node[2]) quads.push({ parent: q, node: child, x0, y0: ym, x1: xm, y1 });
    if (child = node[1]) quads.push({ parent: q, node: child, x0: xm, y0, x1, y1: ym });
    if (child = node[0]) quads.push({ parent: q, node: child, x0, y0, x1: xm, y1: ym });
  }
  return this;
}

// <stdin>
var d3 = window.d3;
var width = 688;
var height = width;
async function render(node, { points }) {
  const tree = d3.quadtree([], (i) => points[i][0], (i) => points[i][1]);
  tree.cover(d3.min(points, ([x2]) => x2), d3.min(points, ([, y2]) => y2));
  tree.cover(d3.max(points, ([x2]) => x2), d3.max(points, ([, y2]) => y2));
  const x = d3.scaleLinear([tree._x0, tree._x1], [0.5, width - 0.5]);
  const y = d3.scaleLinear([tree._y0, tree._y1], [height - 0.5, 0.5]);
  const svg = d3.select(node);
  const g = svg.append("g").attr("stroke", "currentColor").attr("fill", "none");
  g.append("rect").attr("x", x(tree._x0)).attr("y", y(tree._y1)).attr("width", x(tree._x1) - x(tree._x0)).attr("height", y(tree._y0) - y(tree._y1));
  const nodes = /* @__PURE__ */ new Set();
  for (let i = 0; i < points.length; ++i) {
    tree.add(i);
    let t = svg.transition();
    svg.append("circle").attr("fill", "currentColor").attr("stroke", "var(--vp-c-bg-alt)").attr("cx", x(points[i][0])).attr("cy", y(points[i][1])).attr("r", 0).transition(t).attr("r", 2.5);
    quadtree_visitParent.call(tree, (x0, y0, x1, y1) => {
      const key = [x0, y0, x1, y1].join();
      if (nodes.has(key)) return;
      nodes.add(key);
      t = t.transition();
      const xm = (x0 + x1) / 2;
      const ym = (y0 + y1) / 2;
      g.append("line").attr("x1", x(xm)).attr("y1", y(ym)).attr("x2", x(xm)).attr("y2", y(ym)).transition(t).attr("x1", x(x0));
      g.append("line").attr("x1", x(xm)).attr("y1", y(ym)).attr("x2", x(xm)).attr("y2", y(ym)).transition(t).attr("x2", x(x1));
      g.append("line").attr("x1", x(xm)).attr("y1", y(ym)).attr("x2", x(xm)).attr("y2", y(ym)).transition(t).attr("y1", y(y0));
      g.append("line").attr("x1", x(xm)).attr("y1", y(ym)).attr("x2", x(xm)).attr("y2", y(ym)).transition(t).attr("y2", y(y1));
    });
    await t.end();
    if (!node.isConnected) return;
  }
}
var random = d3.randomNormal.source(d3.randomLcg(42))();
render(document.querySelector("svg"), { points: Array.from({ length: 1e3 }, () => [random(), random()]) });
