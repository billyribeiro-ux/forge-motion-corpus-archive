// ../raw/01_motion_engines/formkit__auto-animate/src/index.ts
var parents = /* @__PURE__ */ new Set();
var coords = /* @__PURE__ */ new WeakMap();
var siblings = /* @__PURE__ */ new WeakMap();
var animations = /* @__PURE__ */ new WeakMap();
var intersections = /* @__PURE__ */ new WeakMap();
var mutationObservers = /* @__PURE__ */ new WeakMap();
var intervals = /* @__PURE__ */ new WeakMap();
var pollTimers = /* @__PURE__ */ new WeakMap();
var options = /* @__PURE__ */ new WeakMap();
var debounces = /* @__PURE__ */ new WeakMap();
var enabled = /* @__PURE__ */ new WeakSet();
var root;
var scrollX = 0;
var scrollY = 0;
var TGT = "__aa_tgt";
var DEL = "__aa_del";
var NEW = "__aa_new";
var handleMutations = (mutations2) => {
  const elements = getElements(mutations2);
  if (elements) {
    const addCounts = /* @__PURE__ */ new Map();
    elements.forEach((el) => {
      if (NEW in el || !coords.has(el)) {
        const target2 = getTarget(el);
        const count = target2 ? addCounts.get(target2) ?? 0 : 0;
        if (target2) addCounts.set(target2, count + 1);
        addIndex = count;
      } else {
        addIndex = 0;
      }
      animate(el);
    });
    addIndex = 0;
  }
};
var addIndex = 0;
var handleResizes = (entries) => {
  entries.forEach((entry) => {
    if (entry.target === root) updateAllPos();
    if (coords.has(entry.target)) updatePos(entry.target);
  });
};
function isOffscreen(el) {
  const rect = el.getBoundingClientRect();
  const vw = root?.clientWidth || 0;
  const vh = root?.clientHeight || 0;
  return rect.bottom < 0 || rect.top > vh || rect.right < 0 || rect.left > vw;
}
function observePosition(el) {
  const oldObserver = intersections.get(el);
  oldObserver?.disconnect();
  if (!el.isConnected) {
    intersections.delete(el);
    return;
  }
  let rect = coords.get(el);
  let invocations = 0;
  const buffer = 5;
  if (!rect) {
    rect = getCoords(el);
    coords.set(el, rect);
  }
  const { offsetWidth, offsetHeight } = root;
  const rootMargins = [
    rect.top - buffer,
    offsetWidth - (rect.left + buffer + rect.width),
    offsetHeight - (rect.top + buffer + rect.height),
    rect.left - buffer
  ];
  const rootMargin = rootMargins.map((px) => `${-1 * Math.floor(px)}px`).join(" ");
  const observer = new IntersectionObserver(
    () => {
      ++invocations > 1 && updatePos(el);
    },
    {
      root,
      threshold: 1,
      rootMargin
    }
  );
  observer.observe(el);
  intersections.set(el, observer);
}
function updatePos(el, debounce = true) {
  clearTimeout(debounces.get(el));
  const optionsOrPlugin = getOptions(el);
  const delay = debounce ? isPlugin(optionsOrPlugin) ? 500 : optionsOrPlugin.duration : 0;
  debounces.set(
    el,
    setTimeout(async () => {
      const currentAnimation = animations.get(el);
      try {
        await currentAnimation?.finished;
        coords.set(el, getCoords(el));
        observePosition(el);
      } catch {
      }
    }, delay)
  );
}
function updateAllPos() {
  clearTimeout(debounces.get(root));
  debounces.set(
    root,
    setTimeout(() => {
      parents.forEach(
        (parent) => forEach(parent, (el) => lowPriority(() => updatePos(el)))
      );
    }, 100)
  );
}
function poll(el) {
  if (pollTimers.has(el) || intervals.has(el)) return;
  pollTimers.set(
    el,
    setTimeout(
      () => {
        pollTimers.delete(el);
        intervals.set(
          el,
          setInterval(() => lowPriority(updatePos.bind(null, el)), 2e3)
        );
      },
      Math.round(2e3 * Math.random())
    )
  );
}
function stopPolling(el) {
  const pollTimer = pollTimers.get(el);
  if (pollTimer) clearTimeout(pollTimer);
  pollTimers.delete(el);
  const interval = intervals.get(el);
  if (interval) clearInterval(interval);
  intervals.delete(el);
}
function lowPriority(callback) {
  if (typeof requestIdleCallback === "function") {
    requestIdleCallback(() => callback());
  } else {
    requestAnimationFrame(() => callback());
  }
}
var mutations;
var resize;
var supportedBrowser = typeof window !== "undefined" && "ResizeObserver" in window;
if (supportedBrowser) {
  root = document.documentElement;
  mutations = new MutationObserver(handleMutations);
  resize = new ResizeObserver(handleResizes);
  window.addEventListener("scroll", () => {
    scrollY = window.scrollY;
    scrollX = window.scrollX;
  });
  resize.observe(root);
  document.addEventListener("transitionend", remeasureAfterMove, true);
  document.addEventListener("animationend", remeasureAfterMove, true);
}
var paintOnly = /^(color|background|opacity|box-shadow|text-shadow|outline|filter|backdrop-filter|fill|stroke|border-color|caret-color|text-decoration|visibility)/;
var pendingRemeasure = /* @__PURE__ */ new Set();
function remeasureAfterMove(e) {
  if (e.type === "transitionend" && paintOnly.test(e.propertyName))
    return;
  const target2 = e.composedPath?.()[0] ?? e.target;
  if (!(target2 instanceof Element)) return;
  const wasEmpty = !pendingRemeasure.size;
  parents.forEach((parent) => {
    if (target2 === parent || target2.contains(parent)) pendingRemeasure.add(parent);
  });
  if (wasEmpty && pendingRemeasure.size) {
    requestAnimationFrame(() => {
      const queued = [...pendingRemeasure];
      pendingRemeasure.clear();
      queued.forEach((parent) => {
        if (!parents.has(parent)) return;
        forEach(parent, (el) => {
          if (coords.has(el)) updatePos(el, false);
        });
      });
    });
  }
}
function getElements(mutations2) {
  const observedNodes = mutations2.reduce((nodes, mutation) => {
    return [
      ...nodes,
      ...Array.from(mutation.addedNodes),
      ...Array.from(mutation.removedNodes)
    ];
  }, []);
  const onlyCommentNodesObserved = observedNodes.every(
    (node) => node.nodeName === "#comment"
  );
  if (onlyCommentNodesObserved) return false;
  return mutations2.reduce((elements, mutation) => {
    if (elements === false) return false;
    if (mutation.target instanceof Element) {
      target(mutation.target);
      if (!elements.has(mutation.target)) {
        elements.add(mutation.target);
        for (let i = 0; i < mutation.target.children.length; i++) {
          const child = mutation.target.children.item(i);
          if (!child) continue;
          if (DEL in child) {
            return false;
          }
          target(mutation.target, child);
          elements.add(child);
        }
      }
      if (mutation.removedNodes.length) {
        for (let i = 0; i < mutation.removedNodes.length; i++) {
          const child = mutation.removedNodes[i];
          if (DEL in child) {
            return false;
          }
          if (child instanceof Element) {
            elements.add(child);
            target(mutation.target, child);
            siblings.set(child, [
              mutation.previousSibling,
              mutation.nextSibling
            ]);
          }
        }
      }
    }
    return elements;
  }, /* @__PURE__ */ new Set());
}
function target(el, child) {
  if (!child && !(TGT in el)) Object.defineProperty(el, TGT, { value: el });
  else if (child && !(TGT in child))
    Object.defineProperty(child, TGT, { value: el });
}
function animate(el) {
  const isMounted = el.isConnected;
  const preExisting = coords.has(el);
  if (isMounted && siblings.has(el)) siblings.delete(el);
  if (animations.get(el)?.playState !== "finished") {
    animations.get(el)?.cancel();
  }
  if (NEW in el) {
    add(el);
  } else if (preExisting && isMounted) {
    remain(el);
  } else if (preExisting && !isMounted) {
    remove(el);
  } else {
    add(el);
  }
}
function raw(str) {
  return Number(str.replace(/[^0-9.\-]/g, ""));
}
function getScrollOffset(el) {
  let p = el.parentElement;
  while (p) {
    if (p.scrollLeft || p.scrollTop) {
      return { x: p.scrollLeft, y: p.scrollTop };
    }
    p = p.parentElement;
  }
  return { x: 0, y: 0 };
}
function getCoords(el) {
  const rect = el.getBoundingClientRect();
  const { x, y } = getScrollOffset(el);
  return {
    top: rect.top + y,
    left: rect.left + x,
    width: rect.width,
    height: rect.height
  };
}
function getTransitionSizes(el, oldCoords, newCoords) {
  let widthFrom = oldCoords.width;
  let heightFrom = oldCoords.height;
  let widthTo = newCoords.width;
  let heightTo = newCoords.height;
  const styles = getComputedStyle(el);
  const sizing = styles.getPropertyValue("box-sizing");
  if (sizing === "content-box") {
    const paddingY = raw(styles.paddingTop) + raw(styles.paddingBottom) + raw(styles.borderTopWidth) + raw(styles.borderBottomWidth);
    const paddingX = raw(styles.paddingLeft) + raw(styles.paddingRight) + raw(styles.borderRightWidth) + raw(styles.borderLeftWidth);
    widthFrom -= paddingX;
    widthTo -= paddingX;
    heightFrom -= paddingY;
    heightTo -= paddingY;
  }
  return [widthFrom, widthTo, heightFrom, heightTo].map(Math.round);
}
function getOptions(el) {
  return TGT in el && options.has(el[TGT]) ? options.get(el[TGT]) : { duration: 250, easing: "ease-in-out" };
}
function getTarget(el) {
  if (TGT in el) return el[TGT];
  return void 0;
}
function isEnabled(el) {
  const target2 = getTarget(el);
  return target2 ? enabled.has(target2) : false;
}
function forEach(parent, ...callbacks) {
  callbacks.forEach((callback) => callback(parent, options.has(parent)));
  for (let i = 0; i < parent.children.length; i++) {
    const child = parent.children.item(i);
    if (child) {
      callbacks.forEach((callback) => callback(child, options.has(child)));
    }
  }
}
function getPluginTuple(pluginReturn) {
  if (Array.isArray(pluginReturn)) return pluginReturn;
  return [pluginReturn];
}
function isPlugin(config) {
  return typeof config === "function";
}
function allowed(el, action) {
  const opts = getOptions(el);
  return isPlugin(opts) || opts.animations?.[action] !== false;
}
function ended(el, action, opts = getOptions(el)) {
  if (!isPlugin(opts)) opts.onAnimationEnd?.(el, action);
}
function remain(el) {
  const oldCoords = coords.get(el);
  const newCoords = getCoords(el);
  if (!isEnabled(el) || !allowed(el, "remain")) return coords.set(el, newCoords);
  if (isOffscreen(el)) {
    coords.set(el, newCoords);
    observePosition(el);
    return;
  }
  let animation;
  if (!oldCoords) return;
  const pluginOrOptions = getOptions(el);
  if (typeof pluginOrOptions !== "function") {
    let deltaLeft = oldCoords.left - newCoords.left;
    let deltaTop = oldCoords.top - newCoords.top;
    const deltaRight = oldCoords.left + oldCoords.width - (newCoords.left + newCoords.width);
    const deltaBottom = oldCoords.top + oldCoords.height - (newCoords.top + newCoords.height);
    if (deltaBottom == 0) deltaTop = 0;
    if (deltaRight == 0) deltaLeft = 0;
    const [widthFrom, widthTo, heightFrom, heightTo] = getTransitionSizes(
      el,
      oldCoords,
      newCoords
    );
    const start = {
      transform: `translate(${deltaLeft}px, ${deltaTop}px)`
    };
    const end = {
      transform: `translate(0, 0)`
    };
    if (widthFrom !== widthTo) {
      start.width = `${widthFrom}px`;
      end.width = `${widthTo}px`;
    }
    if (heightFrom !== heightTo) {
      start.height = `${heightFrom}px`;
      end.height = `${heightTo}px`;
    }
    animation = el.animate([start, end], {
      duration: pluginOrOptions.duration,
      easing: pluginOrOptions.easing
    });
  } else {
    const [keyframes] = getPluginTuple(
      pluginOrOptions(el, "remain", oldCoords, newCoords)
    );
    animation = new Animation(keyframes);
    animation.play();
  }
  animations.set(el, animation);
  coords.set(el, newCoords);
  animation.addEventListener(
    "finish",
    () => {
      updatePos(el, false);
      ended(el, "remain");
    },
    { once: true }
  );
}
function add(el) {
  if (NEW in el) delete el[NEW];
  const newCoords = getCoords(el);
  coords.set(el, newCoords);
  const pluginOrOptions = getOptions(el);
  if (!isEnabled(el) || !allowed(el, "add")) return;
  if (isOffscreen(el)) {
    observePosition(el);
    return;
  }
  let animation;
  if (typeof pluginOrOptions !== "function") {
    animation = el.animate(
      [
        { transform: "scale(.98)", opacity: 0 },
        { transform: "scale(0.98)", opacity: 0, offset: 0.5 },
        { transform: "scale(1)", opacity: 1 }
      ],
      {
        duration: pluginOrOptions.duration * 1.5,
        easing: "ease-in",
        // Hold the first (hidden) keyframe while waiting for a staggered start.
        delay: (pluginOrOptions.stagger ?? 0) * addIndex,
        fill: "backwards"
      }
    );
  } else {
    const [keyframes] = getPluginTuple(pluginOrOptions(el, "add", newCoords));
    animation = new Animation(keyframes);
    animation.play();
  }
  animations.set(el, animation);
  animation.addEventListener(
    "finish",
    () => {
      updatePos(el, false);
      ended(el, "add");
    },
    { once: true }
  );
}
function cleanUp(el, styles) {
  el.remove();
  coords.delete(el);
  siblings.delete(el);
  animations.delete(el);
  intersections.get(el)?.disconnect();
  intersections.delete(el);
  resize?.unobserve(el);
  stopPolling(el);
  setTimeout(() => {
    if (DEL in el) delete el[DEL];
    Object.defineProperty(el, NEW, { value: true, configurable: true });
    if (styles && (el instanceof HTMLElement || el instanceof SVGElement)) {
      for (const style in styles) {
        ;
        el.style[style] = "";
      }
    }
    unpinCells(el);
  }, 0);
}
var pinnedCells = /* @__PURE__ */ new WeakMap();
var rowAnchors = /* @__PURE__ */ new WeakMap();
function preserveRowLayout(el, oldCoords, styleReset) {
  if (!(el instanceof HTMLElement) || getComputedStyle(el).display !== "table-row")
    return;
  const table = el.closest("table");
  const tableStyles = table ? getComputedStyle(table) : null;
  const cells = Array.from(el.children).filter(
    (cell) => cell instanceof HTMLElement
  );
  const widths = cells.map((cell) => cell.offsetWidth);
  if (cells[0]) {
    const row = getCoords(el);
    const cell = getCoords(cells[0]);
    rowAnchors.set(el, {
      left: oldCoords.left + cell.left - row.left,
      top: oldCoords.top + cell.top - row.top
    });
  }
  pinnedCells.set(
    el,
    cells.map((cell, i) => {
      const entry = [
        cell,
        cell.style.width,
        cell.style.boxSizing,
        `${widths[i]}px`
      ];
      cell.style.boxSizing = "border-box";
      cell.style.width = `${widths[i]}px`;
      return entry;
    })
  );
  styleReset.display = "table";
  styleReset.tableLayout = "fixed";
  if (tableStyles) {
    styleReset.borderCollapse = tableStyles.borderCollapse;
    styleReset.borderSpacing = tableStyles.borderSpacing;
    if (tableStyles.borderCollapse !== "collapse") {
      const [h, v = h] = tableStyles.borderSpacing.split(" ").map(raw);
      if (h || v) {
        styleReset.margin = `${-v}px ${-h}px`;
        styleReset.width = `${widths.reduce((sum, w) => sum + w, 0) + h * (cells.length + 1)}px`;
        styleReset.height = `${el.offsetHeight + 2 * v}px`;
      }
    }
  }
}
function unpinCells(el) {
  pinnedCells.get(el)?.forEach(([cell, width, boxSizing, pinned]) => {
    if (cell.style.width === pinned) {
      cell.style.width = width;
      if (cell.style.boxSizing === "border-box") cell.style.boxSizing = boxSizing;
    }
  });
  pinnedCells.delete(el);
}
function correctDeletePosition(el) {
  const anchor = rowAnchors.get(el);
  const firstCell = el.firstElementChild;
  rowAnchors.delete(el);
  if (!(el instanceof HTMLElement) || !anchor || !firstCell) return;
  const now = getCoords(firstCell);
  const scale = el.offsetWidth ? el.getBoundingClientRect().width / el.offsetWidth : 1;
  const dx = Math.round((anchor.left - now.left) / (scale || 1));
  const dy = Math.round((anchor.top - now.top) / (scale || 1));
  if (dx) el.style.left = `${raw(el.style.left) + dx}px`;
  if (dy) el.style.top = `${raw(el.style.top) + dy}px`;
}
function remove(el) {
  if (!siblings.has(el) || !coords.has(el)) return;
  const [prev, next] = siblings.get(el);
  Object.defineProperty(el, DEL, { value: true, configurable: true });
  const finalX = window.scrollX;
  const finalY = window.scrollY;
  if (next && next.parentNode && next.parentNode instanceof Element) {
    ;
    next.parentNode.insertBefore(el, next);
  } else if (prev && prev.parentNode) {
    ;
    prev.parentNode.appendChild(el);
  } else {
    getTarget(el)?.appendChild(el);
  }
  if (!isEnabled(el) || !allowed(el, "remove")) return cleanUp(el);
  const [top, left, width, height] = deletePosition(el);
  const optionsOrPlugin = getOptions(el);
  const oldCoords = coords.get(el);
  if (finalX !== scrollX || finalY !== scrollY) {
    adjustScroll(el, finalX, finalY, optionsOrPlugin);
  }
  let animation;
  let styleReset = {
    position: "absolute",
    top: `${top}px`,
    left: `${left}px`,
    width: `${width}px`,
    height: `${height}px`,
    margin: "0",
    pointerEvents: "none",
    transformOrigin: "center",
    zIndex: "100"
  };
  if (!isPlugin(optionsOrPlugin)) {
    preserveRowLayout(el, oldCoords, styleReset);
    Object.assign(el.style, styleReset);
    correctDeletePosition(el);
    animation = el.animate(
      [
        {
          transform: "scale(1)",
          opacity: 1
        },
        {
          transform: "scale(.98)",
          opacity: 0
        }
      ],
      {
        duration: optionsOrPlugin.duration,
        easing: "ease-out"
      }
    );
  } else {
    const [keyframes, options2] = getPluginTuple(
      optionsOrPlugin(el, "remove", oldCoords)
    );
    if (options2?.styleReset !== false) {
      styleReset = options2?.styleReset || styleReset;
      Object.assign(el.style, styleReset);
    }
    animation = new Animation(keyframes);
    animation.play();
  }
  animations.set(el, animation);
  animation.addEventListener(
    "finish",
    () => {
      const opts = getOptions(el);
      cleanUp(el, styleReset);
      ended(el, "remove", opts);
    },
    { once: true }
  );
}
function adjustScroll(el, finalX, finalY, optionsOrPlugin) {
  const scrollDeltaX = scrollX - finalX;
  const scrollDeltaY = scrollY - finalY;
  const scrollBefore = document.documentElement.style.scrollBehavior;
  const scrollBehavior = getComputedStyle(root).scrollBehavior;
  if (scrollBehavior === "smooth") {
    document.documentElement.style.scrollBehavior = "auto";
  }
  window.scrollTo(window.scrollX + scrollDeltaX, window.scrollY + scrollDeltaY);
  if (!el.parentElement) return;
  const parent = el.parentElement;
  let lastHeight = parent.clientHeight;
  let lastWidth = parent.clientWidth;
  const startScroll = performance.now();
  function smoothScroll() {
    requestAnimationFrame(() => {
      if (!isPlugin(optionsOrPlugin)) {
        const deltaY = lastHeight - parent.clientHeight;
        const deltaX = lastWidth - parent.clientWidth;
        if (startScroll + optionsOrPlugin.duration > performance.now()) {
          window.scrollTo({
            left: window.scrollX - deltaX,
            top: window.scrollY - deltaY
          });
          lastHeight = parent.clientHeight;
          lastWidth = parent.clientWidth;
          smoothScroll();
        } else {
          document.documentElement.style.scrollBehavior = scrollBefore;
        }
      }
    });
  }
  smoothScroll();
}
function deletePosition(el) {
  const oldCoords = coords.get(el);
  const [width, , height] = getTransitionSizes(el, oldCoords, getCoords(el));
  let offsetParent = el.parentElement;
  while (offsetParent && (getComputedStyle(offsetParent).position === "static" || offsetParent instanceof HTMLBodyElement)) {
    offsetParent = offsetParent.parentElement;
  }
  if (!offsetParent) offsetParent = document.body;
  const parentStyles = getComputedStyle(offsetParent);
  const parentCoords = !animations.has(el) || animations.get(el)?.playState === "finished" ? getCoords(offsetParent) : coords.get(offsetParent) ?? getCoords(offsetParent);
  const top = Math.round(oldCoords.top - parentCoords.top) - raw(parentStyles.borderTopWidth);
  const left = Math.round(oldCoords.left - parentCoords.left) - raw(parentStyles.borderLeftWidth);
  return [top, left, width, height];
}
function autoAnimate(el, config = {}) {
  if (supportedBrowser && resize) {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const isDisabledDueToReduceMotion = mediaQuery.matches && !isPlugin(config) && !config.disrespectUserMotionPreference;
    if (!isDisabledDueToReduceMotion) {
      enabled.add(el);
      if (getComputedStyle(el).position === "static") {
        Object.assign(el.style, { position: "relative" });
      }
      forEach(el, updatePos, poll, (element) => resize?.observe(element));
      if (isPlugin(config)) {
        options.set(el, config);
      } else {
        options.set(el, {
          duration: 250,
          easing: "ease-in-out",
          ...config
        });
      }
      if (!mutationObservers.has(el)) {
        const mo = new MutationObserver(handleMutations);
        mo.observe(el, { childList: true });
        mutationObservers.set(el, mo);
      }
      parents.add(el);
    }
  }
  return Object.freeze({
    parent: el,
    enable: () => {
      enabled.add(el);
    },
    disable: () => {
      enabled.delete(el);
      forEach(el, (node) => {
        const a = animations.get(node);
        try {
          if (DEL in node) a?.finish();
          else a?.cancel();
        } catch {
        }
        animations.delete(node);
        const d = debounces.get(node);
        if (d) clearTimeout(d);
        debounces.delete(node);
        stopPolling(node);
      });
    },
    isEnabled: () => enabled.has(el),
    destroy: () => {
      enabled.delete(el);
      parents.delete(el);
      options.delete(el);
      const mo = mutationObservers.get(el);
      mo?.disconnect();
      mutationObservers.delete(el);
      forEach(el, (node) => {
        resize?.unobserve(node);
        const a = animations.get(node);
        try {
          if (DEL in node) a?.finish();
          else a?.cancel();
        } catch {
        }
        animations.delete(node);
        const io = intersections.get(node);
        io?.disconnect();
        intersections.delete(node);
        stopPolling(node);
        const d = debounces.get(node);
        if (d) clearTimeout(d);
        debounces.delete(node);
        coords.delete(node);
        siblings.delete(node);
      });
    }
  });
}
var vAutoAnimate = {
  mounted: (el, binding) => {
    const ctl = autoAnimate(el, binding.value || {});
    Object.defineProperty(el, "__aa_ctl", { value: ctl, configurable: true });
  },
  unmounted: (el) => {
    const ctl = el["__aa_ctl"];
    ctl?.destroy?.();
    try {
      delete el["__aa_ctl"];
    } catch {
    }
  },
  getSSRProps: () => ({})
};
export {
  autoAnimate,
  autoAnimate as default,
  getTransitionSizes,
  vAutoAnimate
};
