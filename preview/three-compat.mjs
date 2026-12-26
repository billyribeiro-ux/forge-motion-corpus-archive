import fs from "node:fs";

// Fiber 8 expects a clock with mutable elapsedTime, including for manual advance().
// Let Three's Timer measure each frame and retain that public interface.
export function createFrameClock(Timer) {
  const timer = new Timer();
  return {
    autoStart: true,
    running: false,
    elapsedTime: 0,
    start() {
      timer.reset();
      this.startTime = this.oldTime = performance.now();
      this.elapsedTime = 0;
      this.running = true;
    },
    stop() {
      this.getDelta();
      this.autoStart = this.running = false;
    },
    getDelta() {
      if (!this.running) {
        if (this.autoStart) this.start();
        return 0;
      }
      this.oldTime = performance.now();
      timer.update(this.oldTime);
      const delta = timer.getDelta();
      this.elapsedTime += delta;
      return delta;
    },
    getElapsedTime() {
      this.getDelta();
      return this.elapsedTime;
    },
  };
}

export const threeCompat = {
  name: "three-compat",
  setup(build) {
    build.onLoad({ filter: /@react-three\/fiber\/dist\/events-[^/]+\.esm\.js$/ }, ({ path }) => {
      // Three r187 already falls back to PCF for the removed soft mode.
      const input = fs
        .readFileSync(path, "utf8")
        .replaceAll("THREE.PCFSoftShadowMap", "THREE.PCFShadowMap");
      return {
        contents: input.replace(
          "new THREE.Clock()",
          "(" + createFrameClock.toString() + ")(THREE.Timer)",
        ),
      };
    });
    // Match the previous Matrix3 chaining order, including the incoming transform.
    build.onLoad({ filter: /@pmndrs\/uikit\/dist\/components\/image\.js$/ }, ({ path }) => ({
      contents:
        "import { Matrix3 as UVMatrix } from 'three';\n" +
        fs
          .readFileSync(path, "utf8")
          .replace(
            /\.translate\((.+)\)\s*\.scale\((.+)\);/g,
            ".premultiply(new UVMatrix().makeTranslation($1)).premultiply(new UVMatrix().makeScale($2));",
          ),
    }));
    build.onLoad({ filter: /@pmndrs\/uikit\/dist\/components\/(icon|svg)\.js$/ }, ({ path }) => ({
      contents: fs
        .readFileSync(path, "utf8")
        .replaceAll("SVGLoader.createShapes(path)", "path.toShapes()"),
    }));
  },
};
