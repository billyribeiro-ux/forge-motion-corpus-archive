// ../raw/03_3d_webgl_webgpu/webgpu__webgpu-samples/shaders/triangle.vert.wgsl
var triangle_vert_default = "@vertex\nfn main(\n  @builtin(vertex_index) VertexIndex : u32\n) -> @builtin(position) vec4f {\n  var pos = array<vec2f, 3>(\n    vec2(0.0, 0.5),\n    vec2(-0.5, -0.5),\n    vec2(0.5, -0.5)\n  );\n\n  return vec4f(pos[VertexIndex], 0.0, 1.0);\n}\n";

// ../raw/03_3d_webgl_webgpu/webgpu__webgpu-samples/shaders/red.frag.wgsl
var red_frag_default = "@fragment\nfn main() -> @location(0) vec4f {\n  return vec4(1.0, 0.0, 0.0, 1.0);\n}";

// ../raw/03_3d_webgl_webgpu/webgpu__webgpu-samples/sample/util.ts
globalThis.addEventListener("unhandledrejection", (ev) => {
  fail(`unhandled promise rejection, please report a bug!
  https://github.com/webgpu/webgpu-samples/issues/new
${ev.reason}`);
});
globalThis.addEventListener("error", (ev) => {
  fail(`uncaught exception, please report a bug!
  https://github.com/webgpu/webgpu-samples/issues/new
${ev.error}`);
});
function quitIfAdapterNotAvailable(adapter2) {
  if (!("gpu" in navigator)) {
    fail("navigator.gpu is not defined - WebGPU not available in this browser");
  }
  if (!adapter2) {
    fail("requestAdapter returned null - this sample can't run on this system");
  }
}
function supportsDirectBufferBinding(device2) {
  const buffer = device2.createBuffer({
    size: 16,
    usage: GPUBufferUsage.UNIFORM
  });
  const layout = device2.createBindGroupLayout({
    entries: [{ binding: 0, visibility: GPUShaderStage.FRAGMENT, buffer: {} }]
  });
  try {
    device2.createBindGroup({
      layout,
      entries: [{ binding: 0, resource: buffer }]
    });
    return true;
  } catch {
    return false;
  } finally {
    buffer.destroy();
  }
}
function supportsDirectTextureBinding(device2) {
  const texture = device2.createTexture({
    size: [1],
    usage: GPUTextureUsage.TEXTURE_BINDING,
    format: "rgba8unorm"
  });
  const layout = device2.createBindGroupLayout({
    entries: [{ binding: 0, visibility: GPUShaderStage.FRAGMENT, texture: {} }]
  });
  try {
    device2.createBindGroup({
      layout,
      entries: [{ binding: 0, resource: texture }]
    });
    return true;
  } catch {
    return false;
  } finally {
    texture.destroy();
  }
}
function supportsDirectTextureAttachments(device2) {
  const texture = device2.createTexture({
    size: [1],
    usage: GPUTextureUsage.RENDER_ATTACHMENT,
    format: "rgba8unorm",
    sampleCount: 4
  });
  const resolveTarget = device2.createTexture({
    size: [1],
    usage: GPUTextureUsage.RENDER_ATTACHMENT,
    format: "rgba8unorm"
  });
  const depthTexture = device2.createTexture({
    size: [1],
    usage: GPUTextureUsage.RENDER_ATTACHMENT,
    format: "depth16unorm",
    sampleCount: 4
  });
  const encoder = device2.createCommandEncoder();
  try {
    const pass = encoder.beginRenderPass({
      colorAttachments: [
        { view: texture, resolveTarget, loadOp: "load", storeOp: "store" }
      ],
      depthStencilAttachment: {
        view: depthTexture,
        depthLoadOp: "load",
        depthStoreOp: "store"
      }
    });
    pass.end();
    return true;
  } catch (e) {
    console.error(e);
    return false;
  } finally {
    encoder.finish();
    texture.destroy();
    resolveTarget.destroy();
  }
}
function quitIfWebGPUNotAvailableOrMissingFeatures(adapter2, device2) {
  if (!device2) {
    quitIfAdapterNotAvailable(adapter2);
    fail("Unable to get a device for an unknown reason");
    return;
  }
  device2.lost.then((reason) => {
    fail(`Device lost ("${reason.reason}"):
${reason.message}`);
  });
  device2.addEventListener("uncapturederror", (ev) => {
    fail(`Uncaptured error:
${ev.error.message}`);
  });
  if (!supportsDirectBufferBinding(device2) || !supportsDirectTextureBinding(device2) || !supportsDirectTextureAttachments(device2)) {
    fail(
      "Core features of WebGPU are unavailable. Please update your browser to a newer version."
    );
  }
}
var fail = /* @__PURE__ */ (() => {
  function createErrorOutput() {
    if (typeof document === "undefined") {
      return {
        show(msg) {
          console.error(msg);
        }
      };
    }
    const dialogBox = document.createElement("dialog");
    dialogBox.close();
    document.body.append(dialogBox);
    const dialogText = document.createElement("pre");
    dialogText.style.whiteSpace = "pre-wrap";
    dialogBox.append(dialogText);
    const closeBtn = document.createElement("button");
    closeBtn.textContent = "OK";
    closeBtn.onclick = () => dialogBox.close();
    dialogBox.append(closeBtn);
    return {
      show(msg) {
        if (!dialogBox.open) {
          dialogText.textContent = msg;
          dialogBox.showModal();
        }
      }
    };
  }
  let output;
  return (message) => {
    if (!output) output = createErrorOutput();
    output.show(message);
    throw new Error(message);
  };
})();

