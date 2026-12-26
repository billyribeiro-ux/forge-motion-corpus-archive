export * from "./three.module.js"; import {Timer} from "./three.module.js"; export class Clock { constructor(autoStart=true){const clock=(function createFrameClock(Timer) {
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
})(Timer);clock.autoStart=autoStart;return clock} }