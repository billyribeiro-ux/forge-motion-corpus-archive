// ../raw/03_3d_webgl_webgpu/webgpu__webgpu-samples/sample/worker/main.ts
var canvas = document.querySelector("canvas");
var worker = new Worker(new URL("./worker.js", import.meta.url));
worker.addEventListener("message", (ev) => {
  switch (ev.data.type) {
    default: {
      console.error(`Unknown Message Type: ${ev.data.type}`);
    }
  }
});
var offscreenCanvas = canvas.transferControlToOffscreen();
var devicePixelRatio = window.devicePixelRatio;
offscreenCanvas.width = canvas.clientWidth * devicePixelRatio;
offscreenCanvas.height = canvas.clientHeight * devicePixelRatio;
worker.postMessage({ type: "init", offscreenCanvas }, [offscreenCanvas]);