// ../raw/03_3d_webgl_webgpu/webgpu__webgpu-samples/sample/resizeCanvas/main.ts
var canvas = document.querySelector("canvas");
var adapter = await navigator.gpu?.requestAdapter({
  featureLevel: "compatibility"
});
var device = await adapter?.requestDevice();
quitIfWebGPUNotAvailableOrMissingFeatures(adapter, device);
var context = canvas.getContext("webgpu");
var presentationFormat = navigator.gpu.getPreferredCanvasFormat();
var devicePixelRatio = window.devicePixelRatio;
canvas.width = canvas.clientWidth * devicePixelRatio;
canvas.height = canvas.clientHeight * devicePixelRatio;
context.configure({
  device,
  format: presentationFormat
});
var sampleCount = 4;
var pipeline = device.createRenderPipeline({
  layout: "auto",
  vertex: {
    module: device.createShaderModule({
      code: triangle_vert_default
    })
  },
  fragment: {
    module: device.createShaderModule({
      code: red_frag_default
    }),
    targets: [
      {
        format: presentationFormat
      }
    ]
  },
  primitive: {
    topology: "triangle-list"
  },
  multisample: {
    count: sampleCount
  }
});
var renderTarget = void 0;
var renderTargetView;
function frame() {
  const currentWidth = canvas.clientWidth * devicePixelRatio;
  const currentHeight = canvas.clientHeight * devicePixelRatio;
  if ((currentWidth !== canvas.width || currentHeight !== canvas.height || !renderTargetView) && currentWidth && currentHeight) {
    if (renderTarget !== void 0) {
      renderTarget.destroy();
    }
    canvas.width = currentWidth;
    canvas.height = currentHeight;
    renderTarget = device.createTexture({
      size: [canvas.width, canvas.height],
      sampleCount,
      format: presentationFormat,
      usage: GPUTextureUsage.RENDER_ATTACHMENT
    });
    renderTargetView = renderTarget.createView();
  }
  if (renderTargetView) {
    const commandEncoder = device.createCommandEncoder();
    const renderPassDescriptor = {
      colorAttachments: [
        {
          view: renderTargetView,
          resolveTarget: context.getCurrentTexture().createView(),
          clearValue: [0.2, 0.2, 0.2, 1],
          loadOp: "clear",
          storeOp: "store"
        }
      ]
    };
    const passEncoder = commandEncoder.beginRenderPass(renderPassDescriptor);
    passEncoder.setPipeline(pipeline);
    passEncoder.draw(3);
    passEncoder.end();
    device.queue.submit([commandEncoder.finish()]);
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
