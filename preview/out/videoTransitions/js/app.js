(() => {
  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/utils/utils.js
  var warningThrown = 0;
  function throwWarning() {
    if (warningThrown > 100) {
      return;
    } else if (warningThrown === 100) {
      console.warn("Curtains: too many warnings thrown, stop logging.");
    } else {
      const args = Array.prototype.slice.call(arguments);
      console.warn.apply(console, args);
    }
    warningThrown++;
  }
  function throwError() {
    const args = Array.prototype.slice.call(arguments);
    console.error.apply(console, args);
  }
  function generateUUID() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
      let r = Math.random() * 16 | 0, v = c === "x" ? r : r & 3 | 8;
      return v.toString(16).toUpperCase();
    });
  }
  function isPowerOf2(value) {
    return (value & value - 1) === 0;
  }
  function lerp(start, end, amount) {
    return (1 - amount) * start + amount * end;
  }

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/core/Scene.js
  var Scene = class {
    constructor(renderer) {
      this.type = "Scene";
      if (!renderer || renderer.type !== "Renderer") {
        throwError(this.type + ": Renderer not passed as first argument", renderer);
      } else if (!renderer.gl) {
        throwError(this.type + ": Renderer WebGL context is undefined", renderer);
      }
      this.renderer = renderer;
      this.gl = renderer.gl;
      this.initStacks();
    }
    /***
     Init our Scene stacks object
     ***/
    initStacks() {
      this.stacks = {
        // planes
        "pingPong": [],
        "renderTargets": [],
        "opaque": [],
        "transparent": [],
        // post processing
        "renderPasses": [],
        "scenePasses": []
      };
    }
    /*** RESET STACKS ***/
    /***
     Reset the plane stacks (used when disposing a plane)
     ***/
    resetPlaneStacks() {
      this.stacks.pingPong = [];
      this.stacks.renderTargets = [];
      this.stacks.opaque = [];
      this.stacks.transparent = [];
      for (let i = 0; i < this.renderer.planes.length; i++) {
        this.addPlane(this.renderer.planes[i]);
      }
    }
    /***
     Reset the shader pass stacks (used when disposing a shader pass)
     ***/
    resetShaderPassStacks() {
      this.stacks.scenePasses = [];
      this.stacks.renderPasses = [];
      for (let i = 0; i < this.renderer.shaderPasses.length; i++) {
        this.renderer.shaderPasses[i].index = i;
        if (this.renderer.shaderPasses[i]._isScenePass) {
          this.stacks.scenePasses.push(this.renderer.shaderPasses[i]);
        } else {
          this.stacks.renderPasses.push(this.renderer.shaderPasses[i]);
        }
      }
      if (this.stacks.scenePasses.length === 0) {
        this.renderer.state.scenePassIndex = null;
      }
    }
    /*** ADDING PLANES ***/
    /***
         Add a plane to our renderTargets stack
    
         params:
         @plane (Plane object): plane to add to our stack
         ***/
    addToRenderTargetsStack(plane) {
      const renderTargetsPlanes = this.renderer.planes.filter((el) => el.type !== "PingPongPlane" && el.target && el.uuid !== plane.uuid);
      let siblingPlaneIndex = -1;
      if (plane.target._depth) {
        for (let i = renderTargetsPlanes.length - 1; i >= 0; i--) {
          if (renderTargetsPlanes[i].target.uuid === plane.target.uuid) {
            siblingPlaneIndex = i + 1;
            break;
          }
        }
      } else {
        siblingPlaneIndex = renderTargetsPlanes.findIndex((el) => el.target.uuid === plane.target.uuid);
      }
      siblingPlaneIndex = Math.max(0, siblingPlaneIndex);
      renderTargetsPlanes.splice(siblingPlaneIndex, 0, plane);
      if (plane.target._depth) {
        renderTargetsPlanes.sort((a, b) => a.index - b.index);
        renderTargetsPlanes.sort((a, b) => b.renderOrder - a.renderOrder);
      } else {
        renderTargetsPlanes.sort((a, b) => b.index - a.index);
        renderTargetsPlanes.sort((a, b) => a.renderOrder - b.renderOrder);
      }
      renderTargetsPlanes.sort((a, b) => a.target.index - b.target.index);
      this.stacks.renderTargets = renderTargetsPlanes;
    }
    /***
         Rebuilds our regular stack (transparent or opaque) with our plane added, ordered by program IDs if programs are shared, geometry IDs and then indexes (first added first drawn)
    
         params:
         @plane (Plane object): plane to add to our stack
    
         returns:
         @planeStack (array): our transparent or opaque stack ready to be applied custom sorting filter
         ***/
    addToRegularPlaneStack(plane) {
      const planeStack = this.renderer.planes.filter((el) => el.type !== "PingPongPlane" && !el.target && el._transparent === plane._transparent && el.uuid !== plane.uuid);
      let siblingPlaneIndex = -1;
      if (plane.shareProgram) {
        for (let i = planeStack.length - 1; i >= 0; i--) {
          if (planeStack[i]._program.id === plane._program.id) {
            siblingPlaneIndex = i + 1;
            break;
          }
        }
      } else {
        for (let i = planeStack.length - 1; i >= 0; i--) {
          if (planeStack[i]._geometry.definition.id === plane._geometry.definition.id) {
            siblingPlaneIndex = i + 1;
            break;
          }
        }
      }
      siblingPlaneIndex = Math.max(0, siblingPlaneIndex);
      planeStack.splice(siblingPlaneIndex, 0, plane);
      planeStack.sort((a, b) => a.index - b.index);
      if (plane.shareProgram) {
        planeStack.sort((a, b) => a._program.id - b._program.id);
      }
      return planeStack;
    }
    /***
         This function will add a plane into one of our 4 stacks : pingPong, renderTargets, transparent and opaque
         - pingPong is just a simple array (ordered by order of creation)
         - renderTargets array is ordered by render target creation order, planes renderOrder value and then planes indexes (order of creation)
         - transparent array is ordered by renderOrder, Z positions, program IDs if programs are shared, geometry IDs and then indexes (first added first drawn)
         - opaque array is ordered by renderOrder, program IDs if programs are shared, geometry IDs and then indexes (first added first drawn)
    
         This is done to improve speed, notably when using shared programs, and reduce GL calls
    
         params:
         @plane (Plane object): plane to add to our scene
         ***/
    addPlane(plane) {
      if (plane.type === "PingPongPlane") {
        this.stacks.pingPong.push(plane);
      } else if (plane.target) {
        this.addToRenderTargetsStack(plane);
      } else {
        if (plane._transparent) {
          const planeStack = this.addToRegularPlaneStack(plane);
          planeStack.sort((a, b) => b.relativeTranslation.z - a.relativeTranslation.z);
          planeStack.sort((a, b) => b.renderOrder - a.renderOrder);
          this.stacks.transparent = planeStack;
        } else {
          const planeStack = this.addToRegularPlaneStack(plane);
          planeStack.sort((a, b) => b.renderOrder - a.renderOrder);
          this.stacks.opaque = planeStack;
        }
      }
    }
    /***
         This function will remove a plane from our scene. This just reset the plane stacks for now.
         Useful if we'd want to change the way our draw stacks work and keep the logic separated from our renderer
    
         params:
         @plane (Plane object): plane to remove from our scene
         ***/
    removePlane(plane) {
      if (plane.type === "PingPongPlane") {
        this.stacks.pingPong = this.stacks.pingPong.filter((el) => el.uuid !== plane.uuid);
      } else if (plane.target) {
        this.stacks.renderTargets = this.stacks.renderTargets.filter((el) => el.uuid !== plane.uuid);
      } else {
        if (plane._transparent) {
          this.stacks.transparent = this.stacks.transparent.filter((el) => el.uuid !== plane.uuid);
        } else {
          this.stacks.opaque = this.stacks.opaque.filter((el) => el.uuid !== plane.uuid);
        }
      }
    }
    /***
         Changing the position of a plane inside the correct plane stack to render it on above or behind the other planes
    
         params:
         @plane (Plane object): the plane that had its renderOrder property updated
         ***/
    setPlaneRenderOrder(plane) {
      if (plane.type === "ShaderPass") {
        this.sortShaderPassStack(plane._isScenePass ? this.stacks.scenePasses : this.stacks.renderPasses);
      } else if (plane.type === "PingPongPlane") {
        return;
      }
      if (plane.target) {
        if (plane.target._depth) {
          this.stacks.renderTargets.sort((a, b) => a.index - b.index);
          this.stacks.renderTargets.sort((a, b) => b.renderOrder - a.renderOrder);
        } else {
          this.stacks.renderTargets.sort((a, b) => b.index - a.index);
          this.stacks.renderTargets.sort((a, b) => a.renderOrder - b.renderOrder);
        }
        this.stacks.renderTargets.sort((a, b) => a.target.index - b.target.index);
      } else {
        const planeStack = plane._transparent ? this.stacks.transparent : this.stacks.opaque;
        const scenePassWithoutDepth = this.stacks.scenePasses.find((pass, index) => pass._isScenePass && !pass._depth && index === 0);
        if (!this.renderer.depth || scenePassWithoutDepth) {
          planeStack.sort((a, b) => b.index - a.index);
          if (plane._transparent) {
            planeStack.sort((a, b) => a.relativeTranslation.z - b.relativeTranslation.z);
          }
          planeStack.sort((a, b) => a.renderOrder - b.renderOrder);
        } else {
          planeStack.sort((a, b) => a.index - b.index);
          if (plane._transparent) {
            planeStack.sort((a, b) => b.relativeTranslation.z - a.relativeTranslation.z);
          }
          planeStack.sort((a, b) => b.renderOrder - a.renderOrder);
        }
      }
    }
    /*** ADDING POST PROCESSING ***/
    /***
         Add a shader pass to the stack
    
         params:
         @shaderPass (ShaderPass object): shaderPass to add to our scene
         ***/
    addShaderPass(shaderPass) {
      if (!shaderPass._isScenePass) {
        this.stacks.renderPasses.push(shaderPass);
        this.sortShaderPassStack(this.stacks.renderPasses);
      } else {
        this.stacks.scenePasses.push(shaderPass);
        this.sortShaderPassStack(this.stacks.scenePasses);
      }
    }
    /***
         This function will remove a shader pass from our scene. This just reset the shaderPass stacks for now.
         Useful if we'd want to change the way our draw stacks work and keep the logic separated from our renderer
    
         params:
         @shaderPass (ShaderPass object): shader pass to remove from our scene
         ***/
    removeShaderPass(shaderPass) {
      this.resetShaderPassStacks();
    }
    /***
         Sorts the shader pass stack by index then by renderOrder property
    
         params:
         @passStack (array): which shader pass stack (scenePasses or renderPasses) to sort
         ***/
    sortShaderPassStack(passStack) {
      passStack.sort((a, b) => a.index - b.index);
      passStack.sort((a, b) => a.renderOrder - b.renderOrder);
    }
    /*** DRAWING SCENE ***/
    /***
     Enable the first Shader pass scene pass
     ***/
    enableShaderPass() {
      if (this.stacks.scenePasses.length && this.stacks.renderPasses.length === 0 && this.renderer.planes.length) {
        this.renderer.state.scenePassIndex = 0;
        this.renderer.bindFrameBuffer(this.stacks.scenePasses[0].target);
      }
    }
    /***
     Draw the render passes
     ***/
    drawRenderPasses() {
      if (this.stacks.scenePasses.length && this.stacks.renderPasses.length && this.renderer.planes.length) {
        this.renderer.state.scenePassIndex = 0;
        this.renderer.bindFrameBuffer(this.stacks.scenePasses[0].target);
      }
      for (let i = 0; i < this.stacks.renderPasses.length; i++) {
        this.stacks.renderPasses[i]._startDrawing();
        this.renderer.clearDepth();
      }
    }
    /***
     Draw the scene passes
     ***/
    drawScenePasses() {
      for (let i = 0; i < this.stacks.scenePasses.length; i++) {
        this.stacks.scenePasses[i]._startDrawing();
      }
    }
    /***
     Loop through the special ping pong planes stack and draw its planes
     ***/
    drawPingPongStack() {
      for (let i = 0; i < this.stacks.pingPong.length; i++) {
        const plane = this.stacks.pingPong[i];
        if (plane) {
          plane._startDrawing();
        }
      }
    }
    /***
     Loop through one of our stack (renderTargets, opaque or transparent objects) and draw its planes
     ***/
    drawStack(stackType) {
      for (let i = 0; i < this.stacks[stackType].length; i++) {
        const plane = this.stacks[stackType][i];
        if (plane) {
          plane._startDrawing();
        }
      }
    }
    /***
     Draw our scene content
     ***/
    draw() {
      this.drawPingPongStack();
      this.enableShaderPass();
      this.drawStack("renderTargets");
      this.drawRenderPasses();
      this.drawStack("transparent");
      this.drawStack("opaque");
      this.drawScenePasses();
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/utils/CacheManager.js
  var CacheManager = class {
    constructor() {
      this.geometries = [];
      this.clear();
    }
    /***
     Clear WebGL context depending cache arrays (used on init and context restoration)
     ***/
    clear() {
      this.textures = [];
      this.programs = [];
    }
    /*** GEOMETRIES ***/
    /***
         Check if this geometry is already in our cached geometries array
    
         params:
         @definitionID (integer): the geometry ID
         ***/
    getGeometryFromID(definitionID) {
      return this.geometries.find((element) => element.id === definitionID);
    }
    /***
         Add a geometry to our cache if not already in it
    
         params:
         @definitionID  (integer): the geometry ID to add to our cache
         @vertices (array): vertices coordinates array to add to our cache
         @uvs (array): uvs coordinates array to add to our cache
         ***/
    addGeometry(definitionID, vertices, uvs) {
      this.geometries.push({
        id: definitionID,
        vertices,
        uvs
      });
    }
    /*** PROGRAMS ***/
    /***
         Compare two shaders strings to detect whether they are equal or not
    
         params:
         @firstShader (string): shader code
         @secondShader (string): shader code
    
         returns:
         @isSameShader (bool): whether both shaders are equal or not
         ***/
    isSameShader(firstShader, secondShader) {
      return firstShader.localeCompare(secondShader) === 0;
    }
    /***
         Returns a program from our cache if this program's vertex and fragment shaders code are the same as the one provided
    
         params:
         @vsCode (string): vertex shader code
         @fsCode (string): fragment shader code
    
         returns:
         @program (Program class object or null): our program if it has been found
         ***/
    getProgramFromShaders(vsCode, fsCode) {
      return this.programs.find((element) => {
        return this.isSameShader(element.vsCode, vsCode) && this.isSameShader(element.fsCode, fsCode);
      });
    }
    /***
         Add a program to our cache
    
         params :
         @program (Program class object) : program to add to our cache
         ***/
    addProgram(program) {
      this.programs.push(program);
    }
    /*** TEXTURES ***/
    /***
         Check if this source is already in our cached textures array
    
         params :
         @source (HTML element) : html image, video or canvas element (only images for now)
         ***/
    getTextureFromSource(source) {
      return this.textures.find((element) => element.source && element.source.src === source.src && element.uuid !== element.uuid);
    }
    /***
         Add a texture to our cache if not already in it
    
         params :
         @texture (Texture class object) : texture to add to our cache
         ***/
    addTexture(texture) {
      const cachedTexture = this.getTextureFromSource(texture.source);
      if (!cachedTexture) {
        this.textures.push(texture);
      }
    }
    /***
         Removes a texture from the cache array
    
         params :
         @texture (Texture class object) : texture to remove from our cache
         ***/
    removeTexture(texture) {
      this.textures = this.textures.filter((element) => element.uuid !== texture.uuid);
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/utils/CallbackQueueManager.js
  var CallbackQueueManager = class {
    constructor() {
      this.clear();
    }
    /***
     Clears our queue array (used on init)
     ***/
    clear() {
      this.queue = [];
    }
    /***
         Adds a callback to our queue list with a timeout of 0
    
         params:
         @callback (function): the callback to execute on next render call
         @keep (bool): whether to keep calling that callback on each rendering call or not (act as a setInterval). Default to false
    
         returns:
         @queueItem: the queue item. Allows to keep a track of it and set its keep property to false when needed
         ***/
    add(callback, keep = false) {
      const queueItem = {
        callback,
        keep,
        timeout: null
        // keep a reference to the timeout so we can safely delete if afterwards
      };
      queueItem.timeout = setTimeout(() => {
        this.queue.push(queueItem);
      }, 0);
      return queueItem;
    }
    /***
     Executes all callbacks in the queue and remove the ones that have their keep property set to false.
     Called at the beginning of each render call
     ***/
    execute() {
      this.queue.map((entry) => {
        if (entry.callback) {
          entry.callback();
        }
        clearTimeout(this.queue.timeout);
      });
      this.queue = this.queue.filter((entry) => entry.keep);
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/core/Renderer.js
  var Renderer = class {
    constructor({
      // inherited from Curtains class object
      alpha,
      antialias,
      premultipliedAlpha,
      depth,
      failIfMajorPerformanceCaveat,
      preserveDrawingBuffer,
      stencil,
      container,
      pixelRatio,
      renderingScale,
      production,
      // callbacks passed by the Curtains class object on instantiation
      onError,
      onContextLost,
      onContextRestored,
      onDisposed,
      onSceneChange
    }) {
      this.type = "Renderer";
      this.alpha = alpha;
      this.antialias = antialias;
      this.premultipliedAlpha = premultipliedAlpha;
      this.depth = depth;
      this.failIfMajorPerformanceCaveat = failIfMajorPerformanceCaveat;
      this.preserveDrawingBuffer = preserveDrawingBuffer;
      this.stencil = stencil;
      this.container = container;
      this.pixelRatio = pixelRatio;
      this._renderingScale = renderingScale;
      this.production = production;
      this.onError = onError;
      this.onContextLost = onContextLost;
      this.onContextRestored = onContextRestored;
      this.onDisposed = onDisposed;
      this.onSceneChange = onSceneChange;
      this.initState();
      this.canvas = document.createElement("canvas");
      const glAttributes = {
        alpha: this.alpha,
        premultipliedAlpha: this.premultipliedAlpha,
        antialias: this.antialias,
        depth: this.depth,
        failIfMajorPerformanceCaveat: this.failIfMajorPerformanceCaveat,
        preserveDrawingBuffer: this.preserveDrawingBuffer,
        stencil: this.stencil
      };
      this.gl = this.canvas.getContext("webgl2", glAttributes);
      this._isWebGL2 = !!this.gl;
      if (!this.gl) {
        this.gl = this.canvas.getContext("webgl", glAttributes) || this.canvas.getContext("experimental-webgl", glAttributes);
      }
      if (!this.gl) {
        if (!this.production) throwWarning(this.type + ": WebGL context could not be created");
        this.state.isActive = false;
        if (this.onError) {
          this.onError();
        }
        return;
      }
      this.initRenderer();
    }
    /***
     Set/reset our context state object
     ***/
    initState() {
      this.state = {
        // if we are currently rendering
        isActive: true,
        isContextLost: true,
        drawingEnabled: true,
        forceRender: false,
        // current program ID
        currentProgramID: null,
        // current geometry drawn
        currentGeometryID: null,
        // whether we should force buffer bindings update
        forceBufferUpdate: false,
        // if we're using depth test or not
        setDepth: null,
        // face culling
        cullFace: null,
        // current frame buffer ID
        frameBufferID: null,
        // current scene pass ID
        scenePassIndex: null,
        // textures
        activeTexture: null,
        unpackAlignment: null,
        flipY: null,
        premultiplyAlpha: null
      };
    }
    /***
     Add a callback queueing manager (execute functions on the next render call, see CallbackQueueManager class object)
     ***/
    initCallbackQueueManager() {
      this.nextRender = new CallbackQueueManager();
    }
    /***
     Init our renderer
     ***/
    initRenderer() {
      this.planes = [];
      this.renderTargets = [];
      this.shaderPasses = [];
      this.state.isContextLost = false;
      this.initCallbackQueueManager();
      this.setBlendFunc();
      this.setDepth(true);
      this.cache = new CacheManager();
      this.scene = new Scene(this);
      this.getExtensions();
      this._contextLostHandler = this.contextLost.bind(this);
      this.canvas.addEventListener("webglcontextlost", this._contextLostHandler, false);
      this._contextRestoredHandler = this.contextRestored.bind(this);
      this.canvas.addEventListener("webglcontextrestored", this._contextRestoredHandler, false);
    }
    /***
     Get all available WebGL extensions based on WebGL used version
     Called on init and on context restoration
     ***/
    getExtensions() {
      this.extensions = [];
      if (this._isWebGL2) {
        this.extensions["EXT_color_buffer_float"] = this.gl.getExtension("EXT_color_buffer_float");
        this.extensions["OES_texture_float_linear"] = this.gl.getExtension("OES_texture_float_linear");
        this.extensions["EXT_texture_filter_anisotropic"] = this.gl.getExtension("EXT_texture_filter_anisotropic");
        this.extensions["WEBGL_lose_context"] = this.gl.getExtension("WEBGL_lose_context");
      } else {
        this.extensions["OES_vertex_array_object"] = this.gl.getExtension("OES_vertex_array_object");
        this.extensions["OES_texture_float"] = this.gl.getExtension("OES_texture_float");
        this.extensions["OES_texture_float_linear"] = this.gl.getExtension("OES_texture_float_linear");
        this.extensions["OES_texture_half_float"] = this.gl.getExtension("OES_texture_half_float");
        this.extensions["OES_texture_half_float_linear"] = this.gl.getExtension("OES_texture_half_float_linear");
        this.extensions["EXT_texture_filter_anisotropic"] = this.gl.getExtension("EXT_texture_filter_anisotropic");
        this.extensions["OES_element_index_uint"] = this.gl.getExtension("OES_element_index_uint");
        this.extensions["OES_standard_derivatives"] = this.gl.getExtension("OES_standard_derivatives");
        this.extensions["EXT_sRGB"] = this.gl.getExtension("EXT_sRGB");
        this.extensions["WEBGL_depth_texture"] = this.gl.getExtension("WEBGL_depth_texture");
        this.extensions["WEBGL_draw_buffers"] = this.gl.getExtension("WEBGL_draw_buffers");
        this.extensions["WEBGL_lose_context"] = this.gl.getExtension("WEBGL_lose_context");
      }
    }
    /*** HANDLING CONTEXT LOST/RESTORE ***/
    /***
     Called when the WebGL context is lost
     ***/
    contextLost(event) {
      this.state.isContextLost = true;
      if (!this.state.isActive) return;
      event.preventDefault();
      this.nextRender.add(() => this.onContextLost && this.onContextLost());
    }
    /***
     Call this method to restore your context
     ***/
    restoreContext() {
      if (!this.state.isActive) return;
      this.initState();
      if (this.gl && this.extensions["WEBGL_lose_context"]) {
        this.extensions["WEBGL_lose_context"].restoreContext();
      } else {
        if (!this.gl && !this.production) {
          throwWarning(this.type + ": Could not restore the context because the context is not defined");
        } else if (!this.extensions["WEBGL_lose_context"] && !this.production) {
          throwWarning(this.type + ": Could not restore the context because the restore context extension is not defined");
        }
        if (this.onError) {
          this.onError();
        }
      }
    }
    /***
         Check that all objects and textures have been restored
    
         returns:
         @isRestored (bool): whether everything has been restored or not
         ***/
    isContextexFullyRestored() {
      let isRestored = true;
      for (let i = 0; i < this.renderTargets.length; i++) {
        if (!this.renderTargets[i].textures[0]._canDraw) {
          isRestored = false;
        }
        break;
      }
      if (isRestored) {
        for (let i = 0; i < this.planes.length; i++) {
          if (!this.planes[i]._canDraw) {
            isRestored = false;
            break;
          } else {
            for (let j = 0; j < this.planes[i].textures.length; j++) {
              if (!this.planes[i].textures[j]._canDraw) {
                isRestored = false;
                break;
              }
            }
          }
        }
      }
      if (isRestored) {
        for (let i = 0; i < this.shaderPasses.length; i++) {
          if (!this.shaderPasses[i]._canDraw) {
            isRestored = false;
            break;
          } else {
            for (let j = 0; j < this.shaderPasses[i].textures.length; j++) {
              if (!this.shaderPasses[i].textures[j]._canDraw) {
                isRestored = false;
                break;
              }
            }
          }
        }
      }
      return isRestored;
    }
    /***
     Called when the WebGL context is restored
     ***/
    contextRestored() {
      this.getExtensions();
      this.setBlendFunc();
      this.setDepth(true);
      this.cache.clear();
      this.scene.initStacks();
      for (let i = 0; i < this.renderTargets.length; i++) {
        this.renderTargets[i]._restoreContext();
      }
      for (let i = 0; i < this.planes.length; i++) {
        this.planes[i]._restoreContext();
      }
      for (let i = 0; i < this.shaderPasses.length; i++) {
        this.shaderPasses[i]._restoreContext();
      }
      const isRestoredQueue = this.nextRender.add(() => {
        const isRestored = this.isContextexFullyRestored();
        if (isRestored) {
          isRestoredQueue.keep = false;
          this.state.isContextLost = false;
          if (this.onContextRestored) {
            this.onContextRestored();
          }
          this.onSceneChange();
          this.needRender();
        }
      }, true);
    }
    /*** SIZING ***/
    /***
     Updates pixelRatio property
     ***/
    setPixelRatio(pixelRatio) {
      this.pixelRatio = pixelRatio;
    }
    /***
     Set/reset container sizes and WebGL viewport sizes
     ***/
    setSize() {
      if (!this.gl) return;
      const containerBoundingRect = this.container.getBoundingClientRect();
      this._boundingRect = {
        width: containerBoundingRect.width * this.pixelRatio,
        height: containerBoundingRect.height * this.pixelRatio,
        top: containerBoundingRect.top * this.pixelRatio,
        left: containerBoundingRect.left * this.pixelRatio
      };
      const isSafari = !!navigator.userAgent.match(/Version\/[\d\.]+.*Safari/);
      const iOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
      if (isSafari && iOS) {
        let getTopOffset = function(el) {
          let topOffset = 0;
          while (el && !isNaN(el.offsetTop)) {
            topOffset += el.offsetTop - el.scrollTop;
            el = el.offsetParent;
          }
          return topOffset;
        };
        this._boundingRect.top = getTopOffset(this.container) * this.pixelRatio;
      }
      this.canvas.style.width = Math.floor(this._boundingRect.width / this.pixelRatio) + "px";
      this.canvas.style.height = Math.floor(this._boundingRect.height / this.pixelRatio) + "px";
      this.canvas.width = Math.floor(this._boundingRect.width * this._renderingScale);
      this.canvas.height = Math.floor(this._boundingRect.height * this._renderingScale);
      this.gl.viewport(0, 0, this.gl.drawingBufferWidth, this.gl.drawingBufferHeight);
    }
    /***
     Resize all our elements: planes, shader passes and render targets
     Their textures will be resized as well
     ***/
    resize() {
      for (let i = 0; i < this.planes.length; i++) {
        if (this.planes[i]._canDraw) {
          this.planes[i].resize();
        }
      }
      for (let i = 0; i < this.shaderPasses.length; i++) {
        if (this.shaderPasses[i]._canDraw) {
          this.shaderPasses[i].resize();
        }
      }
      for (let i = 0; i < this.renderTargets.length; i++) {
        this.renderTargets[i].resize();
      }
      this.needRender();
    }
    /*** CLEAR SCENE ***/
    /***
     Clear our WebGL scene colors and depth
     ***/
    clear() {
      this.gl.clear(this.gl.COLOR_BUFFER_BIT | this.gl.DEPTH_BUFFER_BIT);
    }
    /***
     Clear our WebGL scene depth
     ***/
    clearDepth() {
      this.gl.clear(this.gl.DEPTH_BUFFER_BIT);
    }
    /***
     Clear our WebGL scene colors and depth
     ***/
    clearColor() {
      this.gl.clear(this.gl.COLOR_BUFFER_BIT);
    }
    /*** FRAME BUFFER OBJECTS ***/
    /***
         Called to bind or unbind a FBO
    
         params:
         @frameBuffer (frameBuffer): if frameBuffer is not null, bind it, unbind it otherwise
         @cancelClear (bool / undefined): if we should cancel clearing the frame buffer (typically on init & resize)
         ***/
    bindFrameBuffer(frameBuffer, cancelClear) {
      let bufferId = null;
      if (frameBuffer) {
        bufferId = frameBuffer.index;
        if (bufferId !== this.state.frameBufferID) {
          this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, frameBuffer._frameBuffer);
          this.gl.viewport(0, 0, frameBuffer._size.width, frameBuffer._size.height);
          if (frameBuffer._shouldClear && !cancelClear) {
            this.clear();
          }
        }
      } else if (this.state.frameBufferID !== null) {
        this.gl.bindFramebuffer(this.gl.FRAMEBUFFER, null);
        this.gl.viewport(0, 0, this.gl.drawingBufferWidth, this.gl.drawingBufferHeight);
      }
      this.state.frameBufferID = bufferId;
    }
    /*** DEPTH ***/
    /***
         Called to set whether the renderer will handle depth test or not
         Depth test is enabled by default
    
         params:
         @setDepth (boolean): if we should enable or disable the depth test
         ***/
    setDepth(setDepth) {
      if (setDepth && !this.state.depthTest) {
        this.state.depthTest = setDepth;
        this.gl.enable(this.gl.DEPTH_TEST);
      } else if (!setDepth && this.state.depthTest) {
        this.state.depthTest = setDepth;
        this.gl.disable(this.gl.DEPTH_TEST);
      }
    }
    /*** BLEND FUNC ***/
    /***
     Called to set the blending function (transparency)
     ***/
    setBlendFunc() {
      this.gl.enable(this.gl.BLEND);
      if (this.premultipliedAlpha) {
        this.gl.blendFuncSeparate(this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA, this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA);
      } else {
        this.gl.blendFuncSeparate(this.gl.SRC_ALPHA, this.gl.ONE_MINUS_SRC_ALPHA, this.gl.ONE, this.gl.ONE_MINUS_SRC_ALPHA);
      }
    }
    /*** FACE CULLING ***/
    /***
         Called to set whether we should cull an object face or not
    
         params:
         @cullFace (boolean): what face we should cull
         ***/
    setFaceCulling(cullFace) {
      if (this.state.cullFace !== cullFace) {
        this.state.cullFace = cullFace;
        if (cullFace === "none") {
          this.gl.disable(this.gl.CULL_FACE);
        } else {
          const faceCulling = cullFace === "front" ? this.gl.FRONT : this.gl.BACK;
          this.gl.enable(this.gl.CULL_FACE);
          this.gl.cullFace(faceCulling);
        }
      }
    }
    /***
         Tell WebGL to use the specified program if it's not already in use
    
         params:
         @program (object): a program object
         ***/
    useProgram(program) {
      if (this.state.currentProgramID === null || this.state.currentProgramID !== program.id) {
        this.gl.useProgram(program.program);
        this.state.currentProgramID = program.id;
      }
    }
    /*** PLANES ***/
    /***
         Removes a Plane element (that has already been disposed) from the scene and the planes array
    
         params:
         @plane (Plane object): the plane to remove
         ***/
    removePlane(plane) {
      if (!this.gl) return;
      this.planes = this.planes.filter((element) => element.uuid !== plane.uuid);
      this.scene.removePlane(plane);
      plane = null;
      if (this.gl) this.clear();
      this.onSceneChange();
    }
    /*** POST PROCESSING ***/
    /***
         Completely remove a RenderTarget element
    
         params:
         @renderTarget (RenderTarget object): the render target to remove
         ***/
    removeRenderTarget(renderTarget) {
      if (!this.gl) return;
      let hasPlane = this.planes.find((plane) => plane.type !== "PingPongPlane" && plane.target && plane.target.uuid === renderTarget.uuid);
      for (let i = 0; i < this.planes.length; i++) {
        if (this.planes[i].target && this.planes[i].target.uuid === renderTarget.uuid) {
          this.planes[i].target = null;
        }
      }
      this.renderTargets = this.renderTargets.filter((element) => element.uuid !== renderTarget.uuid);
      for (let i = 0; i < this.renderTargets.length; i++) {
        this.renderTargets[i].index = i;
      }
      renderTarget = null;
      if (this.gl) this.clear();
      if (hasPlane) {
        this.scene.resetPlaneStacks();
      }
      this.onSceneChange();
    }
    /*** SHADER PASSES ***/
    /***
         Removes a ShaderPass element (that has already been disposed) from the scene and the shaderPasses array
    
         params:
         @shaderPass (ShaderPass object): the shader pass to remove
         ***/
    removeShaderPass(shaderPass) {
      if (!this.gl) return;
      this.shaderPasses = this.shaderPasses.filter((element) => element.uuid !== shaderPass.uuid);
      this.scene.removeShaderPass(shaderPass);
      shaderPass = null;
      if (this.gl) this.clear();
      this.onSceneChange();
    }
    /***
     Enables the render loop
     ***/
    enableDrawing() {
      this.state.drawingEnabled = true;
    }
    /***
     Disables the render loop
     ***/
    disableDrawing() {
      this.state.drawingEnabled = false;
    }
    /***
     Forces the rendering of the next frame, even if disabled
     ***/
    needRender() {
      this.state.forceRender = true;
    }
    /***
     Called at each draw call to render our scene and its content
     Also execute our nextRender callback queue
     ***/
    render() {
      if (!this.gl) return;
      this.clear();
      this.state.currentGeometryID = null;
      this.scene.draw();
    }
    /*** DISPOSING ***/
    /***
     Delete all cached programs
     ***/
    deletePrograms() {
      for (let i = 0; i < this.cache.programs.length; i++) {
        const program = this.cache.programs[i];
        this.gl.deleteProgram(program.program);
      }
    }
    /***
     Dispose our WebGL context and all its objects
     ***/
    dispose() {
      if (!this.gl) return;
      this.state.isActive = false;
      while (this.planes.length > 0) {
        this.removePlane(this.planes[0]);
      }
      while (this.shaderPasses.length > 0) {
        this.removeShaderPass(this.shaderPasses[0]);
      }
      while (this.renderTargets.length > 0) {
        this.removeRenderTarget(this.renderTargets[0]);
      }
      let disposeQueue = this.nextRender.add(() => {
        if (this.planes.length === 0 && this.shaderPasses.length === 0 && this.renderTargets.length === 0) {
          disposeQueue.keep = false;
          this.deletePrograms();
          this.clear();
          this.canvas.removeEventListener("webgllost", this._contextLostHandler, false);
          this.canvas.removeEventListener("webglrestored", this._contextRestoredHandler, false);
          if (this.gl && this.extensions["WEBGL_lose_context"]) {
            this.extensions["WEBGL_lose_context"].loseContext();
          }
          this.canvas.width = this.canvas.width;
          this.gl = null;
          this.container.removeChild(this.canvas);
          this.container = null;
          this.canvas = null;
          this.onDisposed && this.onDisposed();
        }
      }, true);
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/utils/ScrollManager.js
  var ScrollManager = class {
    constructor({
      xOffset = 0,
      yOffset = 0,
      lastXDelta = 0,
      lastYDelta = 0,
      shouldWatch = true,
      onScroll = () => {
      }
    } = {}) {
      this.xOffset = xOffset;
      this.yOffset = yOffset;
      this.lastXDelta = lastXDelta;
      this.lastYDelta = lastYDelta;
      this.shouldWatch = shouldWatch;
      this.onScroll = onScroll;
      this.handler = this.scroll.bind(this, true);
      if (this.shouldWatch) {
        window.addEventListener("scroll", this.handler, {
          passive: true
        });
      }
    }
    /***
     Called by the scroll event listener
     ***/
    scroll() {
      this.updateScrollValues(window.pageXOffset, window.pageYOffset);
    }
    /***
         Updates the scroll manager X and Y scroll values as well as last X and Y deltas
         Internally called by the scroll handler
         Could be called externally as well if the user wants to handle the scroll by himself
    
         params:
         @x (float): scroll value along X axis
         @y (float): scroll value along Y axis
         ***/
    updateScrollValues(x, y) {
      const lastScrollXValue = this.xOffset;
      this.xOffset = x;
      this.lastXDelta = lastScrollXValue - this.xOffset;
      const lastScrollYValue = this.yOffset;
      this.yOffset = y;
      this.lastYDelta = lastScrollYValue - this.yOffset;
      if (this.onScroll) {
        this.onScroll(this.lastXDelta, this.lastYDelta);
      }
    }
    /***
     Dispose our scroll manager (just remove our event listner if it had been added previously)
     ***/
    dispose() {
      if (this.shouldWatch) {
        window.removeEventListener("scroll", this.handler, {
          passive: true
        });
      }
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/core/Curtains.js
  var Curtains = class {
    constructor({
      // renderer container
      container,
      // webgl params
      alpha = true,
      premultipliedAlpha = false,
      antialias = true,
      depth = true,
      failIfMajorPerformanceCaveat = true,
      preserveDrawingBuffer = false,
      stencil = false,
      autoResize = true,
      autoRender = true,
      watchScroll = true,
      pixelRatio = window.devicePixelRatio || 1,
      renderingScale = 1,
      production = false
    } = {}) {
      this.type = "Curtains";
      this._autoResize = autoResize;
      this._autoRender = autoRender;
      this._watchScroll = watchScroll;
      this.pixelRatio = pixelRatio;
      renderingScale = isNaN(renderingScale) ? 1 : parseFloat(renderingScale);
      this._renderingScale = Math.max(0.25, Math.min(1, renderingScale));
      this.premultipliedAlpha = premultipliedAlpha;
      this.alpha = alpha;
      this.antialias = antialias;
      this.depth = depth;
      this.failIfMajorPerformanceCaveat = failIfMajorPerformanceCaveat;
      this.preserveDrawingBuffer = preserveDrawingBuffer;
      this.stencil = stencil;
      this.production = production;
      this.errors = false;
      if (container) {
        this.setContainer(container);
      } else if (!this.production) {
        throwWarning(this.type + ": no container provided in the initial parameters. Use setContainer() method to set one later and initialize the WebGL context");
      }
    }
    /***
         Set up our Curtains container and start initializing everything
         Called on Curtains instancing if a params container has been provided, could be call afterwards else
         Useful with JS frameworks to init our Curtains class globally and then set the container in a canvas component afterwards to fully instantiate everything
    
         params:
         @container (HTML element or string): the container HTML element or ID that will hold our canvas
         ***/
    setContainer(container) {
      if (!container) {
        let container2 = document.createElement("div");
        container2.setAttribute("id", "curtains-canvas");
        document.body.appendChild(container2);
        this.container = container2;
        if (!this.production) throwWarning('Curtains: no valid container HTML element or ID provided, created a div with "curtains-canvas" ID instead');
      } else {
        if (typeof container === "string") {
          container = document.getElementById(container);
          if (!container) {
            let container2 = document.createElement("div");
            container2.setAttribute("id", "curtains-canvas");
            document.body.appendChild(container2);
            this.container = container2;
            if (!this.production) throwWarning('Curtains: no valid container HTML element or ID provided, created a div with "curtains-canvas" ID instead');
          } else {
            this.container = container;
          }
        } else if (container instanceof Element) {
          this.container = container;
        }
      }
      this._initCurtains();
    }
    /***
     Initialize everything that the class will need: WebGL renderer, scroll manager, sizes, listeners
     Then starts our animation frame loop if needed
     ***/
    _initCurtains() {
      this.planes = [];
      this.renderTargets = [];
      this.shaderPasses = [];
      this._initRenderer();
      if (!this.gl) return;
      this._initScroll();
      this._setSize();
      this._addListeners();
      this.container.appendChild(this.canvas);
      console.log("curtains.js - v7.3");
      this._animationFrameID = null;
      if (this._autoRender) {
        this._animate();
      }
    }
    /*** WEBGL CONTEXT ***/
    /***
     Initialize the Renderer class object
     ***/
    _initRenderer() {
      this.renderer = new Renderer({
        alpha: this.alpha,
        antialias: this.antialias,
        premultipliedAlpha: this.premultipliedAlpha,
        depth: this.depth,
        failIfMajorPerformanceCaveat: this.failIfMajorPerformanceCaveat,
        preserveDrawingBuffer: this.preserveDrawingBuffer,
        stencil: this.stencil,
        container: this.container,
        pixelRatio: this.pixelRatio,
        renderingScale: this._renderingScale,
        production: this.production,
        onError: () => this._onRendererError(),
        onContextLost: () => this._onRendererContextLost(),
        onContextRestored: () => this._onRendererContextRestored(),
        onDisposed: () => this._onRendererDisposed(),
        // keep sync between renderer planes, shader passes and render targets arrays and the Curtains ones
        onSceneChange: () => this._keepSync()
      });
      this.gl = this.renderer.gl;
      this.canvas = this.renderer.canvas;
    }
    /***
     Force our renderer to restore the WebGL context
     ***/
    restoreContext() {
      this.renderer.restoreContext();
    }
    /***
     This just handles our drawing animation frame
     ***/
    _animate() {
      this.render();
      this._animationFrameID = window.requestAnimationFrame(this._animate.bind(this));
    }
    /*** RENDERING ***/
    /***
     Enables rendering
     ***/
    enableDrawing() {
      this.renderer.enableDrawing();
    }
    /***
     Disables rendering
     ***/
    disableDrawing() {
      this.renderer.disableDrawing();
    }
    /***
     Forces the rendering of the next frame, even if disabled
     ***/
    needRender() {
      this.renderer.needRender();
    }
    /***
         Executes a callback on next frame
    
         params:
         @callback (function): callback to execute on next frame
         ***/
    nextRender(callback) {
      this.renderer.nextRender.add(callback);
    }
    /***
     Clear our WebGL renderer colors and depth buffers
     ***/
    clear() {
      this.renderer && this.renderer.clear();
    }
    /***
     Clear our WebGL renderer depth buffer
     ***/
    clearDepth() {
      this.renderer && this.renderer.clearDepth();
    }
    /***
     Clear our WebGL renderer color buffer
     ***/
    clearColor() {
      this.renderer && this.renderer.clearColor();
    }
    /***
         Check whether the created context is WebGL2
    
         return:
         @isWebGL2 (bool): whether the created WebGL context is 2.0 or not
         ***/
    isWebGL2() {
      return this.gl ? this.renderer._isWebGL2 : false;
    }
    /***
     Tells our renderer to render the scene if the drawing is enabled
     ***/
    render() {
      this.renderer.nextRender.execute();
      if (!this.renderer.state.drawingEnabled && !this.renderer.state.forceRender) {
        return;
      }
      if (this.renderer.state.forceRender) {
        this.renderer.state.forceRender = false;
      }
      if (this._onRenderCallback) {
        this._onRenderCallback();
      }
      this.renderer.render();
    }
    /*** LISTENERS ***/
    /***
     Adds our resize event listener if needed
     ***/
    _addListeners() {
      this._resizeHandler = null;
      if (this._autoResize) {
        this._resizeHandler = this.resize.bind(this, true);
        window.addEventListener("resize", this._resizeHandler, false);
      }
    }
    /*** SIZING ***/
    /***
     Set the pixel ratio property and update everything by calling the resize() method
     ***/
    setPixelRatio(pixelRatio, triggerCallback) {
      this.pixelRatio = parseFloat(Math.max(pixelRatio, 1)) || 1;
      this.renderer.setPixelRatio(pixelRatio);
      this.resize(triggerCallback);
    }
    /***
     Set our renderer container and canvas sizes and update the scroll values
     ***/
    _setSize() {
      this.renderer.setSize();
      if (this._scrollManager.shouldWatch) {
        this._scrollManager.xOffset = window.pageXOffset;
        this._scrollManager.yOffset = window.pageYOffset;
      }
    }
    /***
         Useful to get our container bounding rectangle without triggering a reflow/layout
    
         returns :
         @boundingRectangle (object): an object containing our container bounding rectangle (width, height, top and left properties)
         ***/
    getBoundingRect() {
      return this.renderer._boundingRect;
    }
    /***
         Resize our container and the renderer
    
         params:
         @triggerCallback (bool): Whether we should trigger onAfterResize callback
         ***/
    resize(triggerCallback) {
      if (!this.gl) return;
      this._setSize();
      this.renderer.resize();
      this.nextRender(() => {
        if (this._onAfterResizeCallback && triggerCallback) {
          this._onAfterResizeCallback();
        }
      });
    }
    /*** SCROLL ***/
    /***
     Init our ScrollManager class object
     ***/
    _initScroll() {
      this._scrollManager = new ScrollManager({
        // init values
        xOffset: window.pageXOffset,
        yOffset: window.pageYOffset,
        lastXDelta: 0,
        lastYDelta: 0,
        shouldWatch: this._watchScroll,
        onScroll: (lastXDelta, lastYDelta) => this._updateScroll(lastXDelta, lastYDelta)
      });
    }
    /***
     Handles the different values associated with a scroll event (scroll and delta values)
     If no plane watch the scroll then those values won't be retrieved to avoid unnecessary reflow calls
     If at least a plane is watching, update all watching planes positions based on the scroll values
     And force render for at least one frame to actually update the scene
     ***/
    _updateScroll(lastXDelta, lastYDelta) {
      for (let i = 0; i < this.planes.length; i++) {
        if (this.planes[i].watchScroll) {
          this.planes[i].updateScrollPosition(lastXDelta, lastYDelta);
        }
      }
      this.renderer.needRender();
      this._onScrollCallback && this._onScrollCallback();
    }
    /***
         Updates the scroll manager X and Y scroll values as well as last X and Y deltas
         Internally called by the scroll handler if at least one plane is watching the scroll
         Could be called externally as well if the user wants to handle the scroll by himself
    
         params:
         @x (float): scroll value along X axis
         @y (float): scroll value along Y axis
         ***/
    updateScrollValues(x, y) {
      this._scrollManager.updateScrollValues(x, y);
    }
    /***
         Returns last delta scroll values
    
         returns:
         @delta (object): an object containing X and Y last delta values
         ***/
    getScrollDeltas() {
      return {
        x: this._scrollManager.lastXDelta,
        y: this._scrollManager.lastYDelta
      };
    }
    /***
         Returns last window scroll values
    
         returns:
         @scrollValues (object): an object containing X and Y last scroll values
         ***/
    getScrollValues() {
      return {
        x: this._scrollManager.xOffset,
        y: this._scrollManager.yOffset
      };
    }
    /*** ADDING / REMOVING OBJECTS TO THE RENDERER ***/
    /***
     Always keep sync between renderer and Curtains scene objects when adding/removing objects
     ***/
    _keepSync() {
      this.planes = this.renderer.planes;
      this.shaderPasses = this.renderer.shaderPasses;
      this.renderTargets = this.renderer.renderTargets;
    }
    /*** UTILS ***/
    /***
     Linear interpolation helper defined in utils
     ***/
    lerp(start, end, amount) {
      return lerp(start, end, amount);
    }
    /*** EVENTS ***/
    /***
         This is called each time our container has been resized
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our Curtains element to handle chaining
         ***/
    onAfterResize(callback) {
      if (callback) {
        this._onAfterResizeCallback = callback;
      }
      return this;
    }
    /***
         This is called when an error has been detected
    
         params:
         @callback (function): a function to execute
    
         returns:
         @this: our Curtains element to handle chaining
         ***/
    onError(callback) {
      if (callback) {
        this._onErrorCallback = callback;
      }
      return this;
    }
    /***
     This triggers the onError callback and is called by the renderer when an error has been detected
     ***/
    _onRendererError() {
      setTimeout(() => {
        if (this._onErrorCallback && !this.errors) {
          this._onErrorCallback();
        }
        this.errors = true;
      }, 0);
    }
    /***
         This is called once our context has been lost
    
         params:
         @callback (function): a function to execute
    
         returns:
         @this: our Curtains element to handle chaining
         ***/
    onContextLost(callback) {
      if (callback) {
        this._onContextLostCallback = callback;
      }
      return this;
    }
    /***
     This triggers the onContextLost callback and is called by the renderer when the context has been lost
     ***/
    _onRendererContextLost() {
      this._onContextLostCallback && this._onContextLostCallback();
    }
    /***
         This is called once our context has been restored
    
         params:
         @callback (function): a function to execute
    
         returns:
         @this: our Curtains element to handle chaining
         ***/
    onContextRestored(callback) {
      if (callback) {
        this._onContextRestoredCallback = callback;
      }
      return this;
    }
    /***
     This triggers the onContextRestored callback and is called by the renderer when the context has been restored
     ***/
    _onRendererContextRestored() {
      this._onContextRestoredCallback && this._onContextRestoredCallback();
    }
    /***
         This is called once at each request animation frame call
    
         params:
         @callback (function): a function to execute
    
         returns:
         @this: our Curtains element to handle chaining
         ***/
    onRender(callback) {
      if (callback) {
        this._onRenderCallback = callback;
      }
      return this;
    }
    /***
         This is called each time window is scrolled and if our scrollManager is active
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our Curtains element to handle chaining
         ***/
    onScroll(callback) {
      if (callback) {
        this._onScrollCallback = callback;
      }
      return this;
    }
    /*** DESTROYING ***/
    /***
     Dispose everything
     ***/
    dispose() {
      this.renderer.dispose();
    }
    /***
     This is called when the renderer has finished disposing all the WebGL stuff
     ***/
    _onRendererDisposed() {
      this._animationFrameID && window.cancelAnimationFrame(this._animationFrameID);
      this._resizeHandler && window.removeEventListener("resize", this._resizeHandler, false);
      this._scrollManager && this._scrollManager.dispose();
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/core/Uniforms.js
  var Uniforms = class {
    constructor(renderer, program, shared, uniforms) {
      this.type = "Uniforms";
      if (!renderer || renderer.type !== "Renderer") {
        throwError(this.type + ": Renderer not passed as first argument", renderer);
      } else if (!renderer.gl) {
        throwError(this.type + ": Renderer WebGL context is undefined", renderer);
      }
      this.renderer = renderer;
      this.gl = renderer.gl;
      this.program = program;
      this.shared = shared;
      this.uniforms = {};
      if (uniforms) {
        for (const key in uniforms) {
          const uniform = uniforms[key];
          this.uniforms[key] = {
            name: uniform.name,
            type: uniform.type,
            // clone value if possible, use original value else
            value: uniform.value.clone && typeof uniform.value.clone === "function" ? uniform.value.clone() : uniform.value,
            update: null
          };
        }
      }
    }
    /***
         Set uniforms WebGL function based on their types
    
         params :
         @uniform (object): the uniform
         ***/
    handleUniformSetting(uniform) {
      switch (uniform.type) {
        case "1i":
          uniform.update = this.setUniform1i.bind(this);
          break;
        case "1iv":
          uniform.update = this.setUniform1iv.bind(this);
          break;
        case "1f":
          uniform.update = this.setUniform1f.bind(this);
          break;
        case "1fv":
          uniform.update = this.setUniform1fv.bind(this);
          break;
        case "2i":
          uniform.update = this.setUniform2i.bind(this);
          break;
        case "2iv":
          uniform.update = this.setUniform2iv.bind(this);
          break;
        case "2f":
          uniform.update = this.setUniform2f.bind(this);
          break;
        case "2fv":
          uniform.update = this.setUniform2fv.bind(this);
          break;
        case "3i":
          uniform.update = this.setUniform3i.bind(this);
          break;
        case "3iv":
          uniform.update = this.setUniform3iv.bind(this);
          break;
        case "3f":
          uniform.update = this.setUniform3f.bind(this);
          break;
        case "3fv":
          uniform.update = this.setUniform3fv.bind(this);
          break;
        case "4i":
          uniform.update = this.setUniform4i.bind(this);
          break;
        case "4iv":
          uniform.update = this.setUniform4iv.bind(this);
          break;
        case "4f":
          uniform.update = this.setUniform4f.bind(this);
          break;
        case "4fv":
          uniform.update = this.setUniform4fv.bind(this);
          break;
        case "mat2":
          uniform.update = this.setUniformMatrix2fv.bind(this);
          break;
        case "mat3":
          uniform.update = this.setUniformMatrix3fv.bind(this);
          break;
        case "mat4":
          uniform.update = this.setUniformMatrix4fv.bind(this);
          break;
        default:
          if (!this.renderer.production) throwWarning(this.type + ": This uniform type is not handled : ", uniform.type);
      }
    }
    /***
         Auto detect the format of the uniform (check if its a float, an integer, a Vector, a Matrix, an array...)
         Also set a lastValue property that we'll use to compare to our value property and update the uniform if it changed
    
         params :
         @uniform (object): the uniform
         ***/
    setInternalFormat(uniform) {
      if (uniform.value.type === "Vec2") {
        uniform._internalFormat = "Vec2";
        uniform.lastValue = uniform.value.clone();
      } else if (uniform.value.type === "Vec3") {
        uniform._internalFormat = "Vec3";
        uniform.lastValue = uniform.value.clone();
      } else if (uniform.value.type === "Mat4") {
        uniform._internalFormat = "Mat4";
        uniform.lastValue = uniform.value.clone();
      } else if (uniform.value.type === "Quat") {
        uniform._internalFormat = "Quat";
        uniform.lastValue = uniform.value.clone();
      } else if (Array.isArray(uniform.value)) {
        uniform._internalFormat = "array";
        uniform.lastValue = Array.from(uniform.value);
      } else if (uniform.value.constructor === Float32Array) {
        uniform._internalFormat = "mat";
        uniform.lastValue = uniform.value;
      } else {
        uniform._internalFormat = "float";
        uniform.lastValue = uniform.value;
      }
    }
    /***
     This inits our uniforms
     Sets its internal format and type if not provided then upload the uniform
     ***/
    setUniforms() {
      if (this.uniforms) {
        for (const key in this.uniforms) {
          let uniform = this.uniforms[key];
          uniform.location = this.gl.getUniformLocation(this.program, uniform.name);
          if (!uniform._internalFormat) {
            this.setInternalFormat(uniform);
          }
          if (!uniform.type) {
            if (uniform._internalFormat === "Vec2") {
              uniform.type = "2f";
            } else if (uniform._internalFormat === "Vec3") {
              uniform.type = "3f";
            } else if (uniform._internalFormat === "Mat4") {
              uniform.type = "mat4";
            } else if (uniform._internalFormat === "array") {
              if (uniform.value.length === 4) {
                uniform.type = "4f";
                if (!this.renderer.production) throwWarning(this.type + ": No uniform type declared for " + uniform.name + ", applied a 4f (array of 4 floats) uniform type");
              } else if (uniform.value.length === 3) {
                uniform.type = "3f";
                if (!this.renderer.production) throwWarning(this.type + ": No uniform type declared for " + uniform.name + ", applied a 3f (array of 3 floats) uniform type");
              } else if (uniform.value.length === 2) {
                uniform.type = "2f";
                if (!this.renderer.production) throwWarning(this.type + ": No uniform type declared for " + uniform.name + ", applied a 2f (array of 2 floats) uniform type");
              }
            } else if (uniform._internalFormat === "mat") {
              if (uniform.value.length === 16) {
                uniform.type = "mat4";
                if (!this.renderer.production) throwWarning(this.type + ": No uniform type declared for " + uniform.name + ", applied a mat4 (4x4 matrix array) uniform type");
              } else if (uniform.value.length === 9) {
                uniform.type = "mat3";
                if (!this.renderer.production) throwWarning(this.type + ": No uniform type declared for " + uniform.name + ", applied a mat3 (3x3 matrix array) uniform type");
              } else if (uniform.value.length === 4) {
                uniform.type = "mat2";
                if (!this.renderer.production) throwWarning(this.type + ": No uniform type declared for " + uniform.name + ", applied a mat2 (2x2 matrix array) uniform type");
              }
            } else {
              uniform.type = "1f";
              if (!this.renderer.production) throwWarning(this.type + ": No uniform type declared for " + uniform.name + ", applied a 1f (float) uniform type");
            }
          }
          this.handleUniformSetting(uniform);
          uniform.update && uniform.update(uniform);
        }
      }
    }
    /***
     This updates all uniforms of an object that were set by the user
     It is called at each draw call
     ***/
    updateUniforms() {
      if (this.uniforms) {
        for (const key in this.uniforms) {
          const uniform = this.uniforms[key];
          let shouldUpdate = false;
          if (!this.shared) {
            if (uniform._internalFormat === "Vec2") {
              if (!uniform.value.equals(uniform.lastValue)) {
                shouldUpdate = true;
                uniform.lastValue.copy(uniform.value);
              }
            } else if (uniform._internalFormat === "Vec3") {
              if (!uniform.value.equals(uniform.lastValue)) {
                shouldUpdate = true;
                uniform.lastValue.copy(uniform.value);
              }
            } else if (uniform._internalFormat === "Quat") {
              if (!uniform.value.equals(uniform.lastValue)) {
                shouldUpdate = true;
                uniform.lastValue.copy(uniform.value);
              }
            } else if (!uniform.value.length) {
              if (uniform.value !== uniform.lastValue) {
                shouldUpdate = true;
                uniform.lastValue = uniform.value;
              }
            } else if (JSON.stringify(uniform.value) !== JSON.stringify(uniform.lastValue)) {
              shouldUpdate = true;
              uniform.lastValue = Array.from(uniform.value);
            }
          } else {
            shouldUpdate = true;
          }
          if (shouldUpdate) {
            uniform.update && uniform.update(uniform);
          }
        }
      }
    }
    /***
         Use appropriate WebGL uniform setting function based on the uniform type
    
         params :
         @uniform (object): the uniform
         ***/
    setUniform1i(uniform) {
      this.gl.uniform1i(uniform.location, uniform.value);
    }
    setUniform1iv(uniform) {
      this.gl.uniform1iv(uniform.location, uniform.value);
    }
    setUniform1f(uniform) {
      this.gl.uniform1f(uniform.location, uniform.value);
    }
    setUniform1fv(uniform) {
      this.gl.uniform1fv(uniform.location, uniform.value);
    }
    setUniform2i(uniform) {
      uniform._internalFormat === "Vec2" ? this.gl.uniform2i(uniform.location, uniform.value.x, uniform.value.y) : this.gl.uniform2i(uniform.location, uniform.value[0], uniform.value[1]);
    }
    setUniform2iv(uniform) {
      uniform._internalFormat === "Vec2" ? this.gl.uniform2iv(uniform.location, [uniform.value.x, uniform.value.y]) : this.gl.uniform2iv(uniform.location, uniform.value);
    }
    setUniform2f(uniform) {
      uniform._internalFormat === "Vec2" ? this.gl.uniform2f(uniform.location, uniform.value.x, uniform.value.y) : this.gl.uniform2f(uniform.location, uniform.value[0], uniform.value[1]);
    }
    setUniform2fv(uniform) {
      uniform._internalFormat === "Vec2" ? this.gl.uniform2fv(uniform.location, [uniform.value.x, uniform.value.y]) : this.gl.uniform2fv(uniform.location, uniform.value);
    }
    setUniform3i(uniform) {
      uniform._internalFormat === "Vec3" ? this.gl.uniform3i(uniform.location, uniform.value.x, uniform.value.y, uniform.value.z) : this.gl.uniform3i(uniform.location, uniform.value[0], uniform.value[1], uniform.value[2]);
    }
    setUniform3iv(uniform) {
      uniform._internalFormat === "Vec3" ? this.gl.uniform3iv(uniform.location, [uniform.value.x, uniform.value.y, uniform.value.z]) : this.gl.uniform3iv(uniform.location, uniform.value);
    }
    setUniform3f(uniform) {
      uniform._internalFormat === "Vec3" ? this.gl.uniform3f(uniform.location, uniform.value.x, uniform.value.y, uniform.value.z) : this.gl.uniform3f(uniform.location, uniform.value[0], uniform.value[1], uniform.value[2]);
    }
    setUniform3fv(uniform) {
      uniform._internalFormat === "Vec3" ? this.gl.uniform3fv(uniform.location, [uniform.value.x, uniform.value.y, uniform.value.z]) : this.gl.uniform3fv(uniform.location, uniform.value);
    }
    setUniform4i(uniform) {
      uniform._internalFormat === "Quat" ? this.gl.uniform4i(uniform.location, uniform.value.elements[0], uniform.value.elements[1], uniform.value.elements[2], uniform.value[3]) : this.gl.uniform4i(uniform.location, uniform.value[0], uniform.value[1], uniform.value[2], uniform.value[3]);
    }
    setUniform4iv(uniform) {
      uniform._internalFormat === "Quat" ? this.gl.uniform4iv(uniform.location, [uniform.value.elements[0], uniform.value.elements[1], uniform.value.elements[2], uniform.value[3]]) : this.gl.uniform4iv(uniform.location, uniform.value);
    }
    setUniform4f(uniform) {
      uniform._internalFormat === "Quat" ? this.gl.uniform4f(uniform.location, uniform.value.elements[0], uniform.value.elements[1], uniform.value.elements[2], uniform.value[3]) : this.gl.uniform4f(uniform.location, uniform.value[0], uniform.value[1], uniform.value[2], uniform.value[3]);
    }
    setUniform4fv(uniform) {
      uniform._internalFormat === "Quat" ? this.gl.uniform4fv(uniform.location, [uniform.value.elements[0], uniform.value.elements[1], uniform.value.elements[2], uniform.value[3]]) : this.gl.uniform4fv(uniform.location, uniform.value);
    }
    setUniformMatrix2fv(uniform) {
      this.gl.uniformMatrix2fv(uniform.location, false, uniform.value);
    }
    setUniformMatrix3fv(uniform) {
      this.gl.uniformMatrix3fv(uniform.location, false, uniform.value);
    }
    setUniformMatrix4fv(uniform) {
      uniform._internalFormat === "Mat4" ? this.gl.uniformMatrix4fv(uniform.location, false, uniform.value.elements) : this.gl.uniformMatrix4fv(uniform.location, false, uniform.value);
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/shaders/chunks/precision.medium.glsl.js
  var precisionMedium = `
precision mediump float;
`;
  var precision_medium_glsl_default = precisionMedium.replace(/\n/g, "");

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/shaders/chunks/default.attributes.glsl.js
  var defaultAttributes = `
attribute vec3 aVertexPosition;
attribute vec2 aTextureCoord;
`;
  var default_attributes_glsl_default = defaultAttributes.replace(/\n/g, "");

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/shaders/chunks/default.varyings.glsl.js
  var defaultVaryings = `
varying vec3 vVertexPosition;
varying vec2 vTextureCoord;
`;
  var default_varyings_glsl_default = defaultVaryings.replace(/\n/g, "");

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/shaders/plane.vertex.glsl.js
  var planeVS = precision_medium_glsl_default + default_attributes_glsl_default + default_varyings_glsl_default + `
uniform mat4 uMVMatrix;
uniform mat4 uPMatrix;

void main() {
    vTextureCoord = aTextureCoord;
    vVertexPosition = aVertexPosition;
    
    gl_Position = uPMatrix * uMVMatrix * vec4(aVertexPosition, 1.0);
}
`;
  var plane_vertex_glsl_default = planeVS.replace(/\n/g, "");

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/shaders/plane.fragment.glsl.js
  var planeFS = precision_medium_glsl_default + default_varyings_glsl_default + `
void main() {
    gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0);
}
`;
  var plane_fragment_glsl_default = planeFS.replace(/\n/g, "");

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/shaders/shaderpass.vertex.glsl.js
  var shaderPassVS = precision_medium_glsl_default + default_attributes_glsl_default + default_varyings_glsl_default + `
void main() {
    vTextureCoord = aTextureCoord;
    vVertexPosition = aVertexPosition;
    
    gl_Position = vec4(aVertexPosition, 1.0);
}
`;
  var shaderpass_vertex_glsl_default = shaderPassVS.replace(/\n/g, "");

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/shaders/shaderpass.fragment.glsl.js
  var shaderPassFS = precision_medium_glsl_default + default_varyings_glsl_default + `
uniform sampler2D uRenderTexture;

void main() {
    gl_FragColor = texture2D(uRenderTexture, vTextureCoord);
}
`;
  var shaderpass_fragment_glsl_default = shaderPassFS.replace(/\n/g, "");

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/core/Program.js
  var Program = class {
    constructor(renderer, {
      parent,
      vertexShader,
      fragmentShader
    } = {}) {
      this.type = "Program";
      if (!renderer || renderer.type !== "Renderer") {
        throwError(this.type + ": Renderer not passed as first argument", renderer);
      } else if (!renderer.gl) {
        throwError(this.type + ": Renderer WebGL context is undefined", renderer);
      }
      this.renderer = renderer;
      this.gl = this.renderer.gl;
      this.parent = parent;
      this.defaultVsCode = this.parent.type === "Plane" ? plane_vertex_glsl_default : shaderpass_vertex_glsl_default;
      this.defaultFsCode = this.parent.type === "Plane" ? plane_fragment_glsl_default : shaderpass_fragment_glsl_default;
      if (!vertexShader) {
        if (!this.renderer.production && this.parent.type === "Plane") {
          throwWarning(this.parent.type + ": No vertex shader provided, will use a default one");
        }
        this.vsCode = this.defaultVsCode;
      } else {
        this.vsCode = vertexShader;
      }
      if (!fragmentShader) {
        if (!this.renderer.production) {
          throwWarning(this.parent.type + ": No fragment shader provided, will use a default one");
        }
        this.fsCode = this.defaultFsCode;
      } else {
        this.fsCode = fragmentShader;
      }
      this.compiled = true;
      this.setupProgram();
    }
    /***
         Compile our WebGL shaders based on our written shaders
    
         params:
         @shaderCode (string): shader code
         @shaderType (shaderType): WebGL shader type (vertex or fragment)
    
         returns:
         @shader (compiled shader): our compiled shader
         ***/
    createShader(shaderCode, shaderType) {
      const shader = this.gl.createShader(shaderType);
      this.gl.shaderSource(shader, shaderCode);
      this.gl.compileShader(shader);
      if (!this.renderer.production) {
        if (!this.gl.getShaderParameter(shader, this.gl.COMPILE_STATUS)) {
          const shaderTypeString = shaderType === this.gl.VERTEX_SHADER ? "vertex shader" : "fragment shader";
          const shaderSource = this.gl.getShaderSource(shader);
          let shaderLines = shaderSource.split("\n");
          for (let i = 0; i < shaderLines.length; i++) {
            shaderLines[i] = i + 1 + ": " + shaderLines[i];
          }
          shaderLines = shaderLines.join("\n");
          throwWarning(this.type + ": Errors occurred while compiling the", shaderTypeString, ":\n", this.gl.getShaderInfoLog(shader));
          throwError(shaderLines);
          throwWarning(this.type + ": Will use a default", shaderTypeString);
          return this.createShader(shaderType === this.gl.VERTEX_SHADER ? this.defaultVsCode : this.defaultFsCode, shaderType);
        }
      }
      return shader;
    }
    /***
     Compiles and creates new shaders
     ***/
    useNewShaders() {
      this.vertexShader = this.createShader(this.vsCode, this.gl.VERTEX_SHADER);
      this.fragmentShader = this.createShader(this.fsCode, this.gl.FRAGMENT_SHADER);
      if (!this.vertexShader || !this.fragmentShader) {
        if (!this.renderer.production) throwWarning(this.type + ": Unable to find or compile the vertex or fragment shader");
      }
    }
    /***
     Checks whether the program has already been registered before creating it
     If yes, use the compiled program if the program should be shared, or just use the compiled shaders to create a new one else with createProgram()
     If not, compile the shaders and call createProgram()
     ***/
    setupProgram() {
      let existingProgram = this.renderer.cache.getProgramFromShaders(this.vsCode, this.fsCode);
      if (existingProgram) {
        if (this.parent.shareProgram) {
          this.shared = true;
          this.vertexShader = existingProgram.vertexShader;
          this.fragmentShader = existingProgram.fragmentShader;
          this.program = existingProgram.program;
          this.id = existingProgram.id;
          this.activeTextures = existingProgram.activeTextures;
        } else {
          this.vertexShader = existingProgram.vertexShader;
          this.fragmentShader = existingProgram.fragmentShader;
          this.activeTextures = existingProgram.activeTextures;
          this.createProgram();
        }
      } else {
        this.useNewShaders();
        if (this.compiled) {
          this.createProgram();
        }
      }
    }
    /***
     Used internally to set up program based on the created shaders and attach them to the program
     Sets a list of active textures that are actually used by the shaders to avoid binding unused textures during draw calls
     Add the program to the cache
     ***/
    createProgram() {
      this.id = this.renderer.cache.programs.length;
      this.shared = this.parent.shareProgram;
      this.program = this.gl.createProgram();
      this.gl.attachShader(this.program, this.vertexShader);
      this.gl.attachShader(this.program, this.fragmentShader);
      this.gl.linkProgram(this.program);
      if (!this.renderer.production) {
        if (!this.gl.getProgramParameter(this.program, this.gl.LINK_STATUS)) {
          throwWarning(this.type + ": Unable to initialize the shader program: " + this.gl.getProgramInfoLog(this.program));
          throwWarning(this.type + ": Will use default vertex and fragment shaders");
          this.vertexShader = this.createShader(this.defaultVsCode, this.gl.VERTEX_SHADER);
          this.fragmentShader = this.createShader(this.defaultFsCode, this.gl.FRAGMENT_SHADER);
          this.createProgram();
          return;
        }
      }
      this.gl.deleteShader(this.vertexShader);
      this.gl.deleteShader(this.fragmentShader);
      if (!this.activeTextures) {
        this.activeTextures = [];
        let numUniforms = this.gl.getProgramParameter(this.program, this.gl.ACTIVE_UNIFORMS);
        for (let i = 0; i < numUniforms; i++) {
          const activeUniform = this.gl.getActiveUniform(this.program, i);
          if (activeUniform.type === this.gl.SAMPLER_2D) {
            this.activeTextures.push(activeUniform.name);
          }
        }
      }
      this.renderer.cache.addProgram(this);
    }
    /*** UNIFORMS ***/
    /***
         Creates and attach the uniform handlers to our program
    
         params:
         @uniforms (object): an object describing our uniforms (see Uniforms class object)
         ***/
    createUniforms(uniforms) {
      this.uniformsManager = new Uniforms(this.renderer, this.program, this.shared, uniforms);
      this.setUniforms();
    }
    /***
     Sets our uniforms (used on init and on context restoration)
     ***/
    setUniforms() {
      this.renderer.useProgram(this);
      this.uniformsManager.setUniforms();
    }
    /***
     Updates our uniforms at each draw calls
     ***/
    updateUniforms() {
      this.renderer.useProgram(this);
      this.uniformsManager.updateUniforms();
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/core/Geometry.js
  var Geometry = class {
    constructor(renderer, {
      program = null,
      width = 1,
      height = 1
    } = {}) {
      this.type = "Geometry";
      if (!renderer || renderer.type !== "Renderer") {
        throwError(this.type + ": Renderer not passed as first argument", renderer);
      } else if (!renderer.gl) {
        throwError(this.type + ": Renderer WebGL context is undefined", renderer);
      }
      this.renderer = renderer;
      this.gl = this.renderer.gl;
      this.definition = {
        id: width * height + width,
        width,
        height
      };
      this.setDefaultAttributes();
      this.setVerticesUVs();
    }
    /*** CONTEXT RESTORATION ***/
    /***
     Used internally to handle context restoration after the program has been successfully compiled again
     Reset the default attributes, the vertices and UVs and the program
     ***/
    restoreContext(program) {
      this.program = null;
      this.setDefaultAttributes();
      this.setVerticesUVs();
      this.setProgram(program);
    }
    /*** SET DEFAULT ATTRIBUTES ***/
    /***
     Our geometry default attributes that will handle the buffers
     We're just using vertices positions and texture coordinates
     ***/
    setDefaultAttributes() {
      this.attributes = {
        vertexPosition: {
          name: "aVertexPosition",
          size: 3
        },
        textureCoord: {
          name: "aTextureCoord",
          size: 3
        }
      };
    }
    /***
     Set our vertices and texture coordinates array
     Get them from the cache if possible
     ***/
    setVerticesUVs() {
      const cachedGeometry = this.renderer.cache.getGeometryFromID(this.definition.id);
      if (cachedGeometry) {
        this.attributes.vertexPosition.array = cachedGeometry.vertices;
        this.attributes.textureCoord.array = cachedGeometry.uvs;
      } else {
        this.computeVerticesUVs();
        this.renderer.cache.addGeometry(this.definition.id, this.attributes.vertexPosition.array, this.attributes.textureCoord.array);
      }
    }
    /***
     Called on init and on context restoration to set up the attribute buffers
     Use VertexArrayObjects whenever possible
     ***/
    setProgram(program) {
      this.program = program.program;
      this.initAttributes();
      if (this.renderer._isWebGL2) {
        this._vao = this.gl.createVertexArray();
        this.gl.bindVertexArray(this._vao);
      } else if (this.renderer.extensions["OES_vertex_array_object"]) {
        this._vao = this.renderer.extensions["OES_vertex_array_object"].createVertexArrayOES();
        this.renderer.extensions["OES_vertex_array_object"].bindVertexArrayOES(this._vao);
      }
      this.initializeBuffers();
    }
    /***
     This creates our mesh attributes and buffers by looping over it
     ***/
    initAttributes() {
      for (const key in this.attributes) {
        this.attributes[key].location = this.gl.getAttribLocation(this.program, this.attributes[key].name);
        this.attributes[key].buffer = this.gl.createBuffer();
        this.attributes[key].numberOfItems = this.definition.width * this.definition.height * this.attributes[key].size * 2;
      }
    }
    /***
     This method is used internally to create our vertices coordinates and texture UVs
     we first create our UVs on a grid from [0, 0, 0] to [1, 1, 0]
     then we use the UVs to create our vertices coords
     ***/
    computeVerticesUVs() {
      this.attributes.vertexPosition.array = [];
      this.attributes.textureCoord.array = [];
      const vertices = this.attributes.vertexPosition.array;
      const uvs = this.attributes.textureCoord.array;
      for (let y = 0; y < this.definition.height; y++) {
        const v = y / this.definition.height;
        for (let x = 0; x < this.definition.width; x++) {
          const u = x / this.definition.width;
          uvs.push(u);
          uvs.push(v);
          uvs.push(0);
          vertices.push((u - 0.5) * 2);
          vertices.push((v - 0.5) * 2);
          vertices.push(0);
          uvs.push(u + 1 / this.definition.width);
          uvs.push(v);
          uvs.push(0);
          vertices.push((u + 1 / this.definition.width - 0.5) * 2);
          vertices.push((v - 0.5) * 2);
          vertices.push(0);
          uvs.push(u);
          uvs.push(v + 1 / this.definition.height);
          uvs.push(0);
          vertices.push((u - 0.5) * 2);
          vertices.push((v + 1 / this.definition.height - 0.5) * 2);
          vertices.push(0);
          uvs.push(u);
          uvs.push(v + 1 / this.definition.height);
          uvs.push(0);
          vertices.push((u - 0.5) * 2);
          vertices.push((v + 1 / this.definition.height - 0.5) * 2);
          vertices.push(0);
          uvs.push(u + 1 / this.definition.width);
          uvs.push(v);
          uvs.push(0);
          vertices.push((u + 1 / this.definition.width - 0.5) * 2);
          vertices.push((v - 0.5) * 2);
          vertices.push(0);
          uvs.push(u + 1 / this.definition.width);
          uvs.push(v + 1 / this.definition.height);
          uvs.push(0);
          vertices.push((u + 1 / this.definition.width - 0.5) * 2);
          vertices.push((v + 1 / this.definition.height - 0.5) * 2);
          vertices.push(0);
        }
      }
    }
    /***
     This method enables and binds our attributes buffers
     ***/
    initializeBuffers() {
      if (!this.attributes) return;
      for (const key in this.attributes) {
        this.gl.enableVertexAttribArray(this.attributes[key].location);
        this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.attributes[key].buffer);
        this.gl.bufferData(this.gl.ARRAY_BUFFER, new Float32Array(this.attributes[key].array), this.gl.STATIC_DRAW);
        this.gl.vertexAttribPointer(this.attributes[key].location, this.attributes[key].size, this.gl.FLOAT, false, 0, 0);
      }
      this.renderer.state.currentGeometryID = this.definition.id;
    }
    /***
     Used inside our draw call to set the correct plane buffers before drawing it
     ***/
    bindBuffers() {
      if (this._vao) {
        if (this.renderer._isWebGL2) {
          this.gl.bindVertexArray(this._vao);
        } else {
          this.renderer.extensions["OES_vertex_array_object"].bindVertexArrayOES(this._vao);
        }
      } else {
        for (const key in this.attributes) {
          this.gl.enableVertexAttribArray(this.attributes[key].location);
          this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.attributes[key].buffer);
          this.gl.vertexAttribPointer(this.attributes[key].location, this.attributes[key].size, this.gl.FLOAT, false, 0, 0);
        }
      }
      this.renderer.state.currentGeometryID = this.definition.id;
    }
    /***
     Draw a geometry
     ***/
    draw() {
      this.gl.drawArrays(this.gl.TRIANGLES, 0, this.attributes.vertexPosition.numberOfItems);
    }
    /***
     Dispose a geometry (ie delete its vertex array objects and buffers)
     ***/
    dispose() {
      if (this._vao) {
        if (this.renderer._isWebGL2) {
          this.gl.deleteVertexArray(this._vao);
        } else {
          this.renderer.extensions["OES_vertex_array_object"].deleteVertexArrayOES(this._vao);
        }
      }
      for (const key in this.attributes) {
        this.gl.bindBuffer(this.gl.ARRAY_BUFFER, this.attributes[key].buffer);
        this.gl.bufferData(this.gl.ARRAY_BUFFER, 1, this.gl.STATIC_DRAW);
        this.gl.deleteBuffer(this.attributes[key].buffer);
      }
      this.attributes = null;
      this.renderer.state.currentGeometryID = null;
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/math/Mat4.js
  var Mat4 = class _Mat4 {
    constructor(elements = new Float32Array([
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ])) {
      this.type = "Mat4";
      this.elements = elements;
    }
    /***
         Sets the matrix values from an array
    
         params:
         @array (array): an array of at least 16 elements
    
         returns:
         @this (Mat4 class object): this matrix after being set
         ***/
    setFromArray(array) {
      for (let i = 0; i < this.elements.length; i++) {
        this.elements[i] = array[i];
      }
      return this;
    }
    /***
         Copy another Mat4
    
         params:
         @matrix (Mat4 class object): matrix to copy
    
         returns:
         @this (Mat4 class object): this matrix after copy
         ***/
    copy(matrix) {
      const array = matrix.elements;
      this.elements[0] = array[0];
      this.elements[1] = array[1];
      this.elements[2] = array[2];
      this.elements[3] = array[3];
      this.elements[4] = array[4];
      this.elements[5] = array[5];
      this.elements[6] = array[6];
      this.elements[7] = array[7];
      this.elements[8] = array[8];
      this.elements[9] = array[9];
      this.elements[10] = array[10];
      this.elements[11] = array[11];
      this.elements[12] = array[12];
      this.elements[13] = array[13];
      this.elements[14] = array[14];
      this.elements[15] = array[15];
      return this;
    }
    /***
         Clone a matrix
    
         returns:
         @clonedMatrix (Mat4 object): cloned matrix
         ***/
    clone() {
      return new _Mat4().copy(this);
    }
    /***
         Simple matrix multiplication helper
    
         params:
         @matrix (Mat4 class object): Mat4 to multiply with
    
         returns:
         @result (Mat4 class object): Mat4 after multiplication
         ***/
    multiply(matrix) {
      const a = this.elements;
      const b = matrix.elements;
      let result = new _Mat4();
      result.elements[0] = b[0] * a[0] + b[1] * a[4] + b[2] * a[8] + b[3] * a[12];
      result.elements[1] = b[0] * a[1] + b[1] * a[5] + b[2] * a[9] + b[3] * a[13];
      result.elements[2] = b[0] * a[2] + b[1] * a[6] + b[2] * a[10] + b[3] * a[14];
      result.elements[3] = b[0] * a[3] + b[1] * a[7] + b[2] * a[11] + b[3] * a[15];
      result.elements[4] = b[4] * a[0] + b[5] * a[4] + b[6] * a[8] + b[7] * a[12];
      result.elements[5] = b[4] * a[1] + b[5] * a[5] + b[6] * a[9] + b[7] * a[13];
      result.elements[6] = b[4] * a[2] + b[5] * a[6] + b[6] * a[10] + b[7] * a[14];
      result.elements[7] = b[4] * a[3] + b[5] * a[7] + b[6] * a[11] + b[7] * a[15];
      result.elements[8] = b[8] * a[0] + b[9] * a[4] + b[10] * a[8] + b[11] * a[12];
      result.elements[9] = b[8] * a[1] + b[9] * a[5] + b[10] * a[9] + b[11] * a[13];
      result.elements[10] = b[8] * a[2] + b[9] * a[6] + b[10] * a[10] + b[11] * a[14];
      result.elements[11] = b[8] * a[3] + b[9] * a[7] + b[10] * a[11] + b[11] * a[15];
      result.elements[12] = b[12] * a[0] + b[13] * a[4] + b[14] * a[8] + b[15] * a[12];
      result.elements[13] = b[12] * a[1] + b[13] * a[5] + b[14] * a[9] + b[15] * a[13];
      result.elements[14] = b[12] * a[2] + b[13] * a[6] + b[14] * a[10] + b[15] * a[14];
      result.elements[15] = b[12] * a[3] + b[13] * a[7] + b[14] * a[11] + b[15] * a[15];
      return result;
    }
    /***
         Get matrix inverse
    
         returns:
         @result (Mat4 class object): inverted Mat4
         ***/
    getInverse() {
      const te = this.elements;
      const out = new _Mat4();
      const oe = out.elements;
      let a00 = te[0], a01 = te[1], a02 = te[2], a03 = te[3];
      let a10 = te[4], a11 = te[5], a12 = te[6], a13 = te[7];
      let a20 = te[8], a21 = te[9], a22 = te[10], a23 = te[11];
      let a30 = te[12], a31 = te[13], a32 = te[14], a33 = te[15];
      let b00 = a00 * a11 - a01 * a10;
      let b01 = a00 * a12 - a02 * a10;
      let b02 = a00 * a13 - a03 * a10;
      let b03 = a01 * a12 - a02 * a11;
      let b04 = a01 * a13 - a03 * a11;
      let b05 = a02 * a13 - a03 * a12;
      let b06 = a20 * a31 - a21 * a30;
      let b07 = a20 * a32 - a22 * a30;
      let b08 = a20 * a33 - a23 * a30;
      let b09 = a21 * a32 - a22 * a31;
      let b10 = a21 * a33 - a23 * a31;
      let b11 = a22 * a33 - a23 * a32;
      let det = b00 * b11 - b01 * b10 + b02 * b09 + b03 * b08 - b04 * b07 + b05 * b06;
      if (!det) {
        return null;
      }
      det = 1 / det;
      oe[0] = (a11 * b11 - a12 * b10 + a13 * b09) * det;
      oe[1] = (a02 * b10 - a01 * b11 - a03 * b09) * det;
      oe[2] = (a31 * b05 - a32 * b04 + a33 * b03) * det;
      oe[3] = (a22 * b04 - a21 * b05 - a23 * b03) * det;
      oe[4] = (a12 * b08 - a10 * b11 - a13 * b07) * det;
      oe[5] = (a00 * b11 - a02 * b08 + a03 * b07) * det;
      oe[6] = (a32 * b02 - a30 * b05 - a33 * b01) * det;
      oe[7] = (a20 * b05 - a22 * b02 + a23 * b01) * det;
      oe[8] = (a10 * b10 - a11 * b08 + a13 * b06) * det;
      oe[9] = (a01 * b08 - a00 * b10 - a03 * b06) * det;
      oe[10] = (a30 * b04 - a31 * b02 + a33 * b00) * det;
      oe[11] = (a21 * b02 - a20 * b04 - a23 * b00) * det;
      oe[12] = (a11 * b07 - a10 * b09 - a12 * b06) * det;
      oe[13] = (a00 * b09 - a01 * b07 + a02 * b06) * det;
      oe[14] = (a31 * b01 - a30 * b03 - a32 * b00) * det;
      oe[15] = (a20 * b03 - a21 * b01 + a22 * b00) * det;
      return out;
    }
    /***
         Simple Mat4 scaling helper
    
         params :
         @vector (Vec3 class object): Vec3 representing scale along X, Y and Z axis
    
         returns :
         @result (Mat4 class object): Mat4 after scaling
         ***/
    scale(vector) {
      let a = this.elements;
      let result = new _Mat4();
      result.elements[0] = vector.x * a[0 * 4 + 0];
      result.elements[1] = vector.x * a[0 * 4 + 1];
      result.elements[2] = vector.x * a[0 * 4 + 2];
      result.elements[3] = vector.x * a[0 * 4 + 3];
      result.elements[4] = vector.y * a[1 * 4 + 0];
      result.elements[5] = vector.y * a[1 * 4 + 1];
      result.elements[6] = vector.y * a[1 * 4 + 2];
      result.elements[7] = vector.y * a[1 * 4 + 3];
      result.elements[8] = vector.z * a[2 * 4 + 0];
      result.elements[9] = vector.z * a[2 * 4 + 1];
      result.elements[10] = vector.z * a[2 * 4 + 2];
      result.elements[11] = vector.z * a[2 * 4 + 3];
      if (a !== result.elements) {
        result.elements[12] = a[12];
        result.elements[13] = a[13];
        result.elements[14] = a[14];
        result.elements[15] = a[15];
      }
      return result;
    }
    /***
         Creates a matrix from a quaternion rotation, vector translation and vector scale, rotating and scaling around the given origin
         Equivalent for applying translation, rotation and scale matrices but much faster
         Source code from: http://glmatrix.net/docs/mat4.js.html
    
         params :
         @translation (Vec3 class object): translation vector
         @quaternion (Quat class object): rotation quaternion
         @scale (Vec3 class object): scale vector
         @origin (Vec3 class object): origin vector around which to scale and rotate
    
         returns :
         @this (Mat4 class object): matrix after transformations
         ***/
    composeFromOrigin(translation, quaternion, scale2, origin) {
      let matrix = this.elements;
      const x = quaternion.elements[0], y = quaternion.elements[1], z = quaternion.elements[2], w = quaternion.elements[3];
      const x2 = x + x;
      const y2 = y + y;
      const z2 = z + z;
      const xx = x * x2;
      const xy = x * y2;
      const xz = x * z2;
      const yy = y * y2;
      const yz = y * z2;
      const zz = z * z2;
      const wx = w * x2;
      const wy = w * y2;
      const wz = w * z2;
      const sx = scale2.x;
      const sy = scale2.y;
      const sz = scale2.z;
      const ox = origin.x;
      const oy = origin.y;
      const oz = origin.z;
      const out0 = (1 - (yy + zz)) * sx;
      const out1 = (xy + wz) * sx;
      const out2 = (xz - wy) * sx;
      const out4 = (xy - wz) * sy;
      const out5 = (1 - (xx + zz)) * sy;
      const out6 = (yz + wx) * sy;
      const out8 = (xz + wy) * sz;
      const out9 = (yz - wx) * sz;
      const out10 = (1 - (xx + yy)) * sz;
      matrix[0] = out0;
      matrix[1] = out1;
      matrix[2] = out2;
      matrix[3] = 0;
      matrix[4] = out4;
      matrix[5] = out5;
      matrix[6] = out6;
      matrix[7] = 0;
      matrix[8] = out8;
      matrix[9] = out9;
      matrix[10] = out10;
      matrix[11] = 0;
      matrix[12] = translation.x + ox - (out0 * ox + out4 * oy + out8 * oz);
      matrix[13] = translation.y + oy - (out1 * ox + out5 * oy + out9 * oz);
      matrix[14] = translation.z + oz - (out2 * ox + out6 * oy + out10 * oz);
      matrix[15] = 1;
      return this;
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/math/Vec2.js
  var Vec2 = class _Vec2 {
    constructor(x = 0, y = 0) {
      this.type = "Vec2";
      this.set(x, y);
    }
    /***
         Sets the vector from values
    
         params:
         @x (float): X component of our vector
         @y (float): Y component of our vector
    
         returns:
         @this (Vec2): this vector after being set
         ***/
    set(x, y) {
      this.x = x;
      this.y = y;
      return this;
    }
    /***
         Adds a vector to this vector
    
         params:
         @vector (Vec2): vector to add
    
         returns:
         @this (Vec2): this vector after addition
         ***/
    add(vector) {
      this.x += vector.x;
      this.y += vector.y;
      return this;
    }
    /***
         Adds a scalar to this vector
    
         params:
         @value (float): number to add
    
         returns:
         @this (Vec2): this vector after addition
         ***/
    addScalar(value) {
      this.x += value;
      this.y += value;
      return this;
    }
    /***
         Subtracts a vector from this vector
    
         params:
         @vector (Vec2): vector to use for subtraction
    
         returns:
         @this (Vec2): this vector after subtraction
         ***/
    sub(vector) {
      this.x -= vector.x;
      this.y -= vector.y;
      return this;
    }
    /***
         Subtracts a scalar to this vector
    
         params:
         @value (float): number to use for subtraction
    
         returns:
         @this (Vec2): this vector after subtraction
         ***/
    subScalar(value) {
      this.x -= value;
      this.y -= value;
      return this;
    }
    /***
         Multiplies a vector with this vector
    
         params:
         @vector (Vec2): vector to use for multiplication
    
         returns:
         @this (Vec2): this vector after multiplication
         ***/
    multiply(vector) {
      this.x *= vector.x;
      this.y *= vector.y;
      return this;
    }
    /***
         Multiplies a scalar with this vector
    
         params:
         @value (float): number to use for multiplication
    
         returns:
         @this (Vec2): this vector after multiplication
         ***/
    multiplyScalar(value) {
      this.x *= value;
      this.y *= value;
      return this;
    }
    /***
         Copy a vector into this vector
    
         params:
         @vector (Vec2): vector to copy
    
         returns:
         @this (Vec2): this vector after copy
         ***/
    copy(vector) {
      this.x = vector.x;
      this.y = vector.y;
      return this;
    }
    /***
         Clone this vector
    
         returns:
         @vector (Vec2): cloned vector
         ***/
    clone() {
      return new _Vec2(this.x, this.y);
    }
    /***
         Merges this vector with a vector when values are NaN. Mostly used internally.
    
         params:
         @vector (Vec2): vector to use for sanitization
    
         returns:
         @vector (Vec2): sanitized vector
         ***/
    sanitizeNaNValuesWith(vector) {
      this.x = isNaN(this.x) ? vector.x : parseFloat(this.x);
      this.y = isNaN(this.y) ? vector.y : parseFloat(this.y);
      return this;
    }
    /***
         Apply max values to this vector
    
         params:
         @vector (Vec2): vector representing max values
    
         returns:
         @vector (Vec2): vector with max values applied
         ***/
    max(vector) {
      this.x = Math.max(this.x, vector.x);
      this.y = Math.max(this.y, vector.y);
      return this;
    }
    /***
         Apply min values to this vector
    
         params:
         @vector (Vec2): vector representing min values
    
         returns:
         @vector (Vec2): vector with min values applied
         ***/
    min(vector) {
      this.x = Math.min(this.x, vector.x);
      this.y = Math.min(this.y, vector.y);
      return this;
    }
    /***
         Checks if 2 vectors are equal
    
         params:
         @vector (Vec2): vector to compare
    
         returns:
         @isEqual (bool): whether the vectors are equals or not
         ***/
    equals(vector) {
      return this.x === vector.x && this.y === vector.y;
    }
    /***
         Normalize this vector
    
         returns:
         @this (Vec2): normalized vector
         ***/
    normalize() {
      let len = this.x * this.x + this.y * this.y;
      if (len > 0) {
        len = 1 / Math.sqrt(len);
      }
      this.x *= len;
      this.y *= len;
      return this;
    }
    /***
         Calculates the dot product of 2 vectors
    
         params:
         @vector (Vec2): vector to use for dot product
    
         returns:
         @dotProduct (float): dot product of the 2 vectors
         ***/
    dot(vector) {
      return this.x * vector.x + this.y * vector.y;
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/math/Vec3.js
  var Vec3 = class _Vec3 {
    constructor(x = 0, y = 0, z = 0) {
      this.type = "Vec3";
      this.set(x, y, z);
    }
    /***
         Sets the vector from values
    
         params:
         @x (float): X component of our vector
         @y (float): Y component of our vector
         @z (float): Z component of our vector
    
         returns:
         @this (Vec2): this vector after being set
         ***/
    set(x, y, z) {
      this.x = x;
      this.y = y;
      this.z = z;
      return this;
    }
    /***
         Adds a vector to this vector
    
         params:
         @vector (Vec3): vector to add
    
         returns:
         @this (Vec3): this vector after addition
         ***/
    add(vector) {
      this.x += vector.x;
      this.y += vector.y;
      this.z += vector.z;
      return this;
    }
    /***
         Adds a scalar to this vector
    
         params:
         @value (float): number to add
    
         returns:
         @this (Vec3): this vector after addition
         ***/
    addScalar(value) {
      this.x += value;
      this.y += value;
      this.z += value;
      return this;
    }
    /***
         Subtracts a vector from this vector
    
         params:
         @vector (Vec3): vector to use for subtraction
    
         returns:
         @this (Vec3): this vector after subtraction
         ***/
    sub(vector) {
      this.x -= vector.x;
      this.y -= vector.y;
      this.z -= vector.z;
      return this;
    }
    /***
         Subtracts a scalar to this vector
    
         params:
         @value (float): number to use for subtraction
    
         returns:
         @this (Vec3): this vector after subtraction
         ***/
    subScalar(value) {
      this.x -= value;
      this.y -= value;
      this.z -= value;
      return this;
    }
    /***
         Multiplies a vector with this vector
    
         params:
         @vector (Vec3): vector to use for multiplication
    
         returns:
         @this (Vec3): this vector after multiplication
         ***/
    multiply(vector) {
      this.x *= vector.x;
      this.y *= vector.y;
      this.z *= vector.z;
      return this;
    }
    /***
         Multiplies a scalar with this vector
    
         params:
         @value (float): number to use for multiplication
    
         returns:
         @this (Vec3): this vector after multiplication
         ***/
    multiplyScalar(value) {
      this.x *= value;
      this.y *= value;
      this.z *= value;
      return this;
    }
    /***
         Copy a vector into this vector
    
         params:
         @vector (Vec3): vector to copy
    
         returns:
         @this (Vec3): this vector after copy
         ***/
    copy(vector) {
      this.x = vector.x;
      this.y = vector.y;
      this.z = vector.z;
      return this;
    }
    /***
         Clone this vector
    
         returns:
         @vector (Vec3): cloned vector
         ***/
    clone() {
      return new _Vec3(this.x, this.y, this.z);
    }
    /***
         Merges this vector with a vector when values are NaN. Mostly used internally.
    
         params:
         @vector (Vec3): vector to use for sanitization
    
         returns:
         @vector (Vec3): sanitized vector
         ***/
    sanitizeNaNValuesWith(vector) {
      this.x = isNaN(this.x) ? vector.x : parseFloat(this.x);
      this.y = isNaN(this.y) ? vector.y : parseFloat(this.y);
      this.z = isNaN(this.z) ? vector.z : parseFloat(this.z);
      return this;
    }
    /***
         Apply max values to this vector
    
         params:
         @vector (Vec3): vector representing max values
    
         returns:
         @vector (Vec3): vector with max values applied
         ***/
    max(vector) {
      this.x = Math.max(this.x, vector.x);
      this.y = Math.max(this.y, vector.y);
      this.z = Math.max(this.z, vector.z);
      return this;
    }
    /***
         Apply min values to this vector
    
         params:
         @vector (Vec3): vector representing min values
    
         returns:
         @vector (Vec3): vector with min values applied
         ***/
    min(vector) {
      this.x = Math.min(this.x, vector.x);
      this.y = Math.min(this.y, vector.y);
      this.z = Math.min(this.z, vector.z);
      return this;
    }
    /***
         Checks if 2 vectors are equal
    
         returns:
         @isEqual (bool): whether the vectors are equals or not
         ***/
    equals(vector) {
      return this.x === vector.x && this.y === vector.y && this.z === vector.z;
    }
    /***
         Normalize this vector
    
         returns:
         @this (Vec3): normalized vector
         ***/
    normalize() {
      let len = this.x * this.x + this.y * this.y + this.z * this.z;
      if (len > 0) {
        len = 1 / Math.sqrt(len);
      }
      this.x *= len;
      this.y *= len;
      this.z *= len;
      return this;
    }
    /***
         Calculates the dot product of 2 vectors
    
         returns:
         @dotProduct (float): dot product of the 2 vectors
         ***/
    dot(vector) {
      return this.x * vector.x + this.y * vector.y + this.z * vector.z;
    }
    /***
         Apply a matrix 4 to a point (vec3)
         Useful to convert a point position from plane local world to webgl space using projection view matrix for example
         Source code from: http://glmatrix.net/docs/vec3.js.html
    
         params :
         @matrix (array): 4x4 matrix used
    
         returns :
         @this (Vec3): this vector after matrix application
         ***/
    applyMat4(matrix) {
      const x = this.x, y = this.y, z = this.z;
      const mArray = matrix.elements;
      let w = mArray[3] * x + mArray[7] * y + mArray[11] * z + mArray[15];
      w = w || 1;
      this.x = (mArray[0] * x + mArray[4] * y + mArray[8] * z + mArray[12]) / w;
      this.y = (mArray[1] * x + mArray[5] * y + mArray[9] * z + mArray[13]) / w;
      this.z = (mArray[2] * x + mArray[6] * y + mArray[10] * z + mArray[14]) / w;
      return this;
    }
    /***
         Apply a quaternion (rotation in 3D space) to this vector
    
         params :
         @quaternion (Quat): quaternion to use
    
         returns :
         @this (Vec3): this vector after applying the transformation
         ***/
    applyQuat(quaternion) {
      const x = this.x, y = this.y, z = this.z;
      const qx = quaternion.elements[0], qy = quaternion.elements[1], qz = quaternion.elements[2], qw = quaternion.elements[3];
      const ix = qw * x + qy * z - qz * y;
      const iy = qw * y + qz * x - qx * z;
      const iz = qw * z + qx * y - qy * x;
      const iw = -qx * x - qy * y - qz * z;
      this.x = ix * qw + iw * -qx + iy * -qz - iz * -qy;
      this.y = iy * qw + iw * -qy + iz * -qx - ix * -qz;
      this.z = iz * qw + iw * -qz + ix * -qy - iy * -qx;
      return this;
    }
    /***
         Project 3D coordinate to 2D point
    
         params:
         @camera (Camera): camera to use for projection
         ***/
    project(camera) {
      this.applyMat4(camera.viewMatrix).applyMat4(camera.projectionMatrix);
      return this;
    }
    /***
         Unproject 2D point to 3D coordinate
    
         params:
         @camera (Camera): camera to use for projection
         ***/
    unproject(camera) {
      this.applyMat4(camera.projectionMatrix.getInverse()).applyMat4(camera.worldMatrix);
      return this;
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/core/Texture.js
  var Texture = class {
    constructor(renderer, {
      isFBOTexture = false,
      fromTexture = false,
      loader,
      // texture sampler name
      sampler,
      // floating point textures
      floatingPoint = "none",
      // texture parameters
      premultiplyAlpha = false,
      anisotropy = 1,
      generateMipmap = null,
      wrapS,
      wrapT,
      minFilter,
      magFilter
    } = {}) {
      this.type = "Texture";
      renderer = renderer && renderer.renderer || renderer;
      if (!renderer || renderer.type !== "Renderer") {
        throwError(this.type + ": Renderer not passed as first argument", renderer);
      } else if (!renderer.gl) {
        throwError(this.type + ": Renderer WebGL context is undefined", renderer);
      }
      this.renderer = renderer;
      this.gl = this.renderer.gl;
      this.uuid = generateUUID();
      this._globalParameters = {
        // global gl context parameters
        unpackAlignment: 4,
        flipY: !isFBOTexture,
        premultiplyAlpha,
        // texImage2D properties
        floatingPoint,
        type: this.gl.UNSIGNED_BYTE,
        internalFormat: this.gl.RGBA,
        format: this.gl.RGBA
      };
      this.parameters = {
        // per texture parameters
        anisotropy,
        generateMipmap,
        wrapS: wrapS || this.gl.CLAMP_TO_EDGE,
        wrapT: wrapT || this.gl.CLAMP_TO_EDGE,
        minFilter: minFilter || this.gl.LINEAR,
        magFilter: magFilter || this.gl.LINEAR,
        _shouldUpdate: true
      };
      this._initState();
      this.sourceType = isFBOTexture ? "fbo" : "empty";
      this._samplerName = sampler;
      this._sampler = {
        isActive: false
      };
      this._textureMatrix = {
        matrix: new Mat4()
      };
      this._size = {
        width: 0,
        height: 0
      };
      this.scale = new Vec2(1, 1);
      this.offset = new Vec2();
      this._loader = loader;
      this._sourceLoaded = false;
      this._uploaded = false;
      this._willUpdate = false;
      this.shouldUpdate = false;
      this._forceUpdate = false;
      this.userData = {};
      this._canDraw = false;
      if (fromTexture) {
        this._copyOnInit = true;
        this._copiedFrom = fromTexture;
        return;
      }
      this._copyOnInit = false;
      this._initTexture();
    }
    /***
     Init per-texture parameters state
     Called on init and on context restoration to force parameters settings
     ***/
    _initState() {
      this._state = {
        anisotropy: 1,
        generateMipmap: false,
        wrapS: null,
        wrapT: null,
        minFilter: null,
        magFilter: this.gl.LINEAR
        // default to gl.LINEAR
      };
    }
    /***
     Init our texture object
     ***/
    _initTexture() {
      this._sampler.texture = this.gl.createTexture();
      this.gl.bindTexture(this.gl.TEXTURE_2D, this._sampler.texture);
      if (this.sourceType === "empty") {
        this._globalParameters.flipY = false;
        this._updateGlobalTexParameters();
        this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this.gl.RGBA, 1, 1, 0, this.gl.RGBA, this.gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
        this._canDraw = true;
      }
    }
    /*** RESTORING CONTEXT ***/
    /***
     Restore a WebGL texture that is a copy
     Depending on whether it's a copy from start or not, just reset its uniforms or run the full init
     And finally copy our original texture back again
     ***/
    _restoreFromTexture() {
      if (!this._copyOnInit) {
        this._initTexture();
      }
      if (this._parent) {
        this._setTextureUniforms();
        this._setSize();
      }
      this.copy(this._copiedFrom);
      this._canDraw = true;
    }
    /***
     Restore our WebGL texture
     If it is an original texture, just re run the init function and eventually reset its source
     If it is a texture set from another texture, wait for the original texture to be ready first
     ***/
    _restoreContext() {
      this._canDraw = false;
      this._sampler.isActive = false;
      this._initState();
      this._state.generateMipmap = false;
      this.parameters._shouldUpdate = true;
      if (!this._copiedFrom) {
        this._initTexture();
        if (this._parent) {
          this._setParent();
        }
        if (this.source) {
          this.setSource(this.source);
          if (this.sourceType === "image") {
            this.renderer.cache.addTexture(this);
          } else {
            this.needUpdate();
          }
        }
        this._canDraw = true;
      } else {
        const queue = this.renderer.nextRender.add(() => {
          if (this._copiedFrom._canDraw) {
            this._restoreFromTexture();
            queue.keep = false;
          }
        }, true);
      }
    }
    /*** ADD PARENT ***/
    /***
     Adds a parent to a texture
     Sets its index, its parent and add it to the parent textures array as well
     Then runs _setParent() to set the size and uniforms if needed
     ***/
    addParent(parent) {
      if (!parent || parent.type !== "Plane" && parent.type !== "PingPongPlane" && parent.type !== "ShaderPass" && parent.type !== "RenderTarget") {
        if (!this.renderer.production) {
          throwWarning(this.type + ": cannot add texture as a child of ", parent, " because it is not a valid parent");
        }
        return;
      }
      this._parent = parent;
      this.index = this._parent.textures.length;
      this._parent.textures.push(this);
      this._setParent();
    }
    /***
     Sets the parent
     Basically sets the uniforms names and locations and sizes
     ***/
    _setParent() {
      this._sampler.name = this._samplerName || "uSampler" + this.index;
      this._textureMatrix.name = this._samplerName ? this._samplerName + "Matrix" : "uTextureMatrix" + this.index;
      if (this._parent._program) {
        if (!this._parent._program.compiled) {
          if (!this.renderer.production) {
            throwWarning(this.type + ": Unable to create the texture because the program is not valid");
          }
          return;
        }
        this._setTextureUniforms();
        if (this._copyOnInit) {
          if (!this._copiedFrom._sampler.texture) {
            this._sampler.texture = this.gl.createTexture();
            this.gl.bindTexture(this.gl.TEXTURE_2D, this._sampler.texture);
          }
          const waitForOriginalTexture = this.renderer.nextRender.add(() => {
            if (this._copiedFrom._canDraw) {
              this.copy(this._copiedFrom);
              waitForOriginalTexture.keep = false;
            }
          }, true);
          return;
        }
        if (!this.source) {
          this._size = {
            width: this._parent._boundingRect.document.width,
            height: this._parent._boundingRect.document.height
          };
        } else if (this._parent.loader) {
          this._parent.loader._addSourceToParent(this.source, this.sourceType);
        }
        this._setSize();
      } else if (this._parent.type === "RenderTarget") {
        this._size = {
          width: this._parent._size && this._parent._size.width || this.renderer._boundingRect.width,
          height: this._parent._size && this._parent._size.height || this.renderer._boundingRect.height
        };
        this._upload();
        this._updateTexParameters();
        this._canDraw = true;
      }
    }
    /***
         Checks if this texture has a parent
    
         return:
         @hasParent (bool): whether this texture has a parent or not
         ***/
    hasParent() {
      return !!this._parent;
    }
    /*** SEND DATA TO THE GPU ***/
    /***
     Check if our textures is effectively used in our shaders
     If so, set it to active, get its uniform locations and bind it to our texture unit
     ***/
    _setTextureUniforms() {
      for (let i = 0; i < this._parent._program.activeTextures.length; i++) {
        if (this._parent._program.activeTextures[i] === this._sampler.name) {
          this._sampler.isActive = true;
          this.renderer.useProgram(this._parent._program);
          this._sampler.location = this.gl.getUniformLocation(this._parent._program.program, this._sampler.name);
          this._textureMatrix.location = this.gl.getUniformLocation(this._parent._program.program, this._textureMatrix.name);
          this.gl.uniform1i(this._sampler.location, this.index);
        }
      }
    }
    /***
         This copies an already existing Texture object to our texture
    
         params:
         @texture (Texture): texture to set from
         ***/
    copy(texture) {
      if (!texture || texture.type !== "Texture") {
        if (!this.renderer.production) {
          throwWarning(this.type + ": Unable to set the texture from texture:", texture);
        }
        return;
      }
      this._globalParameters = texture._globalParameters;
      this.parameters = texture.parameters;
      this._state = texture._state;
      this._size = texture._size;
      if (!this._sourceLoaded && texture._sourceLoaded) {
        this._onSourceLoadedCallback && this._onSourceLoadedCallback();
      }
      this._sourceLoaded = texture._sourceLoaded;
      if (!this._uploaded && texture._uploaded) {
        this._onSourceUploadedCallback && this._onSourceUploadedCallback();
      }
      this._uploaded = texture._uploaded;
      this.sourceType = texture.sourceType;
      this.source = texture.source;
      this._videoFrameCallbackID = texture._videoFrameCallbackID;
      this._sampler.texture = texture._sampler.texture;
      this._copiedFrom = texture;
      if (this._parent && this._parent._program && (!this._canDraw || !this._textureMatrix.matrix)) {
        this._setSize();
        this._canDraw = true;
      }
      this.renderer.needRender();
    }
    /*** LOADING SOURCES ***/
    /***
         This uses our source as texture
    
         params:
         @source (images/video/canvas): either an image, a video or a canvas
         ***/
    setSource(source) {
      if (!this._sourceLoaded) {
        this.renderer.nextRender.add(() => this._onSourceLoadedCallback && this._onSourceLoadedCallback());
      }
      const cachedTexture = this.renderer.cache.getTextureFromSource(source);
      if (cachedTexture) {
        if (!this._uploaded) {
          this.renderer.nextRender.add(() => this._onSourceUploadedCallback && this._onSourceUploadedCallback());
          this._uploaded = true;
        }
        this.copy(cachedTexture);
        this.resize();
        return;
      }
      this.source = source;
      if (this.sourceType === "empty") {
        if (source.tagName.toUpperCase() === "IMG") {
          this.sourceType = "image";
        } else if (source.tagName.toUpperCase() === "VIDEO") {
          this.sourceType = "video";
          this.shouldUpdate = true;
        } else if (source.tagName.toUpperCase() === "CANVAS") {
          this.sourceType = "canvas";
          this._willUpdate = true;
          this.shouldUpdate = true;
        } else if (!this.renderer.production) {
          throwWarning(this.type + ": this HTML tag could not be converted into a texture:", source.tagName);
        }
      }
      this._size = {
        width: this.source.naturalWidth || this.source.width || this.source.videoWidth,
        height: this.source.naturalHeight || this.source.height || this.source.videoHeight
      };
      this._sourceLoaded = true;
      this.gl.bindTexture(this.gl.TEXTURE_2D, this._sampler.texture);
      this.resize();
      this._globalParameters.flipY = true;
      if (this.sourceType === "image") {
        this.parameters.generateMipmap = this.parameters.generateMipmap || this.parameters.generateMipmap === null;
        this.parameters._shouldUpdate = this.parameters.generateMipmap;
        this._state.generateMipmap = false;
        this._upload();
      }
      this.renderer.needRender();
    }
    /*** TEXTURE PARAMETERS ***/
    /***
     Updates textures parameters that depends on global WebGL context state
     Typically unpacking, flipY and premultiplied alpha
     Usually called before uploading a texture to the GPU
     ***/
    _updateGlobalTexParameters() {
      if (this.renderer.state.unpackAlignment !== this._globalParameters.unpackAlignment) {
        this.gl.pixelStorei(this.gl.UNPACK_ALIGNMENT, this._globalParameters.unpackAlignment);
        this.renderer.state.unpackAlignment = this._globalParameters.unpackAlignment;
      }
      if (this.renderer.state.flipY !== this._globalParameters.flipY) {
        this.gl.pixelStorei(this.gl.UNPACK_FLIP_Y_WEBGL, this._globalParameters.flipY);
        this.renderer.state.flipY = this._globalParameters.flipY;
      }
      if (this.renderer.state.premultiplyAlpha !== this._globalParameters.premultiplyAlpha) {
        this.gl.pixelStorei(this.gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, this._globalParameters.premultiplyAlpha);
        this.renderer.state.premultiplyAlpha = this._globalParameters.premultiplyAlpha;
      }
      if (this._globalParameters.floatingPoint === "half-float") {
        if (this.renderer._isWebGL2 && this.renderer.extensions["EXT_color_buffer_float"]) {
          this._globalParameters.internalFormat = this.gl.RGBA16F;
          this._globalParameters.type = this.gl.HALF_FLOAT;
        } else if (this.renderer.extensions["OES_texture_half_float"]) {
          this._globalParameters.type = this.renderer.extensions["OES_texture_half_float"].HALF_FLOAT_OES;
        } else if (!this.renderer.production) {
          throwWarning(this.type + ": could not use half-float textures because the extension is not available");
        }
      } else if (this._globalParameters.floatingPoint === "float") {
        if (this.renderer._isWebGL2 && this.renderer.extensions["EXT_color_buffer_float"]) {
          this._globalParameters.internalFormat = this.gl.RGBA16F;
          this._globalParameters.type = this.gl.FLOAT;
        } else if (this.renderer.extensions["OES_texture_float"]) {
          this._globalParameters.type = this.renderer.extensions["OES_texture_half_float"].FLOAT;
        } else if (!this.renderer.production) {
          throwWarning(this.type + ": could not use float textures because the extension is not available");
        }
      }
    }
    /***
     Updates per-textures parameters
     Wrapping, filters, anisotropy and mipmaps generation
     Usually called after uploading a texture to the GPU
     ***/
    _updateTexParameters() {
      if (this.index && this.renderer.state.activeTexture !== this.index) {
        this._bindTexture(this);
      }
      if (this.parameters.wrapS !== this._state.wrapS) {
        if (!this.renderer._isWebGL2 && (!isPowerOf2(this._size.width) || !isPowerOf2(this._size.height))) {
          this.parameters.wrapS = this.gl.CLAMP_TO_EDGE;
        }
        if (this.parameters.wrapS !== this.gl.REPEAT && this.parameters.wrapS !== this.gl.CLAMP_TO_EDGE && this.parameters.wrapS !== this.gl.MIRRORED_REPEAT) {
          if (!this.renderer.production) {
            throwWarning(this.type + ": Wrong wrapS value", this.parameters.wrapS, "for this texture:", this, "\ngl.CLAMP_TO_EDGE wrapping will be used instead");
          }
          this.parameters.wrapS = this.gl.CLAMP_TO_EDGE;
        }
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_S, this.parameters.wrapS);
        this._state.wrapS = this.parameters.wrapS;
      }
      if (this.parameters.wrapT !== this._state.wrapT) {
        if (!this.renderer._isWebGL2 && (!isPowerOf2(this._size.width) || !isPowerOf2(this._size.height))) {
          this.parameters.wrapT = this.gl.CLAMP_TO_EDGE;
        }
        if (this.parameters.wrapT !== this.gl.REPEAT && this.parameters.wrapT !== this.gl.CLAMP_TO_EDGE && this.parameters.wrapT !== this.gl.MIRRORED_REPEAT) {
          if (!this.renderer.production) {
            throwWarning(this.type + ": Wrong wrapT value", this.parameters.wrapT, "for this texture:", this, "\ngl.CLAMP_TO_EDGE wrapping will be used instead");
          }
          this.parameters.wrapT = this.gl.CLAMP_TO_EDGE;
        }
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_WRAP_T, this.parameters.wrapT);
        this._state.wrapT = this.parameters.wrapT;
      }
      if (this.parameters.generateMipmap && !this._state.generateMipmap && this.source) {
        if (!this.renderer._isWebGL2 && (!isPowerOf2(this._size.width) || !isPowerOf2(this._size.height))) {
          this.parameters.generateMipmap = false;
        } else {
          this.gl.generateMipmap(this.gl.TEXTURE_2D);
        }
        this._state.generateMipmap = this.parameters.generateMipmap;
      }
      if (this.parameters.minFilter !== this._state.minFilter) {
        if (!this.renderer._isWebGL2 && (!isPowerOf2(this._size.width) || !isPowerOf2(this._size.height))) {
          this.parameters.minFilter = this.gl.LINEAR;
        }
        if (!this.parameters.generateMipmap && this.parameters.generateMipmap !== null) {
          this.parameters.minFilter = this.gl.LINEAR;
        }
        if (this.parameters.minFilter !== this.gl.LINEAR && this.parameters.minFilter !== this.gl.NEAREST && this.parameters.minFilter !== this.gl.NEAREST_MIPMAP_NEAREST && this.parameters.minFilter !== this.gl.LINEAR_MIPMAP_NEAREST && this.parameters.minFilter !== this.gl.NEAREST_MIPMAP_LINEAR && this.parameters.minFilter !== this.gl.LINEAR_MIPMAP_LINEAR) {
          if (!this.renderer.production) {
            throwWarning(this.type + ": Wrong minFilter value", this.parameters.minFilter, "for this texture:", this, "\ngl.LINEAR filtering will be used instead");
          }
          this.parameters.minFilter = this.gl.LINEAR;
        }
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MIN_FILTER, this.parameters.minFilter);
        this._state.minFilter = this.parameters.minFilter;
      }
      if (this.parameters.magFilter !== this._state.magFilter) {
        if (!this.renderer._isWebGL2 && (!isPowerOf2(this._size.width) || !isPowerOf2(this._size.height))) {
          this.parameters.magFilter = this.gl.LINEAR;
        }
        if (this.parameters.magFilter !== this.gl.LINEAR && this.parameters.magFilter !== this.gl.NEAREST) {
          if (!this.renderer.production) {
            throwWarning(this.type + ": Wrong magFilter value", this.parameters.magFilter, "for this texture:", this, "\ngl.LINEAR filtering will be used instead");
          }
          this.parameters.magFilter = this.gl.LINEAR;
        }
        this.gl.texParameteri(this.gl.TEXTURE_2D, this.gl.TEXTURE_MAG_FILTER, this.parameters.magFilter);
        this._state.magFilter = this.parameters.magFilter;
      }
      const anisotropyExt = this.renderer.extensions["EXT_texture_filter_anisotropic"];
      if (anisotropyExt && this.parameters.anisotropy !== this._state.anisotropy) {
        const max = this.gl.getParameter(anisotropyExt.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
        this.parameters.anisotropy = Math.max(1, Math.min(this.parameters.anisotropy, max));
        this.gl.texParameterf(this.gl.TEXTURE_2D, anisotropyExt.TEXTURE_MAX_ANISOTROPY_EXT, this.parameters.anisotropy);
        this._state.anisotropy = this.parameters.anisotropy;
      }
    }
    /***
         Sets the texture wrapping for the texture coordinate S
    
         params:
         @wrapS (GLenum): WebGL constant specifying the texture wrapping function for the texture coordinate S
         ***/
    setWrapS(wrapS) {
      if (this.parameters.wrapS !== wrapS) {
        this.parameters.wrapS = wrapS;
        this.parameters._shouldUpdate = true;
      }
    }
    /***
         Sets the texture wrapping for the texture coordinate T
    
         params:
         @wrapT (GLenum): WebGL constant specifying the texture wrapping function for the texture coordinate T
         ***/
    setWrapT(wrapT) {
      if (this.parameters.wrapT !== wrapT) {
        this.parameters.wrapT = wrapT;
        this.parameters._shouldUpdate = true;
      }
    }
    /***
         Sets the texture minifaction filter value
    
         params:
         @minFilter (GLenum): WebGL constant specifying the texture minification filter
         ***/
    setMinFilter(minFilter) {
      if (this.parameters.minFilter !== minFilter) {
        this.parameters.minFilter = minFilter;
        this.parameters._shouldUpdate = true;
      }
    }
    /***
         Sets the texture magnifaction filter value
    
         params:
         @magFilter (GLenum): WebGL constant specifying the texture magnifaction filter
         ***/
    setMagFilter(magFilter) {
      if (this.parameters.magFilter !== magFilter) {
        this.parameters.magFilter = magFilter;
        this.parameters._shouldUpdate = true;
      }
    }
    /***
         Sets the texture anisotropy
    
         params:
         @anisotropy (int): Texture anisotropy value
         ***/
    setAnisotropy(anisotropy) {
      anisotropy = isNaN(anisotropy) ? this.parameters.anisotropy : anisotropy;
      if (this.parameters.anisotropy !== anisotropy) {
        this.parameters.anisotropy = anisotropy;
        this.parameters._shouldUpdate = true;
      }
    }
    /***
     This forces a texture to be updated on the next draw call
     ***/
    needUpdate() {
      this._forceUpdate = true;
    }
    /***
     This uses the requestVideoFrameCallback API to update the texture each time a new frame is displayed
     ***/
    _videoFrameCallback() {
      this._willUpdate = true;
      this.source.requestVideoFrameCallback(() => this._videoFrameCallback());
    }
    /***
     This updloads our texture to the GPU
     Called on init or inside our drawing loop if shouldUpdate property is set to true
     Typically used by videos or canvas
     ***/
    _upload() {
      this._updateGlobalTexParameters();
      if (this.source) {
        this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this._globalParameters.internalFormat, this._globalParameters.format, this._globalParameters.type, this.source);
      } else if (this.sourceType === "fbo") {
        this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this._globalParameters.internalFormat, this._size.width, this._size.height, 0, this._globalParameters.format, this._globalParameters.type, this.source);
      }
      if (!this._uploaded) {
        this.renderer.nextRender.add(() => this._onSourceUploadedCallback && this._onSourceUploadedCallback());
        this._uploaded = true;
      }
    }
    /*** TEXTURE SIZINGS ***/
    /***
         This is used to calculate how to crop/center an texture
    
         returns:
         @sizes (obj): an object containing plane sizes, source sizes and x and y offset to center the source in the plane
         ***/
    _getSizes() {
      if (this.sourceType === "fbo") {
        return {
          parentWidth: this._parent._boundingRect.document.width,
          parentHeight: this._parent._boundingRect.document.height,
          sourceWidth: this._parent._boundingRect.document.width,
          sourceHeight: this._parent._boundingRect.document.height,
          xOffset: 0,
          yOffset: 0
        };
      }
      const scale2 = this._parent.scale ? new Vec2(this._parent.scale.x, this._parent.scale.y) : new Vec2(1, 1);
      const parentWidth = this._parent._boundingRect.document.width * scale2.x;
      const parentHeight = this._parent._boundingRect.document.height * scale2.y;
      const sourceWidth = this._size.width;
      const sourceHeight = this._size.height;
      const sourceRatio = sourceWidth / sourceHeight;
      const parentRatio = parentWidth / parentHeight;
      let xOffset = 0;
      let yOffset = 0;
      if (parentRatio > sourceRatio) {
        yOffset = Math.min(0, parentHeight - parentWidth * (1 / sourceRatio));
      } else if (parentRatio < sourceRatio) {
        xOffset = Math.min(0, parentWidth - parentHeight * sourceRatio);
      }
      return {
        parentWidth,
        parentHeight,
        sourceWidth,
        sourceHeight,
        xOffset,
        yOffset
      };
    }
    /***
         Set the texture scale and then update its matrix
    
         params:
         @scale (Vec2 object): scale to apply on X and Y axes
         ***/
    setScale(scale2) {
      if (!scale2.type || scale2.type !== "Vec2") {
        if (!this.renderer.production) {
          throwWarning(this.type + ": Cannot set scale because the parameter passed is not of Vec2 type:", scale2);
        }
        return;
      }
      scale2.sanitizeNaNValuesWith(this.scale).max(new Vec2(1e-3, 1e-3));
      if (!scale2.equals(this.scale)) {
        this.scale.copy(scale2);
        this.resize();
      }
    }
    setOffset(offset) {
      if (!offset.type || offset.type !== "Vec2") {
        if (!this.renderer.production) {
          throwWarning(this.type + ": Cannot set offset because the parameter passed is not of Vec2 type:", scale);
        }
        return;
      }
      offset.sanitizeNaNValuesWith(this.offset);
      if (!offset.equals(this.offset)) {
        this.offset.copy(offset);
        this.resize();
      }
    }
    /***
     Gets our texture and parent sizes and tells our texture matrix to update based on those values
     ***/
    _setSize() {
      if (this._parent && this._parent._program) {
        const sizes = this._getSizes();
        this._updateTextureMatrix(sizes);
      }
    }
    /***
     This is used to crop/center a texture
     If the texture is using texture matrix then we just have to update its matrix
     If it is a render pass texture we also upload the texture with its new size on the GPU
     ***/
    resize() {
      if (this.sourceType === "fbo") {
        this._size = {
          width: this._parent._size && this._parent._size.width || this._parent._boundingRect.document.width,
          height: this._parent._size && this._parent._size.height || this._parent._boundingRect.document.height
        };
        if (!this._copiedFrom) {
          this.gl.bindTexture(this.gl.TEXTURE_2D, this._sampler.texture);
          this.gl.texImage2D(this.gl.TEXTURE_2D, 0, this._globalParameters.internalFormat, this._size.width, this._size.height, 0, this._globalParameters.format, this._globalParameters.type, null);
        }
      } else if (this.source) {
        this._size = {
          width: this.source.naturalWidth || this.source.width || this.source.videoWidth,
          height: this.source.naturalHeight || this.source.height || this.source.videoHeight
        };
      }
      this._setSize();
    }
    /***
         This updates our textures matrix uniform based on plane and sources sizes
    
         params:
         @sizes (object): object containing plane sizes, source sizes and x and y offset to center the source in the plane
         ***/
    _updateTextureMatrix(sizes) {
      let textureScale = new Vec3(
        sizes.parentWidth / (sizes.parentWidth - sizes.xOffset),
        sizes.parentHeight / (sizes.parentHeight - sizes.yOffset),
        1
      );
      textureScale.x /= this.scale.x;
      textureScale.y /= this.scale.y;
      const textureTranslation = new Mat4([
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        (1 - textureScale.x) / 2 + this.offset.x,
        (1 - textureScale.y) / 2 + this.offset.y,
        0,
        1
      ]);
      this._textureMatrix.matrix = textureTranslation.scale(textureScale);
      this._updateMatrixUniform();
    }
    /***
     This updates our textures matrix GL uniform
     ***/
    _updateMatrixUniform() {
      this.renderer.useProgram(this._parent._program);
      this.gl.uniformMatrix4fv(this._textureMatrix.location, false, this._textureMatrix.matrix.elements);
    }
    /***
     This calls our loading callback and set our media as texture source
     ***/
    _onSourceLoaded(source) {
      this.setSource(source);
      if (this.sourceType === "image") {
        this.renderer.cache.addTexture(this);
      }
    }
    /*** DRAWING ***/
    /***
         This is used to set the WebGL context active texture and bind it
    
         params:
         @texture (texture object): Our texture object containing our WebGL texture and its index
         ***/
    _bindTexture() {
      if (this._canDraw) {
        if (this.renderer.state.activeTexture !== this.index) {
          this.gl.activeTexture(this.gl.TEXTURE0 + this.index);
          this.renderer.state.activeTexture = this.index;
        }
        this.gl.bindTexture(this.gl.TEXTURE_2D, this._sampler.texture);
      }
    }
    /***
     This is called to draw the texture
     ***/
    _draw() {
      if (this._sampler.isActive) {
        this._bindTexture(this);
        if (this.sourceType === "video" && this.source && !this._videoFrameCallbackID && this.source.readyState >= this.source.HAVE_CURRENT_DATA && !this.source.paused) {
          this._willUpdate = true;
        }
        if (this._forceUpdate || this._willUpdate && this.shouldUpdate) {
          this._state.generateMipmap = false;
          this._upload();
        }
        if (this.sourceType === "video") {
          this._willUpdate = false;
        }
        this._forceUpdate = false;
        if (this._parent && this._parent.shareProgram) {
          this._updateMatrixUniform();
        }
      }
      if (this.parameters._shouldUpdate) {
        this._updateTexParameters();
        this.parameters._shouldUpdate = false;
      }
    }
    /*** EVENTS ***/
    /***
         This is called each time a source has been loaded for the first time
         TODO useless?
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our texture to handle chaining
         ***/
    onSourceLoaded(callback) {
      if (callback) {
        this._onSourceLoadedCallback = callback;
      }
      return this;
    }
    /***
         This is called each time a texture has been uploaded to the GPU for the first time
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our texture to handle chaining
         ***/
    onSourceUploaded(callback) {
      if (callback) {
        this._onSourceUploadedCallback = callback;
      }
      return this;
    }
    /*** DESTROYING ***/
    /***
         This is used to destroy a texture and free the memory space
         Usually used on a plane/shader pass/render target removal
    
         params:
         @force (bool, optional): force the texture to be deleted even if cached
         ***/
    _dispose(force = false) {
      if (this.sourceType === "video" || this.sourceType === "image" && !this.renderer.state.isActive) {
        if (this._loader) {
          this._loader._removeSource(this);
        }
        this.source = null;
      } else if (this.sourceType === "canvas") {
        this.source.width = this.source.width;
        this.source = null;
      }
      this._parent = null;
      const shouldDelete = this.gl && !this._copiedFrom && (force || this.sourceType !== "image" || !this.renderer.state.isActive);
      if (shouldDelete) {
        this._canDraw = false;
        this.renderer.cache.removeTexture(this);
        this.gl.activeTexture(this.gl.TEXTURE0 + this.index);
        this.gl.bindTexture(this.gl.TEXTURE_2D, null);
        this.gl.deleteTexture(this._sampler.texture);
      }
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/loaders/TextureLoader.js
  var TextureLoader = class {
    constructor(renderer, crossOrigin = "anonymous") {
      this.type = "TextureLoader";
      renderer = renderer && renderer.renderer || renderer;
      if (!renderer || renderer.type !== "Renderer") {
        throwError(this.type + ": Renderer not passed as first argument", renderer);
      } else if (!renderer.gl) {
        throwError(this.type + ": Renderer WebGL context is undefined", renderer);
      }
      this.renderer = renderer;
      this.gl = this.renderer.gl;
      this.crossOrigin = crossOrigin;
      this.elements = [];
    }
    /***
         Keep a track of all sources loaded via this loader with an els array
         This allows to get clean refs to the event listeners to be able to remove them later
    
         params:
         @source (html element): html image, video or canvas element that has been loaded
         @texture (Texture class object): our newly created texture that will use that source
         @successCallback (function): reference to our success callback
         @errorCallback (function): reference to our error callback
         ***/
    _addElement(source, texture, successCallback, errorCallback) {
      const el = {
        source,
        texture,
        load: this._sourceLoaded.bind(this, source, texture, successCallback),
        error: this._sourceLoadError.bind(this, source, errorCallback)
      };
      this.elements.push(el);
      return el;
    }
    /***
         Handles media loading errors
    
         params:
         @source (html element): html image or video element that has failed to load
         @callback (function): function to execute
         @error (object): loading error
         ***/
    _sourceLoadError(source, callback, error) {
      if (callback) {
        callback(source, error);
      }
    }
    /***
         Handles media loading success
    
         params:
         @source (html element): html image, video or canvas element that has been loaded
         @texture (Texture class object): our newly created texture that will use that source
         @callback (function): function to execute
         ***/
    _sourceLoaded(source, texture, callback) {
      if (!texture._sourceLoaded) {
        texture._onSourceLoaded(source);
        if (this._parent) {
          this._increment && this._increment();
          this.renderer.nextRender.add(() => this._parent._onLoadingCallback && this._parent._onLoadingCallback(texture));
        }
      }
      if (callback) {
        callback(texture);
      }
    }
    /***
         Get the source type based on its file extension if it's a string or it's tag name if its a HTML element
    
         params:
         @source (html element or string): html image, video, canvas element or source url
    
         returns :
         @sourceType (string): either "image", "video", "canvas" or null if source type cannot be determined
         ***/
    _getSourceType(source) {
      let sourceType;
      if (typeof source === "string") {
        if (source.match(/\.(jpeg|jpg|jfif|pjpeg|pjp|gif|bmp|png|webp|svg)$/) !== null) {
          sourceType = "image";
        } else if (source.match(/\.(webm|mp4|ogg|mov)$/) !== null) {
          sourceType = "video";
        }
      } else {
        if (source.tagName.toUpperCase() === "IMG") {
          sourceType = "image";
        } else if (source.tagName.toUpperCase() === "VIDEO") {
          sourceType = "video";
        } else if (source.tagName.toUpperCase() === "CANVAS") {
          sourceType = "canvas";
        }
      }
      return sourceType;
    }
    /***
         Create an image HTML element based on an image source url
    
         params:
         @source (string): source url
    
         returns :
         @image (HTML image element): an HTML image element
         ***/
    _createImage(source) {
      const image = new Image();
      image.crossOrigin = this.crossOrigin;
      image.src = source;
      return image;
    }
    /***
         Create a video HTML element based on a video source url
    
         params:
         @source (string): source url
    
         returns :
         @video (HTML video element): an HTML video element
         ***/
    _createVideo(source) {
      const video = document.createElement("video");
      video.crossOrigin = this.crossOrigin;
      video.src = source;
      return video;
    }
    /***
         This method loads one source
         It checks what type of source it is then use the right loader
    
         params:
         @source (html element): html image, video or canvas element
         @textureOptions (object): parameters to apply to the textures, such as sampler name, repeat wrapping, filters, anisotropy...
         @successCallback (function): function to execute when the source has been loaded
         @errorCallback (function): function to execute if the source fails to load
         ***/
    loadSource(source, textureOptions, successCallback, errorCallback) {
      const sourceType = this._getSourceType(source);
      switch (sourceType) {
        case "image":
          this.loadImage(source, textureOptions, successCallback, errorCallback);
          break;
        case "video":
          this.loadVideo(source, textureOptions, successCallback, errorCallback);
          break;
        case "canvas":
          this.loadCanvas(source, textureOptions, successCallback);
          break;
        default:
          this._sourceLoadError(source, errorCallback, "this source could not be converted into a texture: " + source);
          break;
      }
    }
    /***
         This method loads an array of sources by calling loadSource() for each one of them
    
         params:
         @sources (array of html elements / sources url): array of html images, videos, canvases element or sources url
         @texturesOptions (object): parameters to apply to the textures, such as sampler name, repeat wrapping, filters, anisotropy...
         @successCallback (function): function to execute when each source has been loaded
         @errorCallback (function): function to execute if a source fails to load
         ***/
    loadSources(sources, texturesOptions, successCallback, errorCallback) {
      for (let i = 0; i < sources.length; i++) {
        this.loadSource(sources[i], texturesOptions, successCallback, errorCallback);
      }
    }
    /***
         This method loads an image
         Creates a new texture object right away and once the image is loaded it uses it as our WebGL texture
    
         params:
         @source (image): html image element
         @textureOptions (object): parameters to apply to the textures, such as sampler name, repeat wrapping, filters, anisotropy...
         @successCallback (function): function to execute when the source has been loaded
         @errorCallback (function): function to execute if the source fails to load
         ***/
    loadImage(source, textureOptions = {}, successCallback, errorCallback) {
      if (typeof source === "string") {
        source = this._createImage(source);
      }
      source.crossOrigin = this.crossOrigin;
      if (this._parent) {
        textureOptions = Object.assign(textureOptions, this._parent._texturesOptions);
      }
      const cachedTexture = this.renderer.cache.getTextureFromSource(source);
      if (cachedTexture) {
        const texture2 = new Texture(this.renderer, {
          loader: this,
          fromTexture: cachedTexture,
          sampler: textureOptions.sampler || source.getAttribute("data-sampler"),
          premultiplyAlpha: textureOptions.premultiplyAlpha,
          anisotropy: textureOptions.anisotropy,
          generateMipmap: textureOptions.generateMipmap,
          wrapS: textureOptions.wrapS,
          wrapT: textureOptions.wrapT,
          minFilter: textureOptions.minFilter,
          magFilter: textureOptions.magFilter
        });
        if (successCallback) {
          successCallback(texture2);
        }
        this._parent && this._addToParent(texture2, source, "image");
        return;
      }
      const texture = new Texture(this.renderer, {
        loader: this,
        sampler: textureOptions.sampler || source.getAttribute("data-sampler"),
        premultiplyAlpha: textureOptions.premultiplyAlpha,
        anisotropy: textureOptions.anisotropy,
        generateMipmap: textureOptions.generateMipmap,
        wrapS: textureOptions.wrapS,
        wrapT: textureOptions.wrapT,
        minFilter: textureOptions.minFilter,
        magFilter: textureOptions.magFilter
      });
      const el = this._addElement(source, texture, successCallback, errorCallback);
      if (source.complete) {
        this._sourceLoaded(source, texture, successCallback);
      } else if (source.decode) {
        source.decode().then(this._sourceLoaded.bind(this, source, texture, successCallback)).catch(() => {
          source.addEventListener("load", el.load, false);
          source.addEventListener("error", el.error, false);
        });
      } else {
        source.addEventListener("load", el.load, false);
        source.addEventListener("error", el.error, false);
      }
      this._parent && this._addToParent(texture, source, "image");
    }
    /***
         This method loads an array of images by calling loadImage() for each one of them
    
         params:
         @sources (array of images / images url): array of html images elements or images url
         @texturesOptions (object): parameters to apply to the textures, such as sampler name, repeat wrapping, filters, anisotropy...
         @successCallback (function): function to execute when each source has been loaded
         @errorCallback (function): function to execute if a source fails to load
         ***/
    loadImages(sources, texturesOptions, successCallback, errorCallback) {
      for (let i = 0; i < sources.length; i++) {
        this.loadImage(sources[i], texturesOptions, successCallback, errorCallback);
      }
    }
    /***
         This method loads a video
         Creates a new texture object right away and once the video has enough data it uses it as our WebGL texture
    
         params:
         @source (video): html video element
         @textureOptions (object): parameters to apply to the textures, such as sampler name, repeat wrapping, filters, anisotropy...
         @successCallback (function): function to execute when the source has been loaded
         @errorCallback (function): function to execute if the source fails to load
         ***/
    loadVideo(source, textureOptions = {}, successCallback, errorCallback) {
      if (typeof source === "string") {
        source = this._createVideo(source);
      }
      source.preload = true;
      source.muted = true;
      source.loop = true;
      source.playsinline = true;
      source.crossOrigin = this.crossOrigin;
      if (this._parent) {
        textureOptions = Object.assign(textureOptions, this._parent._texturesOptions);
      }
      const texture = new Texture(this.renderer, {
        loader: this,
        sampler: textureOptions.sampler || source.getAttribute("data-sampler"),
        premultiplyAlpha: textureOptions.premultiplyAlpha,
        anisotropy: textureOptions.anisotropy,
        generateMipmap: textureOptions.generateMipmap,
        wrapS: textureOptions.wrapS,
        wrapT: textureOptions.wrapT,
        minFilter: textureOptions.minFilter,
        magFilter: textureOptions.magFilter
      });
      const el = this._addElement(source, texture, successCallback, errorCallback);
      source.addEventListener("canplaythrough", el.load, false);
      source.addEventListener("error", el.error, false);
      if (source.readyState >= source.HAVE_FUTURE_DATA && successCallback) {
        this._sourceLoaded(source, texture, successCallback);
      }
      source.load();
      this._addToParent && this._addToParent(texture, source, "video");
      if ("requestVideoFrameCallback" in HTMLVideoElement.prototype) {
        el.videoFrameCallback = texture._videoFrameCallback.bind(texture);
        texture._videoFrameCallbackID = source.requestVideoFrameCallback(el.videoFrameCallback);
      }
    }
    /***
         This method loads an array of images by calling loadVideo() for each one of them
    
         params:
         @sources (array of videos / videos url): array of html videos elements or videos url
         @texturesOptions (object): parameters to apply to the textures, such as sampler name, repeat wrapping, filters, anisotropy...
         @successCallback (function): function to execute when each source has been loaded
         @errorCallback (function): function to execute if a source fails to load
         ***/
    loadVideos(sources, texturesOptions, successCallback, errorCallback) {
      for (let i = 0; i < sources.length; i++) {
        this.loadVideo(sources[i], texturesOptions, successCallback, errorCallback);
      }
    }
    /***
         This method loads a canvas
         Creates a new texture object right away and uses the canvas as our WebGL texture
    
         params:
         @source (canvas): html canvas element
         @textureOptions (object): parameters to apply to the textures, such as sampler name, repeat wrapping, filters, anisotropy...
         @successCallback (function): function to execute when the source has been loaded
         ***/
    loadCanvas(source, textureOptions = {}, successCallback) {
      if (this._parent) {
        textureOptions = Object.assign(textureOptions, this._parent._texturesOptions);
      }
      const texture = new Texture(this.renderer, {
        loader: this,
        sampler: textureOptions.sampler || source.getAttribute("data-sampler"),
        premultiplyAlpha: textureOptions.premultiplyAlpha,
        anisotropy: textureOptions.anisotropy,
        generateMipmap: textureOptions.generateMipmap,
        wrapS: textureOptions.wrapS,
        wrapT: textureOptions.wrapT,
        minFilter: textureOptions.minFilter,
        magFilter: textureOptions.magFilter
      });
      this._addElement(source, texture, successCallback, null);
      this._sourceLoaded(source, texture, successCallback);
      this._parent && this._addToParent(texture, source, "canvas");
    }
    /***
         This method loads an array of images by calling loadCanvas() for each one of them
    
         params:
         @sources (array of canvas): array of html canvases elements
         @texturesOptions (object): parameters to apply to the textures, such as sampler name, repeat wrapping, filters, anisotropy...
         @successCallback (function): function to execute when each source has been loaded
         ***/
    loadCanvases(sources, texturesOptions, successCallback) {
      for (let i = 0; i < sources.length; i++) {
        this.loadCanvas(sources[i], texturesOptions, successCallback);
      }
    }
    /*** REMOVING EVENT LISTENERS ***/
    /***
         Cleanly removes a texture source by removing its associated event listeners
    
         params:
         @texture (Texture class object): The texture that contains our source
         ***/
    _removeSource(texture) {
      const el = this.elements.find((element) => element.texture.uuid === texture.uuid);
      if (el) {
        if (texture.sourceType === "image") {
          el.source.removeEventListener("load", el.load, false);
        } else if (texture.sourceType === "video") {
          if (el.videoFrameCallback && texture._videoFrameCallbackID) {
            el.source.cancelVideoFrameCallback(texture._videoFrameCallbackID);
          }
          el.source.removeEventListener("canplaythrough", el.load, false);
          el.source.pause();
          el.source.removeAttribute("src");
          el.source.load();
        }
        el.source.removeEventListener("error", el.error, false);
      }
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/loaders/PlaneTextureLoader.js
  var PlaneTextureLoader = class extends TextureLoader {
    constructor(renderer, parent, {
      sourcesLoaded = 0,
      sourcesToLoad = 0,
      complete = false,
      onComplete = () => {
      }
    } = {}) {
      super(renderer, parent.crossOrigin);
      this.type = "PlaneTextureLoader";
      this._parent = parent;
      if (this._parent.type !== "Plane" && this._parent.type !== "PingPongPlane" && this._parent.type !== "ShaderPass") {
        throwWarning(this.type + ": Wrong parent type assigned to this loader");
        this._parent = null;
      }
      this.sourcesLoaded = sourcesLoaded;
      this.sourcesToLoad = sourcesToLoad;
      this.complete = complete;
      this.onComplete = onComplete;
    }
    /*** TRACK LOADING ***/
    /***
         Sets the total number of assets to load before firing the onComplete event
    
         params:
         @size (int): our curtains object OR our curtains renderer object
         ***/
    _setLoaderSize(size) {
      this.sourcesToLoad = size;
      if (this.sourcesToLoad === 0) {
        this.complete = true;
        this.renderer.nextRender.add(() => this.onComplete && this.onComplete());
      }
    }
    /***
     Increment the number of sources loaded
     ***/
    _increment() {
      this.sourcesLoaded++;
      if (this.sourcesLoaded >= this.sourcesToLoad && !this.complete) {
        this.complete = true;
        this.renderer.nextRender.add(() => this.onComplete && this.onComplete());
      }
    }
    /*** UPDATE PARENT SOURCES AND TEXTURES ARAYS ***/
    /***
         Adds the source to the correct parent assets array
    
         params:
         @source (html element): html image, video or canvas element that has been loaded
         @sourceType (string): either "image", "video" or "canvas"
         ***/
    _addSourceToParent(source, sourceType) {
      if (sourceType === "image") {
        const parentAssetArray = this._parent["images"];
        const isInParent = parentAssetArray.find((element) => element.src === source.src);
        !isInParent && parentAssetArray.push(source);
      } else if (sourceType === "video") {
        const parentAssetArray = this._parent["videos"];
        const isInParent = parentAssetArray.find((element) => element.src === source.src);
        !isInParent && parentAssetArray.push(source);
      } else if (sourceType === "canvas") {
        const parentAssetArray = this._parent["canvases"];
        const isInParent = parentAssetArray.find((element) => element.isSameNode(source));
        !isInParent && parentAssetArray.push(source);
      }
    }
    /***
         Adds the loader parent to the newly created texture
         Also adds the source to the correct parent assets array
    
         params:
         @texture (Texture class object): our newly created texture
         @source (html element): html image, video or canvas element that has been loaded
         @sourceType (string): either "image", "video" or "canvas"
         ***/
    _addToParent(texture, source, sourceType) {
      this._addSourceToParent(source, sourceType);
      this._parent && texture.addParent(this._parent);
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/core/Mesh.js
  var Mesh = class {
    constructor(renderer, type = "Mesh", {
      // program
      shareProgram = false,
      vertexShaderID,
      fragmentShaderID,
      vertexShader,
      fragmentShader,
      uniforms = {},
      // geometry
      widthSegments = 1,
      heightSegments = 1,
      // render order
      renderOrder,
      // drawing
      depthTest = true,
      cullFace = "back",
      // textures
      texturesOptions = {},
      crossOrigin = "anonymous"
    } = {}) {
      this.type = type;
      renderer = renderer && renderer.renderer || renderer;
      if (!renderer || renderer.type !== "Renderer") {
        throwError(this.type + ": Curtains not passed as first argument or Curtains Renderer is missing", renderer);
        setTimeout(() => {
          if (this._onErrorCallback) {
            this._onErrorCallback();
          }
        }, 0);
      }
      this.renderer = renderer;
      this.gl = this.renderer.gl;
      if (!this.gl) {
        if (!this.renderer.production) throwError(this.type + ": Unable to create a " + this.type + " because the Renderer WebGl context is not defined");
        setTimeout(() => {
          if (this._onErrorCallback) {
            this._onErrorCallback();
          }
        }, 0);
      }
      this._canDraw = false;
      this.renderOrder = renderOrder;
      this.shareProgram = shareProgram;
      this._depthTest = depthTest;
      this.cullFace = cullFace;
      if (this.cullFace !== "back" && this.cullFace !== "front" && this.cullFace !== "none") {
        this.cullFace = "back";
      }
      this.textures = [];
      texturesOptions = Object.assign({
        premultiplyAlpha: false,
        anisotropy: 1,
        floatingPoint: "none",
        // accepts "none", "half-float" or "float"
        wrapS: this.gl.CLAMP_TO_EDGE,
        wrapT: this.gl.CLAMP_TO_EDGE,
        minFilter: this.gl.LINEAR,
        magFilter: this.gl.LINEAR
      }, texturesOptions);
      this._texturesOptions = texturesOptions;
      this.crossOrigin = crossOrigin;
      if (!vertexShader && vertexShaderID && document.getElementById(vertexShaderID)) {
        vertexShader = document.getElementById(vertexShaderID).innerHTML;
      }
      if (!fragmentShader && fragmentShaderID && document.getElementById(fragmentShaderID)) {
        fragmentShader = document.getElementById(fragmentShaderID).innerHTML;
      }
      this._initMesh();
      widthSegments = parseInt(widthSegments);
      heightSegments = parseInt(heightSegments);
      this._geometry = new Geometry(this.renderer, {
        width: widthSegments,
        height: heightSegments
        // using a special ID for shader passes to avoid weird buffer binding bugs on mac devices
        //id: this.type === "ShaderPass" ? 1 : widthSegments * heightSegments + widthSegments
      });
      this._program = new Program(this.renderer, {
        parent: this,
        vertexShader,
        fragmentShader
      });
      if (this._program.compiled) {
        this._program.createUniforms(uniforms);
        this.uniforms = this._program.uniformsManager.uniforms;
        this._geometry.setProgram(this._program);
        this.renderer.onSceneChange();
      } else {
        this.renderer.nextRender.add(() => this._onErrorCallback && this._onErrorCallback());
      }
    }
    _initMesh() {
      this.uuid = generateUUID();
      this.loader = new PlaneTextureLoader(this.renderer, this, {
        sourcesLoaded: 0,
        initSourcesToLoad: 0,
        // will change if there's any texture to load on init
        complete: false,
        onComplete: () => {
          this._onReadyCallback && this._onReadyCallback();
          this.renderer.needRender();
        }
      });
      this.images = [];
      this.videos = [];
      this.canvases = [];
      this.userData = {};
      this._canDraw = true;
    }
    /*** RESTORING CONTEXT ***/
    /***
     Used internally to handle context restoration
     ***/
    _restoreContext() {
      this._canDraw = false;
      if (this._matrices) {
        this._matrices = null;
      }
      this._program = new Program(this.renderer, {
        parent: this,
        vertexShader: this._program.vsCode,
        fragmentShader: this._program.fsCode
      });
      if (this._program.compiled) {
        this._geometry.restoreContext(this._program);
        this._program.createUniforms(this.uniforms);
        this.uniforms = this._program.uniformsManager.uniforms;
        this._programRestored();
      }
    }
    /***
         This function adds a render target to a mesh
    
         params :
         @renderTarger (RenderTarget): the render target to add to that mesh
         ***/
    setRenderTarget(renderTarget) {
      if (!renderTarget || renderTarget.type !== "RenderTarget") {
        if (!this.renderer.production) {
          throwWarning(this.type + ": Could not set the render target because the argument passed is not a RenderTarget class object", renderTarget);
        }
        return;
      }
      if (this.type === "Plane") {
        this.renderer.scene.removePlane(this);
      }
      this.target = renderTarget;
      if (this.type === "Plane") {
        this.renderer.scene.addPlane(this);
      }
    }
    /***
         Set the mesh render order to draw it above or behind other meshes
    
         params :
         @renderOrder (int): new render order to apply: higher number means a mesh is drawn on top of others
         ***/
    setRenderOrder(renderOrder = 0) {
      renderOrder = isNaN(renderOrder) ? this.renderOrder : parseInt(renderOrder);
      if (renderOrder !== this.renderOrder) {
        this.renderOrder = renderOrder;
        this.renderer.scene.setPlaneRenderOrder(this);
      }
    }
    /*** IMAGES, VIDEOS AND CANVASES LOADING ***/
    /***
         This method creates a new Texture and adds it to the mesh
    
         params :
         @textureOptions (object, optional) : Parameters to apply to that texture (see Texture class). Will be merged with the mesh default textures options
    
         returns :
         @texture: our newly created texture
         ***/
    createTexture(textureOptions = {}) {
      const texture = new Texture(this.renderer, Object.assign(this._texturesOptions, textureOptions));
      texture.addParent(this);
      return texture;
    }
    /***
     Shortcut for addParent() Texture class method
     ***/
    addTexture(texture) {
      if (!texture || texture.type !== "Texture") {
        if (!this.renderer.production) {
          throwWarning(this.type + ": cannot add ", texture, " to this " + this.type + " because it is not a valid texture");
        }
        return;
      }
      texture.addParent(this);
    }
    /***
         This method handles the sources loading process
    
         params :
         @sourcesArray (array): array of html images, videos or canvases elements
         @texturesOptions (object, optional) : Parameters to apply to those textures (see Texture class). Will be merged with the mesh default textures options
         @successCallback (function): callback to execute on source loading success
         @errorCallback (function): callback to execute on source loading error
         ***/
    loadSources(sourcesArray, texturesOptions = {}, successCallback, errorCallback) {
      for (let i = 0; i < sourcesArray.length; i++) {
        this.loadSource(sourcesArray[i], texturesOptions, successCallback, errorCallback);
      }
    }
    /***
         This method loads one source using our mesh loader (see PlaneTextureLoader class)
    
         params :
         @source (html element) : html image, video or canvas element
         @textureOptions (object, optional) : Parameters to apply to that texture (see Texture class). Will be merged with the mesh default textures options
         @successCallback (function): callback to execute on source loading success
         @errorCallback (function): callback to execute on source loading error
         ***/
    loadSource(source, textureOptions = {}, successCallback, errorCallback) {
      this.loader.loadSource(source, Object.assign(this._texturesOptions, textureOptions), (texture) => {
        successCallback && successCallback(texture);
      }, (source2, error) => {
        if (!this.renderer.production) {
          throwWarning(this.type + ": this HTML tag could not be converted into a texture:", source2.tagName);
        }
        errorCallback && errorCallback(source2, error);
      });
    }
    /***
         This method loads an image using our mesh loader (see PlaneTextureLoader class)
    
         params :
         @source (image) : html image element
         @textureOptions (object, optional) : Parameters to apply to that texture (see Texture class). Will be merged with the mesh default textures options
         @successCallback (function): callback to execute on source loading success
         @errorCallback (function): callback to execute on source loading error
         ***/
    loadImage(source, textureOptions = {}, successCallback, errorCallback) {
      this.loader.loadImage(source, Object.assign(this._texturesOptions, textureOptions), (texture) => {
        successCallback && successCallback(texture);
      }, (source2, error) => {
        if (!this.renderer.production) {
          throwWarning(this.type + ": There has been an error:\n", error, "\nwhile loading this image:\n", source2);
        }
        errorCallback && errorCallback(source2, error);
      });
    }
    /***
         This method loads a video using the mesh loader (see PlaneTextureLoader class)
    
         params :
         @source (video) : html video element
         @textureOptions (object, optional) : Parameters to apply to that texture (see Texture class). Will be merged with the mesh default textures options
         @successCallback (function): callback to execute on source loading success
         @errorCallback (function): callback to execute on source loading error
         ***/
    loadVideo(source, textureOptions = {}, successCallback, errorCallback) {
      this.loader.loadVideo(source, Object.assign(this._texturesOptions, textureOptions), (texture) => {
        successCallback && successCallback(texture);
      }, (source2, error) => {
        if (!this.renderer.production) {
          throwWarning(this.type + ": There has been an error:\n", error, "\nwhile loading this video:\n", source2);
        }
        errorCallback && errorCallback(source2, error);
      });
    }
    /***
         This method loads a canvas using the mesh loader (see PlaneTextureLoader class)
    
         params :
         @source (canvas) : html canvas element
         @textureOptions (object, optional) : Parameters to apply to that texture (see Texture class). Will be merged with the mesh default textures options
         @successCallback (function): callback to execute on source loading success
         ***/
    loadCanvas(source, textureOptions = {}, successCallback) {
      this.loader.loadCanvas(source, Object.assign(this._texturesOptions, textureOptions), (texture) => {
        successCallback && successCallback(texture);
      });
    }
    /*** LOAD ARRAYS ***/
    /***
         Loads an array of images
    
         params :
         @imagesArray (array) : array of html image elements
         @texturesOptions (object, optional) : Parameters to apply to those textures (see Texture class). Will be merged with the mesh default textures options
         @successCallback (function): callback to execute on source loading success
         @errorCallback (function): callback to execute on source loading error
         ***/
    loadImages(imagesArray, texturesOptions = {}, successCallback, errorCallback) {
      for (let i = 0; i < imagesArray.length; i++) {
        this.loadImage(imagesArray[i], texturesOptions, successCallback, errorCallback);
      }
    }
    /***
         Loads an array of videos
    
         params :
         @videosArray (array) : array of html video elements
         @texturesOptions (object, optional) : Parameters to apply to those textures (see Texture class). Will be merged with the mesh default textures options
         @successCallback (function): callback to execute on source loading success
         @errorCallback (function): callback to execute on source loading error
         ***/
    loadVideos(videosArray, texturesOptions = {}, successCallback, errorCallback) {
      for (let i = 0; i < videosArray.length; i++) {
        this.loadVideo(videosArray[i], texturesOptions, successCallback, errorCallback);
      }
    }
    /***
         Loads an array of canvases
    
         params :
         @canvasesArray (array) : array of html canvas elements
         @texturesOptions (object, optional) : Parameters to apply to those textures (see Texture class). Will be merged with the mesh default textures options
         @successCallback (function): callback to execute on source loading success
         @errorCallback (function): callback to execute on source loading error
         ***/
    loadCanvases(canvasesArray, texturesOptions = {}, successCallback) {
      for (let i = 0; i < canvasesArray.length; i++) {
        this.loadCanvas(canvasesArray[i], texturesOptions, successCallback);
      }
    }
    /***
     This has to be called in order to play the planes videos
     We need this because on mobile devices we can't start playing a video without a user action
     Once the video has started playing we set an interval and update a new frame to our our texture at a 30FPS rate
     ***/
    playVideos() {
      for (let i = 0; i < this.textures.length; i++) {
        const texture = this.textures[i];
        if (texture.sourceType === "video") {
          const playPromise = texture.source.play();
          if (playPromise !== void 0) {
            playPromise.catch((error) => {
              if (!this.renderer.production) throwWarning(this.type + ": Could not play the video : ", error);
            });
          }
        }
      }
    }
    /*** DRAW THE PLANE ***/
    /***
     We draw the plane, ie bind the buffers, set the active textures and draw it
     ***/
    _draw() {
      this.renderer.setDepth(this._depthTest);
      this.renderer.setFaceCulling(this.cullFace);
      this._program.updateUniforms();
      this._geometry.bindBuffers();
      this.renderer.state.forceBufferUpdate = false;
      for (let i = 0; i < this.textures.length; i++) {
        this.textures[i]._draw();
      }
      this._geometry.draw();
      this.renderer.state.activeTexture = null;
      this._onAfterRenderCallback && this._onAfterRenderCallback();
    }
    /*** EVENTS ***/
    /***
         This is called each time a mesh can't be instanciated
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our plane to handle chaining
         ***/
    onError(callback) {
      if (callback) {
        this._onErrorCallback = callback;
      }
      return this;
    }
    /***
         This is called each time a mesh's image has been loaded. Useful to handle a loader
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our plane to handle chaining
         ***/
    onLoading(callback) {
      if (callback) {
        this._onLoadingCallback = callback;
      }
      return this;
    }
    /***
         This is called when a mesh is ready to be drawn
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our plane to handle chaining
         ***/
    onReady(callback) {
      if (callback) {
        this._onReadyCallback = callback;
      }
      return this;
    }
    /***
         This is called at each requestAnimationFrame call
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our plane to handle chaining
         ***/
    onRender(callback) {
      if (callback) {
        this._onRenderCallback = callback;
      }
      return this;
    }
    /***
         This is called at each requestAnimationFrame call for each mesh after the draw call
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our plane to handle chaining
         ***/
    onAfterRender(callback) {
      if (callback) {
        this._onAfterRenderCallback = callback;
      }
      return this;
    }
    /*** DESTROYING ***/
    /***
     Remove an element by calling the appropriate renderer method
     ***/
    remove() {
      this._canDraw = false;
      if (this.target) {
        this.renderer.bindFrameBuffer(null);
      }
      this._dispose();
      if (this.type === "Plane") {
        this.renderer.removePlane(this);
      } else if (this.type === "ShaderPass") {
        if (this.target) {
          this.target._shaderPass = null;
          this.target.remove();
          this.target = null;
        }
        this.renderer.removeShaderPass(this);
      }
    }
    /***
     This deletes all our mesh webgl bindings and its textures
     ***/
    _dispose() {
      if (this.gl) {
        this._geometry && this._geometry.dispose();
        if (this.target && this.type === "ShaderPass") {
          this.renderer.removeRenderTarget(this.target);
          this.textures.shift();
        }
        for (let i = 0; i < this.textures.length; i++) {
          this.textures[i]._dispose();
        }
        this.textures = null;
      }
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/core/DOMMesh.js
  var DOMMesh = class extends Mesh {
    constructor(renderer, htmlElement, type = "DOMMesh", {
      // Mesh params
      shareProgram,
      widthSegments,
      heightSegments,
      renderOrder,
      depthTest,
      cullFace,
      uniforms,
      vertexShaderID,
      fragmentShaderID,
      vertexShader,
      fragmentShader,
      texturesOptions,
      crossOrigin
    } = {}) {
      vertexShaderID = vertexShaderID || htmlElement && htmlElement.getAttribute("data-vs-id");
      fragmentShaderID = fragmentShaderID || htmlElement && htmlElement.getAttribute("data-fs-id");
      super(renderer, type, {
        shareProgram,
        widthSegments,
        heightSegments,
        renderOrder,
        depthTest,
        cullFace,
        uniforms,
        vertexShaderID,
        fragmentShaderID,
        vertexShader,
        fragmentShader,
        texturesOptions,
        crossOrigin
      });
      this.htmlElement = htmlElement;
      if (!this.htmlElement || this.htmlElement.length === 0) {
        if (!this.renderer.production) throwWarning(this.type + ": The HTML element you specified does not currently exists in the DOM");
      }
      this._setDocumentSizes();
    }
    /*** PLANE SIZES ***/
    /***
     Set our plane dimensions and positions relative to document
     Triggers reflow!
     ***/
    _setDocumentSizes() {
      let planeBoundingRect = this.htmlElement.getBoundingClientRect();
      if (!this._boundingRect) this._boundingRect = {};
      this._boundingRect.document = {
        width: planeBoundingRect.width * this.renderer.pixelRatio,
        height: planeBoundingRect.height * this.renderer.pixelRatio,
        top: planeBoundingRect.top * this.renderer.pixelRatio,
        left: planeBoundingRect.left * this.renderer.pixelRatio
      };
    }
    /*** BOUNDING BOXES GETTERS ***/
    /***
         Useful to get our plane HTML element bounding rectangle without triggering a reflow/layout
    
         returns :
         @boundingRectangle (obj): an object containing our plane HTML element bounding rectangle (width, height, top, bottom, right and left properties)
         ***/
    getBoundingRect() {
      return {
        width: this._boundingRect.document.width,
        height: this._boundingRect.document.height,
        top: this._boundingRect.document.top,
        left: this._boundingRect.document.left,
        // right = left + width, bottom = top + height
        right: this._boundingRect.document.left + this._boundingRect.document.width,
        bottom: this._boundingRect.document.top + this._boundingRect.document.height
      };
    }
    /***
     Handles each plane resizing
     used internally when our container is resized
     ***/
    resize() {
      this._setDocumentSizes();
      if (this.type === "Plane") {
        this.setPerspective(this.camera.fov, this.camera.near, this.camera.far);
        this._applyWorldPositions();
      }
      for (let i = 0; i < this.textures.length; i++) {
        this.textures[i].resize();
      }
      this.renderer.nextRender.add(() => this._onAfterResizeCallback && this._onAfterResizeCallback());
    }
    /*** INTERACTION ***/
    /***
         This function takes the mouse position relative to the document and returns it relative to our plane
         It ranges from -1 to 1 on both axis
    
         params :
         @mouseCoordinates (Vec2 object): coordinates of the mouse
    
         returns :
         @mousePosition (Vec2 object): the mouse position relative to our plane in WebGL space coordinates
         ***/
    mouseToPlaneCoords(mouseCoordinates) {
      const scale2 = this.scale ? this.scale : new Vec2(1, 1);
      const scaleAdjustment = new Vec2(
        (this._boundingRect.document.width - this._boundingRect.document.width * scale2.x) / 2,
        (this._boundingRect.document.height - this._boundingRect.document.height * scale2.y) / 2
      );
      const planeBoundingRect = {
        width: this._boundingRect.document.width * scale2.x / this.renderer.pixelRatio,
        height: this._boundingRect.document.height * scale2.y / this.renderer.pixelRatio,
        top: (this._boundingRect.document.top + scaleAdjustment.y) / this.renderer.pixelRatio,
        left: (this._boundingRect.document.left + scaleAdjustment.x) / this.renderer.pixelRatio
      };
      return new Vec2(
        (mouseCoordinates.x - planeBoundingRect.left) / planeBoundingRect.width * 2 - 1,
        1 - (mouseCoordinates.y - planeBoundingRect.top) / planeBoundingRect.height * 2
      );
    }
    /*** EVENTS ***/
    /***
         This is called each time a plane has been resized
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our plane to handle chaining
         ***/
    onAfterResize(callback) {
      if (callback) {
        this._onAfterResizeCallback = callback;
      }
      return this;
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/camera/Camera.js
  var Camera = class {
    constructor({
      fov = 50,
      near = 0.1,
      far = 150,
      width,
      height,
      pixelRatio = 1
    } = {}) {
      this.position = new Vec3();
      this.projectionMatrix = new Mat4();
      this.worldMatrix = new Mat4();
      this.viewMatrix = new Mat4();
      this._shouldUpdate = false;
      this.setSize();
      this.setPerspective(fov, near, far, width, height, pixelRatio);
    }
    /***
         Sets the camera field of view
         Update the camera projection matrix only if the fov actually changed
    
         params:
         @fov (float, optional): field of view to use
         ***/
    setFov(fov) {
      fov = isNaN(fov) ? this.fov : parseFloat(fov);
      fov = Math.max(1, Math.min(fov, 179));
      if (fov !== this.fov) {
        this.fov = fov;
        this.setPosition();
        this.setCSSPerspective();
        this._shouldUpdate = true;
      }
    }
    /***
         Sets the camera near plane value
         Update the camera projection matrix only if the near plane actually changed
    
         params:
         @near (float, optional): near plane value to use
         ***/
    setNear(near) {
      near = isNaN(near) ? this.near : parseFloat(near);
      near = Math.max(near, 0.01);
      if (near !== this.near) {
        this.near = near;
        this._shouldUpdate = true;
      }
    }
    /***
         Sets the camera far plane value
         Update the camera projection matrix only if the far plane actually changed
    
         params:
         @far (float, optional): far plane value to use
         ***/
    setFar(far) {
      far = isNaN(far) ? this.far : parseFloat(far);
      far = Math.max(far, 50);
      if (far !== this.far) {
        this.far = far;
        this._shouldUpdate = true;
      }
    }
    /***
         Sets the camera pixel ratio value
         Update the camera projection matrix only if the pixel ratio actually changed
    
         params:
         @pixelRatio (float, optional): pixelRatio value to use
         ***/
    setPixelRatio(pixelRatio) {
      if (pixelRatio !== this.pixelRatio) {
        this._shouldUpdate = true;
      }
      this.pixelRatio = pixelRatio;
    }
    /***
         Sets the camera width and height
         Update the camera projection matrix only if the width or height actually changed
    
         params:
         @width (float, optional): width value to use
         @height (float, optional): height value to use
         ***/
    setSize(width, height) {
      if (width !== this.width || height !== this.height) {
        this._shouldUpdate = true;
      }
      this.width = width;
      this.height = height;
    }
    /***
         Sets the camera perspective
         Update the camera projection matrix if our _shouldUpdate flag is true
    
         params:
         @fov (float, optional): field of view to use
         @near (float, optional): near plane value to use
         @far (float, optional): far plane value to use
         @width (float, optional): width value to use
         @height (float, optional): height value to use
         @pixelRatio (float, optional): pixelRatio value to use
         ***/
    setPerspective(fov, near, far, width, height, pixelRatio) {
      this.setPixelRatio(pixelRatio);
      this.setSize(width, height);
      this.setFov(fov);
      this.setNear(near);
      this.setFar(far);
      if (this._shouldUpdate) {
        this.updateProjectionMatrix();
      }
    }
    /***
     Sets the camera position based on its fov
     Used by the Plane class objects to scale the planes with the right amount
     ***/
    setPosition() {
      this.position.set(0, 0, Math.tan(Math.PI / 180 * 0.5 * this.fov) * 2);
      this.worldMatrix.setFromArray([
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        0,
        0,
        0,
        1,
        0,
        this.position.x,
        this.position.y,
        this.position.z,
        1
      ]);
      this.viewMatrix = this.viewMatrix.copy(this.worldMatrix).getInverse();
    }
    /***
     Sets a CSSPerspective property based on width, height, pixelRatio and fov
     Used to translate planes along the Z axis using pixel units as CSS would do
     ***/
    setCSSPerspective() {
      this.CSSPerspective = Math.pow(Math.pow(this.width / (2 * this.pixelRatio), 2) + Math.pow(this.height / (2 * this.pixelRatio), 2), 0.5) / (this.position.z * 0.5);
    }
    /***
     Updates the camera projection matrix
     ***/
    updateProjectionMatrix() {
      const aspect = this.width / this.height;
      const top = this.near * Math.tan(Math.PI / 180 * 0.5 * this.fov);
      const height = 2 * top;
      const width = aspect * height;
      const left = -0.5 * width;
      const right = left + width;
      const bottom = top - height;
      const x = 2 * this.near / (right - left);
      const y = 2 * this.near / (top - bottom);
      const a = (right + left) / (right - left);
      const b = (top + bottom) / (top - bottom);
      const c = -(this.far + this.near) / (this.far - this.near);
      const d = -2 * this.far * this.near / (this.far - this.near);
      this.projectionMatrix.setFromArray([
        x,
        0,
        0,
        0,
        0,
        y,
        0,
        0,
        a,
        b,
        c,
        -1,
        0,
        0,
        d,
        0
      ]);
    }
    /***
     Force the projection matrix to update (used in Plane class objects context restoration)
     ***/
    forceUpdate() {
      this._shouldUpdate = true;
    }
    /***
     Cancel the projection matrix update (used in Plane class objects after the projection matrix has been updated)
     ***/
    cancelUpdate() {
      this._shouldUpdate = false;
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/math/Quat.js
  var Quat = class _Quat {
    constructor(elements = new Float32Array([0, 0, 0, 1]), axisOrder = "XYZ") {
      this.type = "Quat";
      this.elements = elements;
      this.axisOrder = axisOrder;
    }
    /***
         Sets the quaternion values from an array
    
         params:
         @array (array): an array of at least 4 elements
    
         returns:
         @this (Quat class object): this quaternion after being set
         ***/
    setFromArray(array) {
      this.elements[0] = array[0];
      this.elements[1] = array[1];
      this.elements[2] = array[2];
      this.elements[3] = array[3];
      return this;
    }
    /***
         Sets the quaternion axis order
    
         params:
         @axisOrder (string): an array of at least 4 elements
    
         returns:
         @this (Quat class object): this quaternion after axis order has been set
         ***/
    setAxisOrder(axisOrder) {
      axisOrder = axisOrder.toUpperCase();
      switch (axisOrder) {
        case "XYZ":
        case "YXZ":
        case "ZXY":
        case "ZYX":
        case "YZX":
        case "XZY":
          this.axisOrder = axisOrder;
          break;
        default:
          this.axisOrder = "XYZ";
      }
      return this;
    }
    /***
         Copy a quaternion into this quaternion
    
         params:
         @vector (Quat): quaternion to copy
    
         returns:
         @this (Quat): this quaternion after copy
         ***/
    copy(quaternion) {
      this.elements = quaternion.elements;
      this.axisOrder = quaternion.axisOrder;
      return this;
    }
    /***
         Clone a quaternion
    
         returns:
         @clonedQuaternion (Quat): cloned quaternion
         ***/
    clone() {
      return new _Quat().copy(this);
    }
    /***
         Checks if 2 quaternions are equal
    
         returns:
         @isEqual (bool): whether the quaternions are equals or not
         ***/
    equals(quaternion) {
      return this.elements[0] === quaternion.elements[0] && this.elements[1] === quaternion.elements[1] && this.elements[2] === quaternion.elements[2] && this.elements[3] === quaternion.elements[3] && this.axisOrder === quaternion.axisOrder;
    }
    /***
         Sets a rotation quaternion using Euler angles and its axis order
    
         params:
         @vector (Vec3 class object): rotation vector to set our quaternion from
    
         returns :
         @this (Quat class object): quaternion after having applied the rotation
         ***/
    setFromVec3(vector) {
      const ax = vector.x * 0.5;
      const ay = vector.y * 0.5;
      const az = vector.z * 0.5;
      const cosx = Math.cos(ax);
      const cosy = Math.cos(ay);
      const cosz = Math.cos(az);
      const sinx = Math.sin(ax);
      const siny = Math.sin(ay);
      const sinz = Math.sin(az);
      if (this.axisOrder === "XYZ") {
        this.elements[0] = sinx * cosy * cosz + cosx * siny * sinz;
        this.elements[1] = cosx * siny * cosz - sinx * cosy * sinz;
        this.elements[2] = cosx * cosy * sinz + sinx * siny * cosz;
        this.elements[3] = cosx * cosy * cosz - sinx * siny * sinz;
      } else if (this.axisOrder === "YXZ") {
        this.elements[0] = sinx * cosy * cosz + cosx * siny * sinz;
        this.elements[1] = cosx * siny * cosz - sinx * cosy * sinz;
        this.elements[2] = cosx * cosy * sinz - sinx * siny * cosz;
        this.elements[3] = cosx * cosy * cosz + sinx * siny * sinz;
      } else if (this.axisOrder === "ZXY") {
        this.elements[0] = sinx * cosy * cosz - cosx * siny * sinz;
        this.elements[1] = cosx * siny * cosz + sinx * cosy * sinz;
        this.elements[2] = cosx * cosy * sinz + sinx * siny * cosz;
        this.elements[3] = cosx * cosy * cosz - sinx * siny * sinz;
      } else if (this.axisOrder === "ZYX") {
        this.elements[0] = sinx * cosy * cosz - cosx * siny * sinz;
        this.elements[1] = cosx * siny * cosz + sinx * cosy * sinz;
        this.elements[2] = cosx * cosy * sinz - sinx * siny * cosz;
        this.elements[3] = cosx * cosy * cosz + sinx * siny * sinz;
      } else if (this.axisOrder === "YZX") {
        this.elements[0] = sinx * cosy * cosz + cosx * siny * sinz;
        this.elements[1] = cosx * siny * cosz + sinx * cosy * sinz;
        this.elements[2] = cosx * cosy * sinz - sinx * siny * cosz;
        this.elements[3] = cosx * cosy * cosz - sinx * siny * sinz;
      } else if (this.axisOrder === "XZY") {
        this.elements[0] = sinx * cosy * cosz - cosx * siny * sinz;
        this.elements[1] = cosx * siny * cosz - sinx * cosy * sinz;
        this.elements[2] = cosx * cosy * sinz + sinx * siny * cosz;
        this.elements[3] = cosx * cosy * cosz + sinx * siny * sinz;
      }
      return this;
    }
  };

  // node_modules/.pnpm/curtainsjs@7.3.3/node_modules/curtainsjs/src/core/Plane.js
  var Plane = class extends DOMMesh {
    constructor(renderer, htmlElement, {
      // Mesh params
      shareProgram,
      widthSegments,
      heightSegments,
      renderOrder = 0,
      depthTest,
      cullFace,
      uniforms,
      vertexShaderID,
      fragmentShaderID,
      vertexShader,
      fragmentShader,
      texturesOptions,
      crossOrigin,
      // Plane specific params
      alwaysDraw = false,
      visible = true,
      transparent = false,
      drawCheckMargins = {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0
      },
      autoloadSources = true,
      watchScroll = true,
      fov = 50
    } = {}) {
      super(renderer, htmlElement, "Plane", {
        shareProgram,
        widthSegments,
        heightSegments,
        renderOrder,
        depthTest,
        cullFace,
        uniforms,
        vertexShaderID,
        fragmentShaderID,
        vertexShader,
        fragmentShader,
        texturesOptions,
        crossOrigin
      });
      this.index = this.renderer.planes.length;
      this.target = null;
      this.alwaysDraw = alwaysDraw;
      this._shouldDraw = true;
      this.visible = visible;
      this._transparent = transparent;
      this.drawCheckMargins = drawCheckMargins;
      this.autoloadSources = autoloadSources;
      this.watchScroll = watchScroll;
      this._updateMVMatrix = false;
      this.camera = new Camera({
        fov,
        width: this.renderer._boundingRect.width,
        height: this.renderer._boundingRect.height,
        pixelRatio: this.renderer.pixelRatio
      });
      if (this._program.compiled) {
        this._initPlane();
        this.renderer.scene.addPlane(this);
        this.renderer.planes.push(this);
      }
    }
    /*** RESTORING CONTEXT ***/
    /***
     Used internally to handle context restoration after the program has been successfully compiled again
     ***/
    _programRestored() {
      if (this.target) {
        this.setRenderTarget(this.renderer.renderTargets[this.target.index]);
      }
      this._initMatrices();
      this.setPerspective(this.camera.fov, this.camera.near, this.camera.far);
      this._applyWorldPositions();
      this.renderer.scene.addPlane(this);
      for (let i = 0; i < this.textures.length; i++) {
        this.textures[i]._parent = this;
        this.textures[i]._restoreContext();
      }
      this._canDraw = true;
    }
    /***
     Init our basic plane values (transformations, positions, camera, sources)
     ***/
    _initPlane() {
      this._initTransformValues();
      this._initPositions();
      this.setPerspective(this.camera.fov, this.camera.near, this.camera.far);
      this._initSources();
    }
    /*** TRANSFORMATIONS, PROJECTION & MATRICES ***/
    /***
     Set/reset plane's transformation values: rotation, scale, translation, transform origin
     ***/
    _initTransformValues() {
      this.rotation = new Vec3();
      this.quaternion = new Quat();
      this.relativeTranslation = new Vec3();
      this._translation = new Vec3();
      this.scale = new Vec3(1, 1, 1);
      this.transformOrigin = new Vec3(0.5, 0.5, 0);
    }
    /***
         Reset our plane transformation values and HTML element if specified (and valid)
    
         params :
         @htmlElement (HTML element, optional) : if provided, new HTML element to use as a reference for sizes and position syncing.
         ***/
    resetPlane(htmlElement) {
      this._initTransformValues();
      if (htmlElement !== null && !!htmlElement) {
        this.htmlElement = htmlElement;
        this.updatePosition();
      } else if (!htmlElement && !this.renderer.production) {
        throwWarning(this.type + ": You are trying to reset a plane with a HTML element that does not exist. The old HTML element will be kept instead.");
      }
    }
    /***
     This function removes the plane current render target
     ***/
    removeRenderTarget() {
      if (this.target) {
        this.renderer.scene.removePlane(this);
        this.target = null;
        this.renderer.scene.addPlane(this);
      }
    }
    /***
     Init our plane position: set its matrices, its position and perspective
     ***/
    _initPositions() {
      this._initMatrices();
      this._applyWorldPositions();
    }
    /***
     Init our plane model view and projection matrices and set their uniform locations
     ***/
    _initMatrices() {
      this._matrices = {
        mvMatrix: {
          name: "uMVMatrix",
          matrix: new Mat4(),
          location: this.gl.getUniformLocation(this._program.program, "uMVMatrix")
        },
        pMatrix: {
          name: "uPMatrix",
          matrix: new Mat4(),
          // will be set after
          location: this.gl.getUniformLocation(this._program.program, "uPMatrix")
        }
      };
    }
    /***
     Set our plane dimensions and positions relative to clip spaces
     ***/
    _setWorldSizes() {
      const planeCenter = {
        x: this._boundingRect.document.width / 2 + this._boundingRect.document.left,
        y: this._boundingRect.document.height / 2 + this._boundingRect.document.top
      };
      const containerCenter = {
        x: this.renderer._boundingRect.width / 2 + this.renderer._boundingRect.left,
        y: this.renderer._boundingRect.height / 2 + this.renderer._boundingRect.top
      };
      this._boundingRect.world = {
        width: this._boundingRect.document.width / this.renderer._boundingRect.width,
        height: this._boundingRect.document.height / this.renderer._boundingRect.height,
        top: (containerCenter.y - planeCenter.y) / this.renderer._boundingRect.height,
        left: (planeCenter.x - containerCenter.x) / this.renderer._boundingRect.height
      };
      this._boundingRect.world.scale = {
        x: this.renderer._boundingRect.width / this.renderer._boundingRect.height * this._boundingRect.world.width / 2,
        y: this._boundingRect.world.height / 2
      };
    }
    /*** PLANES PERSPECTIVES, SCALES AND ROTATIONS ***/
    /***
     This will set our perspective matrix and update our perspective matrix uniform
     used internally at each draw call if needed
     ***/
    _setPerspectiveMatrix() {
      if (this.shareProgram || !this.shareProgram && this.camera._shouldUpdate) {
        this.renderer.useProgram(this._program);
        this.gl.uniformMatrix4fv(this._matrices.pMatrix.location, false, this._matrices.pMatrix.matrix.elements);
      }
      this.camera.cancelUpdate();
    }
    /***
         This will set our perspective matrix new parameters (fov, near plane and far plane)
         used internally but can be used externally as well to change fov for example
    
         params :
         @fov (float): the field of view
         @near (float): the nearest point where object are displayed
         @far (float): the farthest point where object are displayed
         ***/
    setPerspective(fov, near, far) {
      this.camera.setPerspective(fov, near, far, this.renderer._boundingRect.width, this.renderer._boundingRect.height, this.renderer.pixelRatio);
      if (this.renderer.state.isContextLost) {
        this.camera.forceUpdate();
      }
      this._matrices.pMatrix.matrix = this.camera.projectionMatrix;
      this._updateMVMatrix = this.camera._shouldUpdate;
    }
    /***
     This will set our model view matrix
     used internally at each draw call if needed
     It will calculate our matrix based on its plane translation, rotation and scale
     ***/
    _setMVMatrix() {
      if (this._updateMVMatrix) {
        this._translation.z = -((1 - this.relativeTranslation.z / this.camera.CSSPerspective) / this.camera.position.z);
        const origin = new Vec3(
          (this.transformOrigin.x * 2 - 1) * this._boundingRect.world.scale.x,
          -(this.transformOrigin.y * 2 - 1) * this._boundingRect.world.scale.y,
          this.transformOrigin.z
        );
        let transformFromOrigin = new Mat4().composeFromOrigin(this._translation, this.quaternion, this.scale, origin);
        const scaleMatrix = new Mat4([
          this._boundingRect.world.scale.x,
          0,
          0,
          0,
          0,
          this._boundingRect.world.scale.y,
          0,
          0,
          0,
          0,
          1,
          0,
          0,
          0,
          0,
          1
        ]);
        this._matrices.mvMatrix.matrix = transformFromOrigin.multiply(scaleMatrix);
        this._matrices.mVPMatrix = this._matrices.pMatrix.matrix.multiply(this._matrices.mvMatrix.matrix);
        if (!this.alwaysDraw) {
          this._shouldDrawCheck();
        }
      }
      if (this.shareProgram || !this.shareProgram && this._updateMVMatrix) {
        this.renderer.useProgram(this._program);
        this.gl.uniformMatrix4fv(this._matrices.mvMatrix.location, false, this._matrices.mvMatrix.matrix.elements);
      }
      this._updateMVMatrix = false;
    }
    /***
         This will set our plane scale
         used internally but can be used externally as well
    
         params :
         @scale (Vec2 object): scale to apply on X and Y axes
         ***/
    setScale(scale2) {
      if (!scale2.type || scale2.type !== "Vec2") {
        if (!this.renderer.production) {
          throwWarning(this.type + ": Cannot set scale because the parameter passed is not of Vec2 type:", scale2);
        }
        return;
      }
      scale2.sanitizeNaNValuesWith(this.scale).max(new Vec2(1e-3, 1e-3));
      if (scale2.x !== this.scale.x || scale2.y !== this.scale.y) {
        this.scale.set(scale2.x, scale2.y, 1);
        for (let i = 0; i < this.textures.length; i++) {
          this.textures[i].resize();
        }
        this._updateMVMatrix = true;
      }
    }
    /***
         This will set our plane rotation
         used internally but can be used externally as well
    
         params :
         @rotation (Vec3 object): rotation to apply on X, Y and Z axes (in radians)
         ***/
    setRotation(rotation) {
      if (!rotation.type || rotation.type !== "Vec3") {
        if (!this.renderer.production) {
          throwWarning(this.type + ": Cannot set rotation because the parameter passed is not of Vec3 type:", rotation);
        }
        return;
      }
      rotation.sanitizeNaNValuesWith(this.rotation);
      if (!rotation.equals(this.rotation)) {
        this.rotation.copy(rotation);
        this.quaternion.setFromVec3(this.rotation);
        this._updateMVMatrix = true;
      }
    }
    /***
         This will set our plane transform origin
         (0, 0, 0) means plane's top left corner
         (1, 1, 0) means plane's bottom right corner
         (0.5, 0.5, -1) means behind plane's center
    
         params :
         @origin (Vec3 object): coordinate of transformation origin X, Y and Z axes
         ***/
    setTransformOrigin(origin) {
      if (!origin.type || origin.type !== "Vec3") {
        if (!this.renderer.production) {
          throwWarning(this.type + ": Cannot set transform origin because the parameter passed is not of Vec3 type:", origin);
        }
        return;
      }
      origin.sanitizeNaNValuesWith(this.transformOrigin);
      if (!origin.equals(this.transformOrigin)) {
        this.transformOrigin.copy(origin);
        this._updateMVMatrix = true;
      }
    }
    /***
     This will set our plane translation by adding plane computed bounding box values and computed relative position values
     ***/
    _setTranslation() {
      let worldPosition = new Vec3();
      if (!this.relativeTranslation.equals(worldPosition)) {
        worldPosition = this._documentToWorldSpace(this.relativeTranslation);
      }
      this._translation.set(
        this._boundingRect.world.left + worldPosition.x,
        this._boundingRect.world.top + worldPosition.y,
        this._translation.z
      );
      this._updateMVMatrix = true;
    }
    /***
         This function takes pixel values along X and Y axis and convert them to clip space coordinates, and then apply the corresponding translation
         TODO deprecated and will be removed soon
    
         params :
         @translation (Vec3): translation to apply on X, Y and Z axes
         ***/
    setRelativePosition(translation) {
      if (!this.renderer.production) {
        throwWarning(this.type + ": setRelativePosition() is deprecated, use setRelativeTranslation() instead");
      }
      this.setRelativeTranslation(translation);
    }
    /***
         This function takes pixel values along X and Y axis and convert them to clip space coordinates, and then apply the corresponding translation
    
         params :
         @translation (Vec3): translation to apply on X, Y and Z axes
         ***/
    setRelativeTranslation(translation) {
      if (!translation.type || translation.type !== "Vec3") {
        if (!this.renderer.production) {
          throwWarning(this.type + ": Cannot set translation because the parameter passed is not of Vec3 type:", translation);
        }
        return;
      }
      translation.sanitizeNaNValuesWith(this.relativeTranslation);
      if (!translation.equals(this.relativeTranslation)) {
        this.relativeTranslation.copy(translation);
        this._setTranslation();
      }
    }
    /***
         This function takes pixel values along X and Y axis and convert them to clip space coordinates
    
         params :
         @vector (Vec3): position to convert on X, Y and Z axes
    
         returns :
         @worldPosition: plane's position in WebGL space
         ***/
    _documentToWorldSpace(vector) {
      const worldPosition = new Vec3(
        vector.x / (this.renderer._boundingRect.width / this.renderer.pixelRatio) * (this.renderer._boundingRect.width / this.renderer._boundingRect.height),
        -vector.y / (this.renderer._boundingRect.height / this.renderer.pixelRatio),
        vector.z
      );
      return worldPosition;
    }
    /*** FRUSTUM CULLING (DRAW CHECK) ***/
    /***
         Find the intersection point by adding a vector starting from a corner till we reach the near plane
    
         params:
         @refPoint (Vec3 class object): corner of the plane from which we start to iterate from
         @secondPoint (Vec3 class object): second point near the refPoint to get a direction to use for iteration
    
         returns:
         @intersection (Vec3 class object): intersection between our plane and the camera near plane
         ***/
    _getIntersection(refPoint, secondPoint) {
      let direction = secondPoint.clone().sub(refPoint);
      let intersection = refPoint.clone();
      while (intersection.z > -1) {
        intersection.add(direction);
      }
      return intersection;
    }
    /***
         Get intersection points between a plane and the camera near plane
         When a plane gets clipped by the camera near plane, the clipped corner projected coords returned by _applyMat4() are erronate
         We need to find the intersection points using another approach
         Here I chose to use non clipped corners projected coords and a really small vector parallel to the plane's side
         We're adding that vector again and again to our corner projected coords until the Z coordinate matches the near plane: we got our intersection
    
         params:
         @corners (array): our original corners vertices coordinates
         @mvpCorners (array): the projected corners of our plane
         @clippedCorners (array): index of the corners that are clipped
    
         returns:
         @mvpCorners (array): the corrected projected corners of our plane
         ***/
    _getNearPlaneIntersections(corners, mvpCorners, clippedCorners) {
      if (clippedCorners.length === 1) {
        if (clippedCorners[0] === 0) {
          mvpCorners[0] = this._getIntersection(mvpCorners[1], new Vec3(0.95, 1, 0).applyMat4(this._matrices.mVPMatrix));
          mvpCorners.push(this._getIntersection(mvpCorners[3], new Vec3(-1, -0.95, 0).applyMat4(this._matrices.mVPMatrix)));
        } else if (clippedCorners[0] === 1) {
          mvpCorners[1] = this._getIntersection(mvpCorners[0], new Vec3(-0.95, 1, 0).applyMat4(this._matrices.mVPMatrix));
          mvpCorners.push(this._getIntersection(mvpCorners[2], new Vec3(1, -0.95, 0).applyMat4(this._matrices.mVPMatrix)));
        } else if (clippedCorners[0] === 2) {
          mvpCorners[2] = this._getIntersection(mvpCorners[3], new Vec3(-0.95, -1, 0).applyMat4(this._matrices.mVPMatrix));
          mvpCorners.push(this._getIntersection(mvpCorners[1], new Vec3(1, 0.95, 0).applyMat4(this._matrices.mVPMatrix)));
        } else if (clippedCorners[0] === 3) {
          mvpCorners[3] = this._getIntersection(mvpCorners[2], new Vec3(0.95, -1, 0).applyMat4(this._matrices.mVPMatrix));
          mvpCorners.push(this._getIntersection(mvpCorners[0], new Vec3(-1, 0.95, 0).applyMat4(this._matrices.mVPMatrix)));
        }
      } else if (clippedCorners.length === 2) {
        if (clippedCorners[0] === 0 && clippedCorners[1] === 1) {
          mvpCorners[0] = this._getIntersection(mvpCorners[3], new Vec3(-1, -0.95, 0).applyMat4(this._matrices.mVPMatrix));
          mvpCorners[1] = this._getIntersection(mvpCorners[2], new Vec3(1, -0.95, 0).applyMat4(this._matrices.mVPMatrix));
        } else if (clippedCorners[0] === 1 && clippedCorners[1] === 2) {
          mvpCorners[1] = this._getIntersection(mvpCorners[0], new Vec3(-0.95, 1, 0).applyMat4(this._matrices.mVPMatrix));
          mvpCorners[2] = this._getIntersection(mvpCorners[3], new Vec3(-0.95, -1, 0).applyMat4(this._matrices.mVPMatrix));
        } else if (clippedCorners[0] === 2 && clippedCorners[1] === 3) {
          mvpCorners[2] = this._getIntersection(mvpCorners[1], new Vec3(1, 0.95, 0).applyMat4(this._matrices.mVPMatrix));
          mvpCorners[3] = this._getIntersection(mvpCorners[0], new Vec3(-1, 0.95, 0).applyMat4(this._matrices.mVPMatrix));
        } else if (clippedCorners[0] === 0 && clippedCorners[1] === 3) {
          mvpCorners[0] = this._getIntersection(mvpCorners[1], new Vec3(0.95, 1, 0).applyMat4(this._matrices.mVPMatrix));
          mvpCorners[3] = this._getIntersection(mvpCorners[2], new Vec3(0.95, -1, 0).applyMat4(this._matrices.mVPMatrix));
        }
      } else if (clippedCorners.length === 3) {
        let nonClippedCorner = 0;
        for (let i = 0; i < corners.length; i++) {
          if (!clippedCorners.includes(i)) {
            nonClippedCorner = i;
          }
        }
        mvpCorners = [
          mvpCorners[nonClippedCorner]
        ];
        if (nonClippedCorner === 0) {
          mvpCorners.push(this._getIntersection(mvpCorners[0], new Vec3(-0.95, 1, 0).applyMat4(this._matrices.mVPMatrix)));
          mvpCorners.push(this._getIntersection(mvpCorners[0], new Vec3(-1, 0.95, 0).applyMat4(this._matrices.mVPMatrix)));
        } else if (nonClippedCorner === 1) {
          mvpCorners.push(this._getIntersection(mvpCorners[0], new Vec3(0.95, 1, 0).applyMat4(this._matrices.mVPMatrix)));
          mvpCorners.push(this._getIntersection(mvpCorners[0], new Vec3(1, 0.95, 0).applyMat4(this._matrices.mVPMatrix)));
        } else if (nonClippedCorner === 2) {
          mvpCorners.push(this._getIntersection(mvpCorners[0], new Vec3(0.95, -1, 0).applyMat4(this._matrices.mVPMatrix)));
          mvpCorners.push(this._getIntersection(mvpCorners[0], new Vec3(1, -0.95, 0).applyMat4(this._matrices.mVPMatrix)));
        } else if (nonClippedCorner === 3) {
          mvpCorners.push(this._getIntersection(mvpCorners[0], new Vec3(-0.95, -1, 0).applyMat4(this._matrices.mVPMatrix)));
          mvpCorners.push(this._getIntersection(mvpCorners[0], new Vec3(-1 - 0.95, 0).applyMat4(this._matrices.mVPMatrix)));
        }
      } else {
        for (let i = 0; i < corners.length; i++) {
          mvpCorners[i][0] = 1e4;
          mvpCorners[i][1] = 1e4;
        }
      }
      return mvpCorners;
    }
    /***
         Useful to get our WebGL plane bounding box in the world space
         Takes all transformations into account
         Used internally for frustum culling
    
         returns :
         @boundingRectangle (obj): an object containing our plane WebGL element 4 corners coordinates: top left corner is [-1, 1] and bottom right corner is [1, -1]
         ***/
    _getWorldCoords() {
      const corners = [
        new Vec3(-1, 1, 0),
        // plane's top left corner
        new Vec3(1, 1, 0),
        // plane's top right corner
        new Vec3(1, -1, 0),
        // plane's bottom right corner
        new Vec3(-1, -1, 0)
        // plane's bottom left corner
      ];
      let mvpCorners = [];
      let clippedCorners = [];
      for (let i = 0; i < corners.length; i++) {
        const mvpCorner = corners[i].applyMat4(this._matrices.mVPMatrix);
        mvpCorners.push(mvpCorner);
        if (Math.abs(mvpCorner.z) > 1) {
          clippedCorners.push(i);
        }
      }
      if (clippedCorners.length) {
        mvpCorners = this._getNearPlaneIntersections(corners, mvpCorners, clippedCorners);
      }
      let minX = Infinity;
      let maxX = -Infinity;
      let minY = Infinity;
      let maxY = -Infinity;
      for (let i = 0; i < mvpCorners.length; i++) {
        const corner = mvpCorners[i];
        if (corner.x < minX) {
          minX = corner.x;
        }
        if (corner.x > maxX) {
          maxX = corner.x;
        }
        if (corner.y < minY) {
          minY = corner.y;
        }
        if (corner.y > maxY) {
          maxY = corner.y;
        }
      }
      return {
        top: maxY,
        right: maxX,
        bottom: minY,
        left: minX
      };
    }
    /***
     Transpose our plane corners coordinates from world space to document space
     Sets an object with the accurate plane WebGL bounding rect relative to document
     ***/
    _computeWebGLBoundingRect() {
      const worldBBox = this._getWorldCoords();
      let screenBBox = {
        top: 1 - (worldBBox.top + 1) / 2,
        right: (worldBBox.right + 1) / 2,
        bottom: 1 - (worldBBox.bottom + 1) / 2,
        left: (worldBBox.left + 1) / 2
      };
      screenBBox.width = screenBBox.right - screenBBox.left;
      screenBBox.height = screenBBox.bottom - screenBBox.top;
      this._boundingRect.worldToDocument = {
        width: screenBBox.width * this.renderer._boundingRect.width,
        height: screenBBox.height * this.renderer._boundingRect.height,
        top: screenBBox.top * this.renderer._boundingRect.height + this.renderer._boundingRect.top,
        left: screenBBox.left * this.renderer._boundingRect.width + this.renderer._boundingRect.left,
        // add left and width to get right property
        right: screenBBox.left * this.renderer._boundingRect.width + this.renderer._boundingRect.left + screenBBox.width * this.renderer._boundingRect.width,
        // add top and height to get bottom property
        bottom: screenBBox.top * this.renderer._boundingRect.height + this.renderer._boundingRect.top + screenBBox.height * this.renderer._boundingRect.height
      };
    }
    /***
         Returns our plane WebGL bounding rect relative to document
    
         returns :
         @boundingRectangle (obj): an object containing our plane WebGL element bounding rectangle (width, height, top, bottom, right and left properties)
         ***/
    getWebGLBoundingRect() {
      if (!this._matrices.mVPMatrix) {
        return this._boundingRect.document;
      } else if (!this._boundingRect.worldToDocument || this.alwaysDraw) {
        this._computeWebGLBoundingRect();
      }
      return this._boundingRect.worldToDocument;
    }
    /***
         Returns our plane WebGL bounding rectangle in document coordinates including additional drawCheckMargins
    
         returns :
         @boundingRectangle (obj): an object containing our plane WebGL element bounding rectangle including the draw check margins (top, bottom, right and left properties)
         ***/
    _getWebGLDrawRect() {
      this._computeWebGLBoundingRect();
      return {
        top: this._boundingRect.worldToDocument.top - this.drawCheckMargins.top,
        right: this._boundingRect.worldToDocument.right + this.drawCheckMargins.right,
        bottom: this._boundingRect.worldToDocument.bottom + this.drawCheckMargins.bottom,
        left: this._boundingRect.worldToDocument.left - this.drawCheckMargins.left
      };
    }
    /***
     This function checks if the plane is currently visible in the canvas and sets _shouldDraw property according to this test
     This is our real frustum culling check
     ***/
    _shouldDrawCheck() {
      const actualPlaneBounds = this._getWebGLDrawRect();
      if (Math.round(actualPlaneBounds.right) <= this.renderer._boundingRect.left || Math.round(actualPlaneBounds.left) >= this.renderer._boundingRect.left + this.renderer._boundingRect.width || Math.round(actualPlaneBounds.bottom) <= this.renderer._boundingRect.top || Math.round(actualPlaneBounds.top) >= this.renderer._boundingRect.top + this.renderer._boundingRect.height) {
        if (this._shouldDraw) {
          this._shouldDraw = false;
          this.renderer.nextRender.add(() => this._onLeaveViewCallback && this._onLeaveViewCallback());
        }
      } else {
        if (!this._shouldDraw) {
          this.renderer.nextRender.add(() => this._onReEnterViewCallback && this._onReEnterViewCallback());
        }
        this._shouldDraw = true;
      }
    }
    /***
     This function returns if the plane is actually drawn (ie fully initiated, visible property set to true and not culled)
     ***/
    isDrawn() {
      return this._canDraw && this.visible && (this._shouldDraw || this.alwaysDraw);
    }
    /***
     This function uses our plane HTML Element bounding rectangle values and convert them to the world clip space coordinates, and then apply the corresponding translation
     ***/
    _applyWorldPositions() {
      this._setWorldSizes();
      this._setTranslation();
    }
    /***
     This function updates the plane position based on its CSS positions and transformations values.
     Useful if the HTML element has been moved while the container size has not changed.
     ***/
    updatePosition() {
      this._setDocumentSizes();
      this._applyWorldPositions();
    }
    /***
         This function updates the plane position based on the Curtains class scroll manager values
    
         params:
         @lastXDelta (float): last scroll value along X axis
         @lastYDelta (float): last scroll value along Y axis
         ***/
    updateScrollPosition(lastXDelta, lastYDelta) {
      if (lastXDelta || lastYDelta) {
        this._boundingRect.document.top += lastYDelta * this.renderer.pixelRatio;
        this._boundingRect.document.left += lastXDelta * this.renderer.pixelRatio;
        this._applyWorldPositions();
      }
    }
    /*** DEPTH AND RENDER ORDER ***/
    /***
         This function set/unset the depth test for that plane
    
         params :
         @shouldEnableDepthTest (bool): enable/disable depth test for that plane
         ***/
    enableDepthTest(shouldEnableDepthTest) {
      this._depthTest = shouldEnableDepthTest;
    }
    /***
     This function puts the plane at the end of the draw stack, allowing it to overlap any other plane
     TODO deprecated and should be removed!
     ***/
    moveToFront() {
      if (!this.renderer.production) {
        throwWarning(this.type + ": moveToFront() is deprecated, please use setRenderOrder() instead");
      }
      this.setRenderOrder();
    }
    /*** SOURCES ***/
    /***
     Load our initial sources if needed and calls onReady callback
     ***/
    _initSources() {
      let loaderSize = 0;
      if (this.autoloadSources) {
        const imagesArray = [];
        for (let i = 0; i < this.htmlElement.getElementsByTagName("img").length; i++) {
          imagesArray.push(this.htmlElement.getElementsByTagName("img")[i]);
        }
        if (imagesArray.length > 0) {
          this.loadImages(imagesArray);
        }
        const videosArray = [];
        for (let i = 0; i < this.htmlElement.getElementsByTagName("video").length; i++) {
          videosArray.push(this.htmlElement.getElementsByTagName("video")[i]);
        }
        if (videosArray.length > 0) {
          this.loadVideos(videosArray);
        }
        const canvasesArray = [];
        for (let i = 0; i < this.htmlElement.getElementsByTagName("canvas").length; i++) {
          canvasesArray.push(this.htmlElement.getElementsByTagName("canvas")[i]);
        }
        if (canvasesArray.length > 0) {
          this.loadCanvases(canvasesArray);
        }
        loaderSize = imagesArray.length + videosArray.length + canvasesArray.length;
      }
      this.loader._setLoaderSize(loaderSize);
      this._canDraw = true;
    }
    /*** DRAWING ***/
    /***
     Specific instructions for the Plane class to execute before drawing it
     ***/
    _startDrawing() {
      if (this._canDraw) {
        if (this._onRenderCallback) {
          this._onRenderCallback();
        }
        if (this.target) {
          this.renderer.bindFrameBuffer(this.target);
        } else if (this.renderer.state.scenePassIndex === null) {
          this.renderer.bindFrameBuffer(null);
        }
        this._setPerspectiveMatrix();
        this._setMVMatrix();
        if ((this.alwaysDraw || this._shouldDraw) && this.visible) {
          this._draw();
        }
      }
    }
    /*** EVENTS ***/
    /***
         This is called each time a plane is entering again the view bounding box
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our plane to handle chaining
         ***/
    onReEnterView(callback) {
      if (callback) {
        this._onReEnterViewCallback = callback;
      }
      return this;
    }
    /***
         This is called each time a plane is leaving the view bounding box
    
         params :
         @callback (function) : a function to execute
    
         returns :
         @this: our plane to handle chaining
         ***/
    onLeaveView(callback) {
      if (callback) {
        this._onLeaveViewCallback = callback;
      }
      return this;
    }
  };

  // node_modules/.pnpm/gsap@3.15.1/node_modules/gsap/gsap-core.js
  function _assertThisInitialized(self) {
    if (self === void 0) {
      throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    }
    return self;
  }
  function _inheritsLoose(subClass, superClass) {
    subClass.prototype = Object.create(superClass.prototype);
    subClass.prototype.constructor = subClass;
    subClass.__proto__ = superClass;
  }
  var _config = {
    autoSleep: 120,
    force3D: "auto",
    nullTargetWarn: 1,
    units: {
      lineHeight: ""
    }
  };
  var _defaults = {
    duration: 0.5,
    overwrite: false,
    delay: 0
  };
  var _suppressOverwrites;
  var _reverting;
  var _context;
  var _bigNum = 1e8;
  var _tinyNum = 1 / _bigNum;
  var _2PI = Math.PI * 2;
  var _HALF_PI = _2PI / 4;
  var _gsID = 0;
  var _sqrt = Math.sqrt;
  var _cos = Math.cos;
  var _sin = Math.sin;
  var _isString = function _isString2(value) {
    return typeof value === "string";
  };
  var _isFunction = function _isFunction2(value) {
    return typeof value === "function";
  };
  var _isNumber = function _isNumber2(value) {
    return typeof value === "number";
  };
  var _isUndefined = function _isUndefined2(value) {
    return typeof value === "undefined";
  };
  var _isObject = function _isObject2(value) {
    return typeof value === "object";
  };
  var _isNotFalse = function _isNotFalse2(value) {
    return value !== false;
  };
  var _windowExists = function _windowExists2() {
    return typeof window !== "undefined";
  };
  var _isFuncOrString = function _isFuncOrString2(value) {
    return _isFunction(value) || _isString(value);
  };
  var _isTypedArray = typeof ArrayBuffer === "function" && ArrayBuffer.isView || function() {
  };
  var _isArray = Array.isArray;
  var _randomExp = /random\([^)]+\)/g;
  var _commaDelimExp = /,\s*/g;
  var _strictNumExp = /(?:-?\.?\d|\.)+/gi;
  var _numExp = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g;
  var _numWithUnitExp = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g;
  var _complexStringNumExp = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi;
  var _relExp = /[+-]=-?[.\d]+/;
  var _delimitedValueExp = /[^,'"\[\]\s]+/gi;
  var _unitExp = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i;
  var _globalTimeline;
  var _win;
  var _coreInitted;
  var _doc;
  var _globals = {};
  var _installScope = {};
  var _coreReady;
  var _install = function _install2(scope) {
    return (_installScope = _merge(scope, _globals)) && gsap;
  };
  var _missingPlugin = function _missingPlugin2(property, value) {
    return console.warn("Invalid property", property, "set to", value, "Missing plugin? gsap.registerPlugin()");
  };
  var _warn = function _warn2(message, suppress) {
    return !suppress && console.warn(message);
  };
  var _addGlobal = function _addGlobal2(name, obj) {
    return name && (_globals[name] = obj) && _installScope && (_installScope[name] = obj) || _globals;
  };
  var _emptyFunc = function _emptyFunc2() {
    return 0;
  };
  var _startAtRevertConfig = {
    suppressEvents: true,
    isStart: true,
    kill: false
  };
  var _revertConfigNoKill = {
    suppressEvents: true,
    kill: false
  };
  var _revertConfig = {
    suppressEvents: true
  };
  var _reservedProps = {};
  var _lazyTweens = [];
  var _lazyLookup = {};
  var _lastRenderedFrame;
  var _plugins = {};
  var _effects = {};
  var _nextGCFrame = 30;
  var _harnessPlugins = [];
  var _callbackNames = "";
  var _harness = function _harness2(targets) {
    var target = targets[0], harnessPlugin, i;
    _isObject(target) || _isFunction(target) || (targets = [targets]);
    if (!(harnessPlugin = (target._gsap || {}).harness)) {
      i = _harnessPlugins.length;
      while (i-- && !_harnessPlugins[i].targetTest(target)) {
      }
      harnessPlugin = _harnessPlugins[i];
    }
    i = targets.length;
    while (i--) {
      targets[i] && (targets[i]._gsap || (targets[i]._gsap = new GSCache(targets[i], harnessPlugin))) || targets.splice(i, 1);
    }
    return targets;
  };
  var _getCache = function _getCache2(target) {
    return target._gsap || _harness(toArray(target))[0]._gsap;
  };
  var _getProperty = function _getProperty2(target, property, v) {
    return (v = target[property]) && _isFunction(v) ? target[property]() : _isUndefined(v) && target.getAttribute && target.getAttribute(property) || v;
  };
  var _forEachName = function _forEachName2(names, func) {
    return (names = names.split(",")).forEach(func) || names;
  };
  var _round = function _round2(value) {
    return Math.round(value * 1e5) / 1e5 || 0;
  };
  var _roundPrecise = function _roundPrecise2(value) {
    return Math.round(value * 1e7) / 1e7 || 0;
  };
  var _parseRelative = function _parseRelative2(start, value) {
    var operator = value.charAt(0), end = parseFloat(value.substr(2));
    start = parseFloat(start);
    return operator === "+" ? start + end : operator === "-" ? start - end : operator === "*" ? start * end : start / end;
  };
  var _arrayContainsAny = function _arrayContainsAny2(toSearch, toFind) {
    var l = toFind.length, i = 0;
    for (; toSearch.indexOf(toFind[i]) < 0 && ++i < l; ) {
    }
    return i < l;
  };
  var _lazyRender = function _lazyRender2() {
    var l = _lazyTweens.length, a = _lazyTweens.slice(0), i, tween;
    _lazyLookup = {};
    _lazyTweens.length = 0;
    for (i = 0; i < l; i++) {
      tween = a[i];
      tween && tween._lazy && (tween.render(tween._lazy[0], tween._lazy[1], true)._lazy = 0);
    }
  };
  var _isRevertWorthy = function _isRevertWorthy2(animation) {
    return !!(animation._initted || animation._startAt || animation.add);
  };
  var _lazySafeRender = function _lazySafeRender2(animation, time, suppressEvents, force) {
    _lazyTweens.length && !_reverting && _lazyRender();
    animation.render(time, suppressEvents, force || !!(_reverting && time < 0 && _isRevertWorthy(animation)));
    _lazyTweens.length && !_reverting && _lazyRender();
  };
  var _numericIfPossible = function _numericIfPossible2(value) {
    var n = parseFloat(value);
    return (n || n === 0) && (value + "").match(_delimitedValueExp).length < 2 ? n : _isString(value) ? value.trim() : value;
  };
  var _passThrough = function _passThrough2(p) {
    return p;
  };
  var _setDefaults = function _setDefaults2(obj, defaults2) {
    for (var p in defaults2) {
      p in obj || (obj[p] = defaults2[p]);
    }
    return obj;
  };
  var _setKeyframeDefaults = function _setKeyframeDefaults2(excludeDuration) {
    return function(obj, defaults2) {
      for (var p in defaults2) {
        p in obj || p === "duration" && excludeDuration || p === "ease" || (obj[p] = defaults2[p]);
      }
    };
  };
  var _merge = function _merge2(base, toMerge) {
    for (var p in toMerge) {
      base[p] = toMerge[p];
    }
    return base;
  };
  var _mergeDeep = function _mergeDeep2(base, toMerge) {
    for (var p in toMerge) {
      p !== "__proto__" && p !== "constructor" && p !== "prototype" && (base[p] = _isObject(toMerge[p]) ? _mergeDeep2(base[p] || (base[p] = {}), toMerge[p]) : toMerge[p]);
    }
    return base;
  };
  var _copyExcluding = function _copyExcluding2(obj, excluding) {
    var copy = {}, p;
    for (p in obj) {
      p in excluding || (copy[p] = obj[p]);
    }
    return copy;
  };
  var _inheritDefaults = function _inheritDefaults2(vars) {
    var parent = vars.parent || _globalTimeline, func = vars.keyframes ? _setKeyframeDefaults(_isArray(vars.keyframes)) : _setDefaults;
    if (_isNotFalse(vars.inherit)) {
      while (parent) {
        func(vars, parent.vars.defaults);
        parent = parent.parent || parent._dp;
      }
    }
    return vars;
  };
  var _arraysMatch = function _arraysMatch2(a1, a2) {
    var i = a1.length, match = i === a2.length;
    while (match && i-- && a1[i] === a2[i]) {
    }
    return i < 0;
  };
  var _addLinkedListItem = function _addLinkedListItem2(parent, child, firstProp, lastProp, sortBy) {
    if (firstProp === void 0) {
      firstProp = "_first";
    }
    if (lastProp === void 0) {
      lastProp = "_last";
    }
    var prev = parent[lastProp], t;
    if (sortBy) {
      t = child[sortBy];
      while (prev && prev[sortBy] > t) {
        prev = prev._prev;
      }
    }
    if (prev) {
      child._next = prev._next;
      prev._next = child;
    } else {
      child._next = parent[firstProp];
      parent[firstProp] = child;
    }
    if (child._next) {
      child._next._prev = child;
    } else {
      parent[lastProp] = child;
    }
    child._prev = prev;
    child.parent = child._dp = parent;
    return child;
  };
  var _removeLinkedListItem = function _removeLinkedListItem2(parent, child, firstProp, lastProp) {
    if (firstProp === void 0) {
      firstProp = "_first";
    }
    if (lastProp === void 0) {
      lastProp = "_last";
    }
    var prev = child._prev, next = child._next;
    if (prev) {
      prev._next = next;
    } else if (parent[firstProp] === child) {
      parent[firstProp] = next;
    }
    if (next) {
      next._prev = prev;
    } else if (parent[lastProp] === child) {
      parent[lastProp] = prev;
    }
    child._next = child._prev = child.parent = null;
  };
  var _removeFromParent = function _removeFromParent2(child, onlyIfParentHasAutoRemove) {
    child.parent && (!onlyIfParentHasAutoRemove || child.parent.autoRemoveChildren) && child.parent.remove && child.parent.remove(child);
    child._act = 0;
  };
  var _uncache = function _uncache2(animation, child) {
    if (animation && (!child || child._end > animation._dur || child._start < 0)) {
      var a = animation;
      while (a) {
        a._dirty = 1;
        a = a.parent;
      }
    }
    return animation;
  };
  var _recacheAncestors = function _recacheAncestors2(animation) {
    var parent = animation.parent;
    while (parent && parent.parent) {
      parent._dirty = 1;
      parent.totalDuration();
      parent = parent.parent;
    }
    return animation;
  };
  var _rewindStartAt = function _rewindStartAt2(tween, totalTime, suppressEvents, force) {
    return tween._startAt && (_reverting ? tween._startAt.revert(_revertConfigNoKill) : tween.vars.immediateRender && !tween.vars.autoRevert || tween._startAt.render(totalTime, true, force));
  };
  var _hasNoPausedAncestors = function _hasNoPausedAncestors2(animation) {
    return !animation || animation._ts && _hasNoPausedAncestors2(animation.parent);
  };
  var _elapsedCycleDuration = function _elapsedCycleDuration2(animation) {
    return animation._repeat ? _animationCycle(animation._tTime, animation = animation.duration() + animation._rDelay) * animation : 0;
  };
  var _animationCycle = function _animationCycle2(tTime, cycleDuration) {
    var whole = Math.floor(tTime = _roundPrecise(tTime / cycleDuration));
    return tTime && whole === tTime ? whole - 1 : whole;
  };
  var _parentToChildTotalTime = function _parentToChildTotalTime2(parentTime, child) {
    return (parentTime - child._start) * child._ts + (child._ts >= 0 ? 0 : child._dirty ? child.totalDuration() : child._tDur);
  };
  var _setEnd = function _setEnd2(animation) {
    return animation._end = _roundPrecise(animation._start + (animation._tDur / Math.abs(animation._ts || animation._rts || _tinyNum) || 0));
  };
  var _alignPlayhead = function _alignPlayhead2(animation, totalTime) {
    var parent = animation._dp;
    if (parent && parent.smoothChildTiming && animation._ts) {
      animation._start = _roundPrecise(parent._time - (animation._ts > 0 ? totalTime / animation._ts : ((animation._dirty ? animation.totalDuration() : animation._tDur) - totalTime) / -animation._ts));
      _setEnd(animation);
      parent._dirty || _uncache(parent, animation);
    }
    return animation;
  };
  var _postAddChecks = function _postAddChecks2(timeline2, child) {
    var t;
    if (child._time || !child._dur && child._initted || child._start < timeline2._time && (child._dur || !child.add)) {
      t = _parentToChildTotalTime(timeline2.rawTime(), child);
      if (!child._dur || _clamp(0, child.totalDuration(), t) - child._tTime > _tinyNum) {
        child.render(t, true);
      }
    }
    if (_uncache(timeline2, child)._dp && timeline2._initted && timeline2._time >= timeline2._dur && timeline2._ts) {
      if (timeline2._dur < timeline2.duration()) {
        t = timeline2;
        while (t._dp) {
          t.rawTime() >= 0 && t.totalTime(t._tTime);
          t = t._dp;
        }
      }
      timeline2._zTime = -_tinyNum;
    }
  };
  var _addToTimeline = function _addToTimeline2(timeline2, child, position, skipChecks) {
    child.parent && _removeFromParent(child);
    child._start = _roundPrecise((_isNumber(position) ? position : !position && _isFromOrFromStart(child) && (!timeline2._last || timeline2._last._start >= timeline2._time) ? timeline2._last ? timeline2._last._start : timeline2._time : position || timeline2 !== _globalTimeline ? _parsePosition(timeline2, position, child) : timeline2._time) + child._delay);
    child._end = _roundPrecise(child._start + (child.totalDuration() / Math.abs(child.timeScale()) || 0));
    _addLinkedListItem(timeline2, child, "_first", "_last", timeline2._sort ? "_start" : 0);
    _isFromOrFromStart(child) || (timeline2._recent = child);
    skipChecks || _postAddChecks(timeline2, child);
    timeline2._ts < 0 && _alignPlayhead(timeline2, timeline2._tTime);
    return timeline2;
  };
  var _scrollTrigger = function _scrollTrigger2(animation, trigger) {
    return (_globals.ScrollTrigger || _missingPlugin("scrollTrigger", trigger)) && _globals.ScrollTrigger.create(trigger, animation);
  };
  var _attemptInitTween = function _attemptInitTween2(tween, time, force, suppressEvents, tTime) {
    _initTween(tween, time, tTime);
    if (!tween._initted) {
      return 1;
    }
    if (!force && tween._pt && !_reverting && (tween._dur && tween.vars.lazy !== false || !tween._dur && tween.vars.lazy) && _lastRenderedFrame !== _ticker.frame) {
      _lazyTweens.push(tween);
      tween._lazy = [tTime, suppressEvents];
      return 1;
    }
  };
  var _parentPlayheadIsBeforeStart = function _parentPlayheadIsBeforeStart2(_ref) {
    var parent = _ref.parent;
    return parent && parent._ts && parent._initted && !parent._lock && (parent.rawTime() < 0 || _parentPlayheadIsBeforeStart2(parent));
  };
  var _isFromOrFromStart = function _isFromOrFromStart2(_ref2) {
    var data = _ref2.data;
    return data === "isFromStart" || data === "isStart";
  };
  var _renderZeroDurationTween = function _renderZeroDurationTween2(tween, totalTime, suppressEvents, force) {
    var prevRatio = tween.ratio, ratio = totalTime < 0 || !totalTime && (!tween._start && _parentPlayheadIsBeforeStart(tween) && !(!tween._initted && _isFromOrFromStart(tween)) || (tween._ts < 0 || tween._dp._ts < 0) && !_isFromOrFromStart(tween)) ? 0 : 1, repeatDelay = tween._rDelay, tTime = 0, pt, iteration, prevIteration;
    if (repeatDelay && tween._repeat) {
      tTime = _clamp(0, tween._tDur, totalTime);
      iteration = _animationCycle(tTime, repeatDelay);
      tween._yoyo && iteration & 1 && (ratio = 1 - ratio);
      if (iteration !== _animationCycle(tween._tTime, repeatDelay)) {
        prevRatio = 1 - ratio;
        tween.vars.repeatRefresh && tween._initted && tween.invalidate();
      }
    }
    if (ratio !== prevRatio || _reverting || force || tween._zTime === _tinyNum || !totalTime && tween._zTime) {
      if (!tween._initted && _attemptInitTween(tween, totalTime, force, suppressEvents, tTime)) {
        return;
      }
      prevIteration = tween._zTime;
      tween._zTime = totalTime || (suppressEvents ? _tinyNum : 0);
      suppressEvents || (suppressEvents = totalTime && !prevIteration);
      tween.ratio = ratio;
      tween._from && (ratio = 1 - ratio);
      tween._time = 0;
      tween._tTime = tTime;
      pt = tween._pt;
      while (pt) {
        pt.r(ratio, pt.d);
        pt = pt._next;
      }
      totalTime < 0 && _rewindStartAt(tween, totalTime, suppressEvents, true);
      tween._onUpdate && !suppressEvents && _callback(tween, "onUpdate");
      tTime && tween._repeat && !suppressEvents && tween.parent && _callback(tween, "onRepeat");
      if ((totalTime >= tween._tDur || totalTime < 0) && tween.ratio === ratio) {
        ratio && _removeFromParent(tween, 1);
        if (!suppressEvents && !_reverting) {
          _callback(tween, ratio ? "onComplete" : "onReverseComplete", true);
          tween._prom && tween._prom();
        }
      }
    } else if (!tween._zTime) {
      tween._zTime = totalTime;
    }
  };
  var _findNextPauseTween = function _findNextPauseTween2(animation, prevTime, time) {
    var child;
    if (time > prevTime) {
      child = animation._first;
      while (child && child._start <= time) {
        if (child.data === "isPause" && child._start > prevTime) {
          return child;
        }
        child = child._next;
      }
    } else {
      child = animation._last;
      while (child && child._start >= time) {
        if (child.data === "isPause" && child._start < prevTime) {
          return child;
        }
        child = child._prev;
      }
    }
  };
  var _setDuration = function _setDuration2(animation, duration, skipUncache, leavePlayhead) {
    var repeat = animation._repeat, dur = _roundPrecise(duration) || 0, totalProgress = animation._tTime / animation._tDur;
    totalProgress && !leavePlayhead && (animation._time *= dur / animation._dur);
    animation._dur = dur;
    animation._tDur = !repeat ? dur : repeat < 0 ? 1e10 : _roundPrecise(dur * (repeat + 1) + animation._rDelay * repeat);
    totalProgress > 0 && !leavePlayhead && _alignPlayhead(animation, animation._tTime = animation._tDur * totalProgress);
    animation.parent && _setEnd(animation);
    skipUncache || _uncache(animation.parent, animation);
    return animation;
  };
  var _onUpdateTotalDuration = function _onUpdateTotalDuration2(animation) {
    return animation instanceof Timeline ? _uncache(animation) : _setDuration(animation, animation._dur);
  };
  var _zeroPosition = {
    _start: 0,
    endTime: _emptyFunc,
    totalDuration: _emptyFunc
  };
  var _parsePosition = function _parsePosition2(animation, position, percentAnimation) {
    var labels = animation.labels, recent = animation._recent || _zeroPosition, clippedDuration = animation.duration() >= _bigNum ? recent.endTime(false) : animation._dur, i, offset, isPercent;
    if (_isString(position) && (isNaN(position) || position in labels)) {
      offset = position.charAt(0);
      isPercent = position.substr(-1) === "%";
      i = position.indexOf("=");
      if (offset === "<" || offset === ">") {
        i >= 0 && (position = position.replace(/=/, ""));
        return (offset === "<" ? recent._start : recent.endTime(recent._repeat >= 0)) + (parseFloat(position.substr(1)) || 0) * (isPercent ? (i < 0 ? recent : percentAnimation).totalDuration() / 100 : 1);
      }
      if (i < 0) {
        position in labels || (labels[position] = clippedDuration);
        return labels[position];
      }
      offset = parseFloat(position.charAt(i - 1) + position.substr(i + 1));
      if (isPercent && percentAnimation) {
        offset = offset / 100 * (_isArray(percentAnimation) ? percentAnimation[0] : percentAnimation).totalDuration();
      }
      return i > 1 ? _parsePosition2(animation, position.substr(0, i - 1), percentAnimation) + offset : clippedDuration + offset;
    }
    return position == null ? clippedDuration : +position;
  };
  var _createTweenType = function _createTweenType2(type, params, timeline2) {
    var isLegacy = _isNumber(params[1]), varsIndex = (isLegacy ? 2 : 1) + (type < 2 ? 0 : 1), vars = params[varsIndex], irVars, parent;
    isLegacy && (vars.duration = params[1]);
    vars.parent = timeline2;
    if (type) {
      irVars = vars;
      parent = timeline2;
      while (parent && !("immediateRender" in irVars)) {
        irVars = parent.vars.defaults || {};
        parent = _isNotFalse(parent.vars.inherit) && parent.parent;
      }
      vars.immediateRender = _isNotFalse(irVars.immediateRender);
      type < 2 ? vars.runBackwards = 1 : vars.startAt = params[varsIndex - 1];
    }
    return new Tween(params[0], vars, params[varsIndex + 1]);
  };
  var _conditionalReturn = function _conditionalReturn2(value, func) {
    return value || value === 0 ? func(value) : func;
  };
  var _clamp = function _clamp2(min, max, value) {
    return value < min ? min : value > max ? max : value;
  };
  var getUnit = function getUnit2(value, v) {
    return !_isString(value) || !(v = _unitExp.exec(value)) ? "" : v[1];
  };
  var clamp = function clamp2(min, max, value) {
    return _conditionalReturn(value, function(v) {
      return _clamp(min, max, v);
    });
  };
  var _slice = [].slice;
  var _isArrayLike = function _isArrayLike2(value, nonEmpty) {
    return value && _isObject(value) && "length" in value && (!nonEmpty && !value.length || value.length - 1 in value && _isObject(value[0])) && !value.nodeType && value !== _win;
  };
  var _flatten = function _flatten2(ar, leaveStrings, accumulator) {
    if (accumulator === void 0) {
      accumulator = [];
    }
    return ar.forEach(function(value) {
      var _accumulator;
      return _isString(value) && !leaveStrings || _isArrayLike(value, 1) ? (_accumulator = accumulator).push.apply(_accumulator, toArray(value)) : accumulator.push(value);
    }) || accumulator;
  };
  var toArray = function toArray2(value, scope, leaveStrings) {
    return _context && !scope && _context.selector ? _context.selector(value) : _isString(value) && !leaveStrings && (_coreInitted || !_wake()) ? _slice.call((scope || _doc).querySelectorAll(value), 0) : _isArray(value) ? _flatten(value, leaveStrings) : _isArrayLike(value) ? _slice.call(value, 0) : value ? [value] : [];
  };
  var selector = function selector2(value) {
    value = toArray(value)[0] || _warn("Invalid scope") || {};
    return function(v) {
      var el = value.current || value.nativeElement || value;
      return toArray(v, el.querySelectorAll ? el : el === value ? _warn("Invalid scope") || _doc.createElement("div") : value);
    };
  };
  var shuffle = function shuffle2(a) {
    return a.sort(function() {
      return 0.5 - Math.random();
    });
  };
  var distribute = function distribute2(v) {
    if (_isFunction(v)) {
      return v;
    }
    var vars = _isObject(v) ? v : {
      each: v
    }, ease = _parseEase(vars.ease), from = vars.from || 0, base = parseFloat(vars.base) || 0, cache = {}, isDecimal = from > 0 && from < 1, ratios = isNaN(from) || isDecimal, axis = vars.axis, ratioX = from, ratioY = from;
    if (_isString(from)) {
      ratioX = ratioY = {
        center: 0.5,
        edges: 0.5,
        end: 1
      }[from] || 0;
    } else if (!isDecimal && ratios) {
      ratioX = from[0];
      ratioY = from[1];
    }
    return function(i, target, a) {
      var l = (a || vars).length, distances = cache[l], originX, originY, x, y, d, j, max, min, wrapAt;
      if (!distances) {
        wrapAt = vars.grid === "auto" ? 0 : (vars.grid || [1, _bigNum])[1];
        if (!wrapAt) {
          max = -_bigNum;
          while (max < (max = a[wrapAt++].getBoundingClientRect().left) && wrapAt < l) {
          }
          wrapAt < l && wrapAt--;
        }
        distances = cache[l] = [];
        originX = ratios ? Math.min(wrapAt, l) * ratioX - 0.5 : from % wrapAt;
        originY = wrapAt === _bigNum ? 0 : ratios ? l * ratioY / wrapAt - 0.5 : from / wrapAt | 0;
        max = 0;
        min = _bigNum;
        for (j = 0; j < l; j++) {
          x = j % wrapAt - originX;
          y = originY - (j / wrapAt | 0);
          distances[j] = d = !axis ? _sqrt(x * x + y * y) : Math.abs(axis === "y" ? y : x);
          d > max && (max = d);
          d < min && (min = d);
        }
        from === "random" && shuffle(distances);
        distances.max = max - min;
        distances.min = min;
        distances.v = l = (parseFloat(vars.amount) || parseFloat(vars.each) * (wrapAt > l ? l - 1 : !axis ? Math.max(wrapAt, l / wrapAt) : axis === "y" ? l / wrapAt : wrapAt) || 0) * (from === "edges" ? -1 : 1);
        distances.b = l < 0 ? base - l : base;
        distances.u = getUnit(vars.amount || vars.each) || 0;
        ease = ease && l < 0 ? _invertEase(ease) : ease;
      }
      l = (distances[i] - distances.min) / distances.max || 0;
      return _roundPrecise(distances.b + (ease ? ease(l) : l) * distances.v) + distances.u;
    };
  };
  var _roundModifier = function _roundModifier2(v) {
    var p = Math.pow(10, ((v + "").split(".")[1] || "").length);
    return function(raw) {
      var n = _roundPrecise(Math.round(parseFloat(raw) / v) * v * p);
      return (n - n % 1) / p + (_isNumber(raw) ? 0 : getUnit(raw));
    };
  };
  var snap = function snap2(snapTo, value) {
    var isArray = _isArray(snapTo), radius, is2D;
    if (!isArray && _isObject(snapTo)) {
      radius = isArray = snapTo.radius || _bigNum;
      if (snapTo.values) {
        snapTo = toArray(snapTo.values);
        if (is2D = !_isNumber(snapTo[0])) {
          radius *= radius;
        }
      } else {
        snapTo = _roundModifier(snapTo.increment);
      }
    }
    return _conditionalReturn(value, !isArray ? _roundModifier(snapTo) : _isFunction(snapTo) ? function(raw) {
      is2D = snapTo(raw);
      return Math.abs(is2D - raw) <= radius ? is2D : raw;
    } : function(raw) {
      var x = parseFloat(is2D ? raw.x : raw), y = parseFloat(is2D ? raw.y : 0), min = _bigNum, closest = 0, i = snapTo.length, dx, dy;
      while (i--) {
        if (is2D) {
          dx = snapTo[i].x - x;
          dy = snapTo[i].y - y;
          dx = dx * dx + dy * dy;
        } else {
          dx = Math.abs(snapTo[i] - x);
        }
        if (dx < min) {
          min = dx;
          closest = i;
        }
      }
      closest = !radius || min <= radius ? snapTo[closest] : raw;
      return is2D || closest === raw || _isNumber(raw) ? closest : closest + getUnit(raw);
    });
  };
  var random = function random2(min, max, roundingIncrement, returnFunction) {
    return _conditionalReturn(_isArray(min) ? !max : roundingIncrement === true ? !!(roundingIncrement = 0) : !returnFunction, function() {
      return _isArray(min) ? min[~~(Math.random() * min.length)] : (roundingIncrement = roundingIncrement || 1e-5) && (returnFunction = roundingIncrement < 1 ? Math.pow(10, (roundingIncrement + "").length - 2) : 1) && Math.floor(Math.round((min - roundingIncrement / 2 + Math.random() * (max - min + roundingIncrement * 0.99)) / roundingIncrement) * roundingIncrement * returnFunction) / returnFunction;
    });
  };
  var pipe = function pipe2() {
    for (var _len = arguments.length, functions = new Array(_len), _key = 0; _key < _len; _key++) {
      functions[_key] = arguments[_key];
    }
    return function(value) {
      return functions.reduce(function(v, f) {
        return f(v);
      }, value);
    };
  };
  var unitize = function unitize2(func, unit) {
    return function(value) {
      return func(parseFloat(value)) + (unit || getUnit(value));
    };
  };
  var normalize = function normalize2(min, max, value) {
    return mapRange(min, max, 0, 1, value);
  };
  var _wrapArray = function _wrapArray2(a, wrapper, value) {
    return _conditionalReturn(value, function(index) {
      return a[~~wrapper(index)];
    });
  };
  var wrap = function wrap2(min, max, value) {
    var range = max - min;
    return _isArray(min) ? _wrapArray(min, wrap2(0, min.length), max) : _conditionalReturn(value, function(value2) {
      return (range + (value2 - min) % range) % range + min;
    });
  };
  var wrapYoyo = function wrapYoyo2(min, max, value) {
    var range = max - min, total = range * 2;
    return _isArray(min) ? _wrapArray(min, wrapYoyo2(0, min.length - 1), max) : _conditionalReturn(value, function(value2) {
      value2 = (total + (value2 - min) % total) % total || 0;
      return min + (value2 > range ? total - value2 : value2);
    });
  };
  var _replaceRandom = function _replaceRandom2(s) {
    return s.replace(_randomExp, function(match) {
      var arIndex = match.indexOf("[") + 1, values = match.substring(arIndex || 7, arIndex ? match.indexOf("]") : match.length - 1).split(_commaDelimExp);
      return random(arIndex ? values : +values[0], arIndex ? 0 : +values[1], +values[2] || 1e-5);
    });
  };
  var mapRange = function mapRange2(inMin, inMax, outMin, outMax, value) {
    var inRange = inMax - inMin, outRange = outMax - outMin;
    return _conditionalReturn(value, function(value2) {
      return outMin + ((value2 - inMin) / inRange * outRange || 0);
    });
  };
  var interpolate = function interpolate2(start, end, progress, mutate) {
    var func = isNaN(start + end) ? 0 : function(p2) {
      return (1 - p2) * start + p2 * end;
    };
    if (!func) {
      var isString = _isString(start), master = {}, p, i, interpolators, l, il;
      progress === true && (mutate = 1) && (progress = null);
      if (isString) {
        start = {
          p: start
        };
        end = {
          p: end
        };
      } else if (_isArray(start) && !_isArray(end)) {
        interpolators = [];
        l = start.length;
        il = l - 2;
        for (i = 1; i < l; i++) {
          interpolators.push(interpolate2(start[i - 1], start[i]));
        }
        l--;
        func = function func2(p2) {
          p2 *= l;
          var i2 = Math.min(il, ~~p2);
          return interpolators[i2](p2 - i2);
        };
        progress = end;
      } else if (!mutate) {
        start = _merge(_isArray(start) ? [] : {}, start);
      }
      if (!interpolators) {
        for (p in end) {
          _addPropTween.call(master, start, p, "get", end[p]);
        }
        func = function func2(p2) {
          return _renderPropTweens(p2, master) || (isString ? start.p : start);
        };
      }
    }
    return _conditionalReturn(progress, func);
  };
  var _getLabelInDirection = function _getLabelInDirection2(timeline2, fromTime, backward) {
    var labels = timeline2.labels, min = _bigNum, p, distance, label;
    for (p in labels) {
      distance = labels[p] - fromTime;
      if (distance < 0 === !!backward && distance && min > (distance = Math.abs(distance))) {
        label = p;
        min = distance;
      }
    }
    return label;
  };
  var _callback = function _callback2(animation, type, executeLazyFirst) {
    var v = animation.vars, callback = v[type], prevContext = _context, context3 = animation._ctx, params, scope, result;
    if (!callback) {
      return;
    }
    params = v[type + "Params"];
    scope = v.callbackScope || animation;
    executeLazyFirst && _lazyTweens.length && _lazyRender();
    context3 && (_context = context3);
    result = params ? callback.apply(scope, params) : callback.call(scope);
    _context = prevContext;
    return result;
  };
  var _interrupt = function _interrupt2(animation) {
    _removeFromParent(animation);
    animation.scrollTrigger && animation.scrollTrigger.kill(!!_reverting);
    animation.progress() < 1 && _callback(animation, "onInterrupt");
    return animation;
  };
  var _quickTween;
  var _registerPluginQueue = [];
  var _createPlugin = function _createPlugin2(config3) {
    if (!config3) return;
    config3 = !config3.name && config3["default"] || config3;
    if (_windowExists() || config3.headless) {
      var name = config3.name, isFunc = _isFunction(config3), Plugin = name && !isFunc && config3.init ? function() {
        this._props = [];
      } : config3, instanceDefaults = {
        init: _emptyFunc,
        render: _renderPropTweens,
        add: _addPropTween,
        kill: _killPropTweensOf,
        modifier: _addPluginModifier,
        rawVars: 0
      }, statics = {
        targetTest: 0,
        get: 0,
        getSetter: _getSetter,
        aliases: {},
        register: 0
      };
      _wake();
      if (config3 !== Plugin) {
        if (_plugins[name]) {
          return;
        }
        _setDefaults(Plugin, _setDefaults(_copyExcluding(config3, instanceDefaults), statics));
        _merge(Plugin.prototype, _merge(instanceDefaults, _copyExcluding(config3, statics)));
        _plugins[Plugin.prop = name] = Plugin;
        if (config3.targetTest) {
          _harnessPlugins.push(Plugin);
          _reservedProps[name] = 1;
        }
        name = (name === "css" ? "CSS" : name.charAt(0).toUpperCase() + name.substr(1)) + "Plugin";
      }
      _addGlobal(name, Plugin);
      config3.register && config3.register(gsap, Plugin, PropTween);
    } else {
      _registerPluginQueue.push(config3);
    }
  };
  var _255 = 255;
  var _colorLookup = {
    aqua: [0, _255, _255],
    lime: [0, _255, 0],
    silver: [192, 192, 192],
    black: [0, 0, 0],
    maroon: [128, 0, 0],
    teal: [0, 128, 128],
    blue: [0, 0, _255],
    navy: [0, 0, 128],
    white: [_255, _255, _255],
    olive: [128, 128, 0],
    yellow: [_255, _255, 0],
    orange: [_255, 165, 0],
    gray: [128, 128, 128],
    purple: [128, 0, 128],
    green: [0, 128, 0],
    red: [_255, 0, 0],
    pink: [_255, 192, 203],
    cyan: [0, _255, _255],
    transparent: [_255, _255, _255, 0]
  };
  var _hue = function _hue2(h, m1, m2) {
    h += h < 0 ? 1 : h > 1 ? -1 : 0;
    return (h * 6 < 1 ? m1 + (m2 - m1) * h * 6 : h < 0.5 ? m2 : h * 3 < 2 ? m1 + (m2 - m1) * (2 / 3 - h) * 6 : m1) * _255 + 0.5 | 0;
  };
  var splitColor = function splitColor2(v, toHSL, forceAlpha) {
    var a = !v ? _colorLookup.black : _isNumber(v) ? [v >> 16, v >> 8 & _255, v & _255] : 0, r, g, b, h, s, l, max, min, d, wasHSL;
    if (!a) {
      if (v.substr(-1) === ",") {
        v = v.substr(0, v.length - 1);
      }
      if (_colorLookup[v]) {
        a = _colorLookup[v];
      } else if (v.charAt(0) === "#") {
        if (v.length < 6) {
          r = v.charAt(1);
          g = v.charAt(2);
          b = v.charAt(3);
          v = "#" + r + r + g + g + b + b + (v.length === 5 ? v.charAt(4) + v.charAt(4) : "");
        }
        if (v.length === 9) {
          a = parseInt(v.substr(1, 6), 16);
          return [a >> 16, a >> 8 & _255, a & _255, parseInt(v.substr(7), 16) / 255];
        }
        v = parseInt(v.substr(1), 16);
        a = [v >> 16, v >> 8 & _255, v & _255];
      } else if (v.substr(0, 3) === "hsl") {
        a = wasHSL = v.match(_strictNumExp);
        if (!toHSL) {
          h = +a[0] % 360 / 360;
          s = +a[1] / 100;
          l = +a[2] / 100;
          g = l <= 0.5 ? l * (s + 1) : l + s - l * s;
          r = l * 2 - g;
          a.length > 3 && (a[3] *= 1);
          a[0] = _hue(h + 1 / 3, r, g);
          a[1] = _hue(h, r, g);
          a[2] = _hue(h - 1 / 3, r, g);
        } else if (~v.indexOf("=")) {
          a = v.match(_numExp);
          forceAlpha && a.length < 4 && (a[3] = 1);
          return a;
        }
      } else {
        a = v.match(_strictNumExp) || _colorLookup.transparent;
      }
      a = a.map(Number);
    }
    if (toHSL && !wasHSL) {
      r = a[0] / _255;
      g = a[1] / _255;
      b = a[2] / _255;
      max = Math.max(r, g, b);
      min = Math.min(r, g, b);
      l = (max + min) / 2;
      if (max === min) {
        h = s = 0;
      } else {
        d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        h = max === r ? (g - b) / d + (g < b ? 6 : 0) : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
        h *= 60;
      }
      a[0] = ~~(h + 0.5);
      a[1] = ~~(s * 100 + 0.5);
      a[2] = ~~(l * 100 + 0.5);
    }
    forceAlpha && a.length < 4 && (a[3] = 1);
    return a;
  };
  var _colorOrderData = function _colorOrderData2(v) {
    var values = [], c = [], i = -1;
    v.split(_colorExp).forEach(function(v2) {
      var a = v2.match(_numWithUnitExp) || [];
      values.push.apply(values, a);
      c.push(i += a.length + 1);
    });
    values.c = c;
    return values;
  };
  var _formatColors = function _formatColors2(s, toHSL, orderMatchData) {
    var result = "", colors = (s + result).match(_colorExp), type = toHSL ? "hsla(" : "rgba(", i = 0, c, shell, d, l;
    if (!colors) {
      return s;
    }
    colors = colors.map(function(color) {
      return (color = splitColor(color, toHSL, 1)) && type + (toHSL ? color[0] + "," + color[1] + "%," + color[2] + "%," + color[3] : color.join(",")) + ")";
    });
    if (orderMatchData) {
      d = _colorOrderData(s);
      c = orderMatchData.c;
      if (c.join(result) !== d.c.join(result)) {
        shell = s.replace(_colorExp, "1").split(_numWithUnitExp);
        l = shell.length - 1;
        for (; i < l; i++) {
          result += shell[i] + (~c.indexOf(i) ? colors.shift() || type + "0,0,0,0)" : (d.length ? d : colors.length ? colors : orderMatchData).shift());
        }
      }
    }
    if (!shell) {
      shell = s.split(_colorExp);
      l = shell.length - 1;
      for (; i < l; i++) {
        result += shell[i] + colors[i];
      }
    }
    return result + shell[l];
  };
  var _colorExp = (function() {
    var s = "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b", p;
    for (p in _colorLookup) {
      s += "|" + p + "\\b";
    }
    return new RegExp(s + ")", "gi");
  })();
  var _hslExp = /hsl[a]?\(/;
  var _colorStringFilter = function _colorStringFilter2(a) {
    var combined = a.join(" "), toHSL;
    _colorExp.lastIndex = 0;
    if (_colorExp.test(combined)) {
      toHSL = _hslExp.test(combined);
      a[1] = _formatColors(a[1], toHSL);
      a[0] = _formatColors(a[0], toHSL, _colorOrderData(a[1]));
      return true;
    }
  };
  var _tickerActive;
  var _ticker = (function() {
    var _getTime = Date.now, _lagThreshold = 500, _adjustedLag = 33, _startTime = _getTime(), _lastUpdate = _startTime, _gap = 1e3 / 240, _nextTime = _gap, _listeners2 = [], _id, _req, _raf, _self, _delta, _i, _tick = function _tick2(v) {
      var elapsed = _getTime() - _lastUpdate, manual = v === true, overlap, dispatch, time, frame;
      (elapsed > _lagThreshold || elapsed < 0) && (_startTime += elapsed - _adjustedLag);
      _lastUpdate += elapsed;
      time = _lastUpdate - _startTime;
      overlap = time - _nextTime;
      if (overlap > 0 || manual) {
        frame = ++_self.frame;
        _delta = time - _self.time * 1e3;
        _self.time = time = time / 1e3;
        _nextTime += overlap + (overlap >= _gap ? 0 : _gap - overlap);
        dispatch = 1;
      }
      manual || (_id = _req(_tick2));
      if (dispatch) {
        for (_i = 0; _i < _listeners2.length; _i++) {
          _listeners2[_i](time, _delta, frame, v);
        }
      }
    };
    _self = {
      time: 0,
      frame: 0,
      tick: function tick() {
        _tick(true);
      },
      deltaRatio: function deltaRatio(fps) {
        return _delta / (1e3 / (fps || 60));
      },
      wake: function wake() {
        if (_coreReady) {
          if (!_coreInitted && _windowExists()) {
            _win = _coreInitted = window;
            _doc = _win.document || {};
            _globals.gsap = gsap;
            (_win.gsapVersions || (_win.gsapVersions = [])).push(gsap.version);
            _install(_installScope || _win.GreenSockGlobals || !_win.gsap && _win || {});
            _registerPluginQueue.forEach(_createPlugin);
          }
          _raf = typeof requestAnimationFrame !== "undefined" && requestAnimationFrame;
          _id && _self.sleep();
          _req = _raf || function(f) {
            return setTimeout(f, _nextTime - _self.time * 1e3 + 1 | 0);
          };
          _tickerActive = 1;
          _tick(2);
        }
      },
      sleep: function sleep() {
        (_raf ? cancelAnimationFrame : clearTimeout)(_id);
        _tickerActive = 0;
        _req = _emptyFunc;
      },
      lagSmoothing: function lagSmoothing(threshold, adjustedLag) {
        _lagThreshold = threshold || Infinity;
        _adjustedLag = Math.min(adjustedLag || 33, _lagThreshold);
      },
      fps: function fps(_fps) {
        _gap = 1e3 / (_fps || 240);
        _nextTime = _self.time * 1e3 + _gap;
      },
      add: function add(callback, once, prioritize) {
        var func = once ? function(t, d, f, v) {
          callback(t, d, f, v);
          _self.remove(func);
        } : callback;
        _self.remove(callback);
        _listeners2[prioritize ? "unshift" : "push"](func);
        _wake();
        return func;
      },
      remove: function remove(callback, i) {
        ~(i = _listeners2.indexOf(callback)) && _listeners2.splice(i, 1) && _i >= i && _i--;
      },
      _listeners: _listeners2
    };
    return _self;
  })();
  var _wake = function _wake2() {
    return !_tickerActive && _ticker.wake();
  };
  var _easeMap = {};
  var _customEaseExp = /^[\d.\-M][\d.\-,\s]/;
  var _quotesExp = /["']/g;
  var _parseObjectInString = function _parseObjectInString2(value) {
    var obj = {}, split = value.substr(1, value.length - 3).split(":"), key = split[0], i = 1, l = split.length, index, val, parsedVal;
    for (; i < l; i++) {
      val = split[i];
      index = i !== l - 1 ? val.lastIndexOf(",") : val.length;
      parsedVal = val.substr(0, index);
      obj[key] = isNaN(parsedVal) ? parsedVal.replace(_quotesExp, "").trim() : +parsedVal;
      key = val.substr(index + 1).trim();
    }
    return obj;
  };
  var _valueInParentheses = function _valueInParentheses2(value) {
    var open = value.indexOf("(") + 1, close = value.indexOf(")"), nested = value.indexOf("(", open);
    return value.substring(open, ~nested && nested < close ? value.indexOf(")", close + 1) : close);
  };
  var _configEaseFromString = function _configEaseFromString2(name) {
    var split = (name + "").split("("), ease = _easeMap[split[0]];
    return ease && split.length > 1 && ease.config ? ease.config.apply(null, ~name.indexOf("{") ? [_parseObjectInString(split[1])] : _valueInParentheses(name).split(",").map(_numericIfPossible)) : _easeMap._CE && _customEaseExp.test(name) ? _easeMap._CE("", name) : ease;
  };
  var _invertEase = function _invertEase2(ease) {
    return function(p) {
      return 1 - ease(1 - p);
    };
  };
  var _parseEase = function _parseEase2(ease, defaultEase) {
    return !ease ? defaultEase : (_isFunction(ease) ? ease : _easeMap[ease] || _configEaseFromString(ease)) || defaultEase;
  };
  var _insertEase = function _insertEase2(names, easeIn, easeOut, easeInOut) {
    if (easeOut === void 0) {
      easeOut = function easeOut2(p) {
        return 1 - easeIn(1 - p);
      };
    }
    if (easeInOut === void 0) {
      easeInOut = function easeInOut2(p) {
        return p < 0.5 ? easeIn(p * 2) / 2 : 1 - easeIn((1 - p) * 2) / 2;
      };
    }
    var ease = {
      easeIn,
      easeOut,
      easeInOut
    }, lowercaseName;
    _forEachName(names, function(name) {
      _easeMap[name] = _globals[name] = ease;
      _easeMap[lowercaseName = name.toLowerCase()] = easeOut;
      for (var p in ease) {
        _easeMap[lowercaseName + (p === "easeIn" ? ".in" : p === "easeOut" ? ".out" : ".inOut")] = _easeMap[name + "." + p] = ease[p];
      }
    });
    return ease;
  };
  var _easeInOutFromOut = function _easeInOutFromOut2(easeOut) {
    return function(p) {
      return p < 0.5 ? (1 - easeOut(1 - p * 2)) / 2 : 0.5 + easeOut((p - 0.5) * 2) / 2;
    };
  };
  var _configElastic = function _configElastic2(type, amplitude, period) {
    var p1 = amplitude >= 1 ? amplitude : 1, p2 = (period || (type ? 0.3 : 0.45)) / (amplitude < 1 ? amplitude : 1), p3 = p2 / _2PI * (Math.asin(1 / p1) || 0), easeOut = function easeOut2(p) {
      return p === 1 ? 1 : p1 * Math.pow(2, -10 * p) * _sin((p - p3) * p2) + 1;
    }, ease = type === "out" ? easeOut : type === "in" ? function(p) {
      return 1 - easeOut(1 - p);
    } : _easeInOutFromOut(easeOut);
    p2 = _2PI / p2;
    ease.config = function(amplitude2, period2) {
      return _configElastic2(type, amplitude2, period2);
    };
    return ease;
  };
  var _configBack = function _configBack2(type, overshoot) {
    if (overshoot === void 0) {
      overshoot = 1.70158;
    }
    var easeOut = function easeOut2(p) {
      return p ? --p * p * ((overshoot + 1) * p + overshoot) + 1 : 0;
    }, ease = type === "out" ? easeOut : type === "in" ? function(p) {
      return 1 - easeOut(1 - p);
    } : _easeInOutFromOut(easeOut);
    ease.config = function(overshoot2) {
      return _configBack2(type, overshoot2);
    };
    return ease;
  };
  _forEachName("Linear,Quad,Cubic,Quart,Quint,Strong", function(name, i) {
    var power = i < 5 ? i + 1 : i;
    _insertEase(name + ",Power" + (power - 1), i ? function(p) {
      return Math.pow(p, power);
    } : function(p) {
      return p;
    }, function(p) {
      return 1 - Math.pow(1 - p, power);
    }, function(p) {
      return p < 0.5 ? Math.pow(p * 2, power) / 2 : 1 - Math.pow((1 - p) * 2, power) / 2;
    });
  });
  _easeMap.Linear.easeNone = _easeMap.none = _easeMap.Linear.easeIn;
  _insertEase("Elastic", _configElastic("in"), _configElastic("out"), _configElastic());
  (function(n, c) {
    var n1 = 1 / c, n2 = 2 * n1, n3 = 2.5 * n1, easeOut = function easeOut2(p) {
      return p < n1 ? n * p * p : p < n2 ? n * Math.pow(p - 1.5 / c, 2) + 0.75 : p < n3 ? n * (p -= 2.25 / c) * p + 0.9375 : n * Math.pow(p - 2.625 / c, 2) + 0.984375;
    };
    _insertEase("Bounce", function(p) {
      return 1 - easeOut(1 - p);
    }, easeOut);
  })(7.5625, 2.75);
  _insertEase("Expo", function(p) {
    return Math.pow(2, 10 * (p - 1)) * p + p * p * p * p * p * p * (1 - p);
  });
  _insertEase("Circ", function(p) {
    return -(_sqrt(1 - p * p) - 1);
  });
  _insertEase("Sine", function(p) {
    return p === 1 ? 1 : -_cos(p * _HALF_PI) + 1;
  });
  _insertEase("Back", _configBack("in"), _configBack("out"), _configBack());
  _easeMap.SteppedEase = _easeMap.steps = _globals.SteppedEase = {
    config: function config(steps, immediateStart) {
      if (steps === void 0) {
        steps = 1;
      }
      var p1 = 1 / steps, p2 = steps + (immediateStart ? 0 : 1), p3 = immediateStart ? 1 : 0, max = 1 - _tinyNum;
      return function(p) {
        return ((p2 * _clamp(0, max, p) | 0) + p3) * p1;
      };
    }
  };
  _defaults.ease = _easeMap["quad.out"];
  _forEachName("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt", function(name) {
    return _callbackNames += name + "," + name + "Params,";
  });
  var GSCache = function GSCache2(target, harness) {
    this.id = _gsID++;
    target._gsap = this;
    this.target = target;
    this.harness = harness;
    this.get = harness ? harness.get : _getProperty;
    this.set = harness ? harness.getSetter : _getSetter;
  };
  var Animation = /* @__PURE__ */ (function() {
    function Animation2(vars) {
      this.vars = vars;
      this._delay = +vars.delay || 0;
      if (this._repeat = vars.repeat === Infinity ? -2 : vars.repeat || 0) {
        this._rDelay = vars.repeatDelay || 0;
        this._yoyo = !!vars.yoyo || !!vars.yoyoEase;
      }
      this._ts = 1;
      _setDuration(this, +vars.duration, 1, 1);
      this.data = vars.data;
      if (_context) {
        this._ctx = _context;
        _context.data.push(this);
      }
      _tickerActive || _ticker.wake();
    }
    var _proto = Animation2.prototype;
    _proto.delay = function delay(value) {
      if (value || value === 0) {
        this.parent && this.parent.smoothChildTiming && this.startTime(this._start + value - this._delay);
        this._delay = value;
        return this;
      }
      return this._delay;
    };
    _proto.duration = function duration(value) {
      return arguments.length ? this.totalDuration(this._repeat > 0 ? value + (value + this._rDelay) * this._repeat : value) : this.totalDuration() && this._dur;
    };
    _proto.totalDuration = function totalDuration(value) {
      if (!arguments.length) {
        return this._tDur;
      }
      this._dirty = 0;
      return _setDuration(this, this._repeat < 0 ? value : (value - this._repeat * this._rDelay) / (this._repeat + 1));
    };
    _proto.totalTime = function totalTime(_totalTime, suppressEvents) {
      _wake();
      if (!arguments.length) {
        return this._tTime;
      }
      var parent = this._dp;
      if (parent && parent.smoothChildTiming && this._ts) {
        _alignPlayhead(this, _totalTime);
        !parent._dp || parent.parent || _postAddChecks(parent, this);
        while (parent && parent.parent) {
          if (parent.parent._time !== parent._start + (parent._ts >= 0 ? parent._tTime / parent._ts : (parent.totalDuration() - parent._tTime) / -parent._ts)) {
            parent.totalTime(parent._tTime, true);
          }
          parent = parent.parent;
        }
        if (!this.parent && this._dp.autoRemoveChildren && (this._ts > 0 && _totalTime < this._tDur || this._ts < 0 && _totalTime > 0 || !this._tDur && !_totalTime)) {
          _addToTimeline(this._dp, this, this._start - this._delay);
        }
      }
      if (this._tTime !== _totalTime || !this._dur && !suppressEvents || this._initted && Math.abs(this._zTime) === _tinyNum || !this._initted && this._dur && _totalTime || !_totalTime && !this._initted && (this.add || this._ptLookup)) {
        this._ts || (this._pTime = _totalTime);
        _lazySafeRender(this, _totalTime, suppressEvents);
      }
      return this;
    };
    _proto.time = function time(value, suppressEvents) {
      return arguments.length ? this.totalTime(Math.min(this.totalDuration(), value + _elapsedCycleDuration(this)) % (this._dur + this._rDelay) || (value ? this._dur : 0), suppressEvents) : this._time;
    };
    _proto.totalProgress = function totalProgress(value, suppressEvents) {
      return arguments.length ? this.totalTime(this.totalDuration() * value, suppressEvents) : this.totalDuration() ? Math.min(1, this._tTime / this._tDur) : this.rawTime() >= 0 && this._initted ? 1 : 0;
    };
    _proto.progress = function progress(value, suppressEvents) {
      return arguments.length ? this.totalTime(this.duration() * (this._yoyo && !(this.iteration() & 1) ? 1 - value : value) + _elapsedCycleDuration(this), suppressEvents) : this.duration() ? Math.min(1, this._time / this._dur) : this.rawTime() > 0 ? 1 : 0;
    };
    _proto.iteration = function iteration(value, suppressEvents) {
      var cycleDuration = this.duration() + this._rDelay;
      return arguments.length ? this.totalTime(this._time + (value - 1) * cycleDuration, suppressEvents) : this._repeat ? _animationCycle(this._tTime, cycleDuration) + 1 : 1;
    };
    _proto.timeScale = function timeScale(value, suppressEvents) {
      if (!arguments.length) {
        return this._rts === -_tinyNum ? 0 : this._rts;
      }
      if (this._rts === value) {
        return this;
      }
      var tTime = this.parent && this._ts ? _parentToChildTotalTime(this.parent._time, this) : this._tTime, wasReversed = this._rts < 0;
      this._rts = +value || 0;
      this._ts = this._ps || value === -_tinyNum ? 0 : this._rts;
      var tDur = this.totalDuration();
      if (wasReversed !== this._rts < 0 || tTime > 0 && tTime < tDur) this.totalTime(_clamp(-Math.abs(this._delay), tDur, tTime), suppressEvents !== false);
      _setEnd(this);
      return _recacheAncestors(this);
    };
    _proto.paused = function paused(value) {
      if (!arguments.length) {
        return this._ps;
      }
      if (this._ps !== value) {
        this._ps = value;
        if (value) {
          this._pTime = this._tTime || Math.max(-this._delay, this.rawTime());
          this._ts = this._act = 0;
        } else {
          _wake();
          this._ts = this._rts;
          var tTime = this.parent && !this.parent.smoothChildTiming ? this.rawTime() : this._tTime || this._pTime, suppress = this.progress() === 1 && Math.abs(this._zTime) !== _tinyNum, child;
          if (suppress) {
            this._tTime -= _tinyNum;
            child = this._first;
            while (child) {
              if (!child._dur && child._zTime < 0 && child._ts && child._start <= tTime + _tinyNum) {
                suppress = false;
                break;
              }
              child = child._next;
            }
          }
          this.totalTime(tTime, suppress);
        }
      }
      return this;
    };
    _proto.startTime = function startTime(value) {
      if (arguments.length) {
        this._start = _roundPrecise(value);
        var parent = this.parent || this._dp;
        parent && (parent._sort || !this.parent) && _addToTimeline(parent, this, this._start - this._delay);
        return this;
      }
      return this._start;
    };
    _proto.endTime = function endTime(includeRepeats) {
      return this._start + (_isNotFalse(includeRepeats) ? this.totalDuration() : this.duration()) / Math.abs(this._ts || 1);
    };
    _proto.rawTime = function rawTime(wrapRepeats) {
      var parent = this.parent || this._dp;
      return !parent ? this._tTime : wrapRepeats && (!this._ts || this._repeat && this._time && this.totalProgress() < 1) ? this._tTime % (this._dur + this._rDelay) : !this._ts ? this._tTime : _parentToChildTotalTime(parent.rawTime(wrapRepeats), this);
    };
    _proto.revert = function revert(config3) {
      if (config3 === void 0) {
        config3 = _revertConfig;
      }
      var prevIsReverting = _reverting;
      _reverting = config3;
      if (_isRevertWorthy(this)) {
        this.timeline && this.timeline.revert(config3);
        this.totalTime(-0.01, config3.suppressEvents);
      }
      this.data !== "nested" && config3.kill !== false && this.kill();
      _reverting = prevIsReverting;
      return this;
    };
    _proto.globalTime = function globalTime(rawTime) {
      var animation = this, time = arguments.length ? rawTime : animation.rawTime();
      while (animation) {
        time = animation._start + time / (Math.abs(animation._ts) || 1);
        animation = animation._dp;
      }
      return !this.parent && this._sat ? this._sat.globalTime(rawTime) : time;
    };
    _proto.repeat = function repeat(value) {
      if (arguments.length) {
        this._repeat = value === Infinity ? -2 : value;
        return _onUpdateTotalDuration(this);
      }
      return this._repeat === -2 ? Infinity : this._repeat;
    };
    _proto.repeatDelay = function repeatDelay(value) {
      if (arguments.length) {
        var time = this._time;
        this._rDelay = value;
        _onUpdateTotalDuration(this);
        return time ? this.time(time) : this;
      }
      return this._rDelay;
    };
    _proto.yoyo = function yoyo(value) {
      if (arguments.length) {
        this._yoyo = value;
        return this;
      }
      return this._yoyo;
    };
    _proto.seek = function seek(position, suppressEvents) {
      return this.totalTime(_parsePosition(this, position), _isNotFalse(suppressEvents));
    };
    _proto.restart = function restart(includeDelay, suppressEvents) {
      this.play().totalTime(includeDelay ? -this._delay : 0, _isNotFalse(suppressEvents));
      this._dur || (this._zTime = -_tinyNum);
      return this;
    };
    _proto.play = function play(from, suppressEvents) {
      from != null && this.seek(from, suppressEvents);
      return this.reversed(false).paused(false);
    };
    _proto.reverse = function reverse(from, suppressEvents) {
      from != null && this.seek(from || this.totalDuration(), suppressEvents);
      return this.reversed(true).paused(false);
    };
    _proto.pause = function pause(atTime, suppressEvents) {
      atTime != null && this.seek(atTime, suppressEvents);
      return this.paused(true);
    };
    _proto.resume = function resume() {
      return this.paused(false);
    };
    _proto.reversed = function reversed(value) {
      if (arguments.length) {
        !!value !== this.reversed() && this.timeScale(-this._rts || (value ? -_tinyNum : 0));
        return this;
      }
      return this._rts < 0;
    };
    _proto.invalidate = function invalidate() {
      this._initted = this._act = 0;
      this._zTime = -_tinyNum;
      return this;
    };
    _proto.isActive = function isActive() {
      var parent = this.parent || this._dp, start = this._start, rawTime;
      return !!(!parent || this._ts && this._initted && parent.isActive() && (rawTime = parent.rawTime(true)) >= start && rawTime < this.endTime(true) - _tinyNum);
    };
    _proto.eventCallback = function eventCallback(type, callback, params) {
      var vars = this.vars;
      if (arguments.length > 1) {
        if (!callback) {
          delete vars[type];
        } else {
          vars[type] = callback;
          params && (vars[type + "Params"] = params);
          type === "onUpdate" && (this._onUpdate = callback);
        }
        return this;
      }
      return vars[type];
    };
    _proto.then = function then(onFulfilled) {
      var self = this, prevProm = self._prom;
      return new Promise(function(resolve) {
        var f = _isFunction(onFulfilled) ? onFulfilled : _passThrough, _resolve = function _resolve2() {
          var _then = self.then;
          self.then = null;
          prevProm && prevProm();
          _isFunction(f) && (f = f(self)) && (f.then || f === self) && (self.then = _then);
          resolve(f);
          self.then = _then;
        };
        if (self._initted && self.totalProgress() === 1 && self._ts >= 0 || !self._tTime && self._ts < 0) {
          _resolve();
        } else {
          self._prom = _resolve;
        }
      });
    };
    _proto.kill = function kill() {
      _interrupt(this);
    };
    return Animation2;
  })();
  _setDefaults(Animation.prototype, {
    _time: 0,
    _start: 0,
    _end: 0,
    _tTime: 0,
    _tDur: 0,
    _dirty: 0,
    _repeat: 0,
    _yoyo: false,
    parent: null,
    _initted: false,
    _rDelay: 0,
    _ts: 1,
    _dp: 0,
    ratio: 0,
    _zTime: -_tinyNum,
    _prom: 0,
    _ps: false,
    _rts: 1
  });
  var Timeline = /* @__PURE__ */ (function(_Animation) {
    _inheritsLoose(Timeline2, _Animation);
    function Timeline2(vars, position) {
      var _this;
      if (vars === void 0) {
        vars = {};
      }
      _this = _Animation.call(this, vars) || this;
      _this.labels = {};
      _this.smoothChildTiming = !!vars.smoothChildTiming;
      _this.autoRemoveChildren = !!vars.autoRemoveChildren;
      _this._sort = _isNotFalse(vars.sortChildren);
      _globalTimeline && _addToTimeline(vars.parent || _globalTimeline, _assertThisInitialized(_this), position);
      vars.reversed && _this.reverse();
      vars.paused && _this.paused(true);
      vars.scrollTrigger && _scrollTrigger(_assertThisInitialized(_this), vars.scrollTrigger);
      return _this;
    }
    var _proto2 = Timeline2.prototype;
    _proto2.to = function to(targets, vars, position) {
      _createTweenType(0, arguments, this);
      return this;
    };
    _proto2.from = function from(targets, vars, position) {
      _createTweenType(1, arguments, this);
      return this;
    };
    _proto2.fromTo = function fromTo(targets, fromVars, toVars, position) {
      _createTweenType(2, arguments, this);
      return this;
    };
    _proto2.set = function set(targets, vars, position) {
      vars.duration = 0;
      vars.parent = this;
      _inheritDefaults(vars).repeatDelay || (vars.repeat = 0);
      vars.immediateRender = !!vars.immediateRender;
      new Tween(targets, vars, _parsePosition(this, position), 1);
      return this;
    };
    _proto2.call = function call(callback, params, position) {
      return _addToTimeline(this, Tween.delayedCall(0, callback, params), position);
    };
    _proto2.staggerTo = function staggerTo(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams) {
      vars.duration = duration;
      vars.stagger = vars.stagger || stagger;
      vars.onComplete = onCompleteAll;
      vars.onCompleteParams = onCompleteAllParams;
      vars.parent = this;
      new Tween(targets, vars, _parsePosition(this, position));
      return this;
    };
    _proto2.staggerFrom = function staggerFrom(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams) {
      vars.runBackwards = 1;
      _inheritDefaults(vars).immediateRender = _isNotFalse(vars.immediateRender);
      return this.staggerTo(targets, duration, vars, stagger, position, onCompleteAll, onCompleteAllParams);
    };
    _proto2.staggerFromTo = function staggerFromTo(targets, duration, fromVars, toVars, stagger, position, onCompleteAll, onCompleteAllParams) {
      toVars.startAt = fromVars;
      _inheritDefaults(toVars).immediateRender = _isNotFalse(toVars.immediateRender);
      return this.staggerTo(targets, duration, toVars, stagger, position, onCompleteAll, onCompleteAllParams);
    };
    _proto2.render = function render3(totalTime, suppressEvents, force) {
      var prevTime = this._time, tDur = this._dirty ? this.totalDuration() : this._tDur, dur = this._dur, tTime = totalTime <= 0 ? 0 : _roundPrecise(totalTime), crossingStart = this._zTime < 0 !== totalTime < 0 && (this._initted || !dur), time, child, next, iteration, cycleDuration, prevPaused, pauseTween, timeScale, prevStart, prevIteration, yoyo, isYoyo;
      this !== _globalTimeline && tTime > tDur && totalTime >= 0 && (tTime = tDur);
      if (tTime !== this._tTime || force || crossingStart) {
        if (prevTime !== this._time && dur) {
          tTime += this._time - prevTime;
          totalTime += this._time - prevTime;
        }
        time = tTime;
        prevStart = this._start;
        timeScale = this._ts;
        prevPaused = !timeScale;
        if (crossingStart) {
          dur || (prevTime = this._zTime);
          (totalTime || !suppressEvents) && (this._zTime = totalTime);
        }
        if (this._repeat) {
          yoyo = this._yoyo;
          cycleDuration = dur + this._rDelay;
          if (this._repeat < -1 && totalTime < 0) {
            return this.totalTime(cycleDuration * 100 + totalTime, suppressEvents, force);
          }
          time = _roundPrecise(tTime % cycleDuration);
          if (tTime === tDur) {
            iteration = this._repeat;
            time = dur;
          } else {
            prevIteration = _roundPrecise(tTime / cycleDuration);
            iteration = ~~prevIteration;
            if (iteration && iteration === prevIteration) {
              time = dur;
              iteration--;
            }
            time > dur && (time = dur);
          }
          prevIteration = _animationCycle(this._tTime, cycleDuration);
          !prevTime && this._tTime && prevIteration !== iteration && this._tTime - prevIteration * cycleDuration - this._dur <= 0 && (prevIteration = iteration);
          if (yoyo && iteration & 1) {
            time = dur - time;
            isYoyo = 1;
          }
          if (iteration !== prevIteration && !this._lock) {
            var rewinding = yoyo && prevIteration & 1, doesWrap = rewinding === (yoyo && iteration & 1);
            iteration < prevIteration && (rewinding = !rewinding);
            prevTime = rewinding ? 0 : tTime % dur ? dur : tTime;
            this._lock = 1;
            this.render(prevTime || (isYoyo ? 0 : _roundPrecise(iteration * cycleDuration)), suppressEvents, !dur)._lock = 0;
            this._tTime = tTime;
            !suppressEvents && this.parent && _callback(this, "onRepeat");
            if (this.vars.repeatRefresh && !isYoyo) {
              this.invalidate()._lock = 1;
              prevIteration = iteration;
            }
            if (prevTime && prevTime !== this._time || prevPaused !== !this._ts || this.vars.onRepeat && !this.parent && !this._act) {
              return this;
            }
            dur = this._dur;
            tDur = this._tDur;
            if (doesWrap) {
              this._lock = 2;
              prevTime = rewinding ? dur : -1e-4;
              this.render(prevTime, true);
              this.vars.repeatRefresh && !isYoyo && this.invalidate();
            }
            this._lock = 0;
            if (!this._ts && !prevPaused) {
              return this;
            }
          }
        }
        if (this._hasPause && !this._forcing && this._lock < 2) {
          pauseTween = _findNextPauseTween(this, _roundPrecise(prevTime), _roundPrecise(time));
          if (pauseTween) {
            tTime -= time - (time = pauseTween._start);
          }
        }
        this._tTime = tTime;
        this._time = time;
        this._act = !!timeScale;
        if (!this._initted) {
          this._onUpdate = this.vars.onUpdate;
          this._initted = 1;
          this._zTime = totalTime;
          prevTime = 0;
        }
        if (!prevTime && tTime && dur && !suppressEvents && !prevIteration) {
          _callback(this, "onStart");
          if (this._tTime !== tTime) {
            return this;
          }
        }
        if (time >= prevTime && totalTime >= 0) {
          child = this._first;
          while (child) {
            next = child._next;
            if ((child._act || time >= child._start) && child._ts && pauseTween !== child) {
              if (child.parent !== this) {
                return this.render(totalTime, suppressEvents, force);
              }
              child.render(child._ts > 0 ? (time - child._start) * child._ts : (child._dirty ? child.totalDuration() : child._tDur) + (time - child._start) * child._ts, suppressEvents, force);
              if (time !== this._time || !this._ts && !prevPaused) {
                pauseTween = 0;
                next && (tTime += this._zTime = -_tinyNum);
                break;
              }
            }
            child = next;
          }
        } else {
          child = this._last;
          var adjustedTime = totalTime < 0 ? totalTime : time;
          while (child) {
            next = child._prev;
            if ((child._act || adjustedTime <= child._end) && child._ts && pauseTween !== child) {
              if (child.parent !== this) {
                return this.render(totalTime, suppressEvents, force);
              }
              child.render(child._ts > 0 ? (adjustedTime - child._start) * child._ts : (child._dirty ? child.totalDuration() : child._tDur) + (adjustedTime - child._start) * child._ts, suppressEvents, force || _reverting && _isRevertWorthy(child));
              if (time !== this._time || !this._ts && !prevPaused) {
                pauseTween = 0;
                next && (tTime += this._zTime = adjustedTime ? -_tinyNum : _tinyNum);
                break;
              }
            }
            child = next;
          }
        }
        if (pauseTween && !suppressEvents) {
          this.pause();
          pauseTween.render(time >= prevTime ? 0 : -_tinyNum)._zTime = time >= prevTime ? 1 : -1;
          if (this._ts) {
            this._start = prevStart;
            _setEnd(this);
            return this.render(totalTime, suppressEvents, force);
          }
        }
        this._onUpdate && !suppressEvents && _callback(this, "onUpdate", true);
        if (tTime === tDur && this._tTime >= this.totalDuration() || !tTime && prevTime) {
          if (prevStart === this._start || Math.abs(timeScale) !== Math.abs(this._ts)) {
            if (!this._lock) {
              (totalTime || !dur) && (tTime === tDur && this._ts > 0 || !tTime && this._ts < 0) && _removeFromParent(this, 1);
              if (!suppressEvents && !(totalTime < 0 && !prevTime) && (tTime || prevTime || !tDur)) {
                _callback(this, tTime === tDur && totalTime >= 0 ? "onComplete" : "onReverseComplete", true);
                this._prom && !(tTime < tDur && this.timeScale() > 0) && this._prom();
              }
            }
          }
        }
      }
      return this;
    };
    _proto2.add = function add(child, position) {
      var _this2 = this;
      _isNumber(position) || (position = _parsePosition(this, position, child));
      if (!(child instanceof Animation)) {
        if (_isArray(child)) {
          child.forEach(function(obj) {
            return _this2.add(obj, position);
          });
          return this;
        }
        if (_isString(child)) {
          return this.addLabel(child, position);
        }
        if (_isFunction(child)) {
          child = Tween.delayedCall(0, child);
        } else {
          return this;
        }
      }
      return this !== child ? _addToTimeline(this, child, position) : this;
    };
    _proto2.getChildren = function getChildren(nested, tweens, timelines, ignoreBeforeTime) {
      if (nested === void 0) {
        nested = true;
      }
      if (tweens === void 0) {
        tweens = true;
      }
      if (timelines === void 0) {
        timelines = true;
      }
      if (ignoreBeforeTime === void 0) {
        ignoreBeforeTime = -_bigNum;
      }
      var a = [], child = this._first;
      while (child) {
        if (child._start >= ignoreBeforeTime) {
          if (child instanceof Tween) {
            tweens && a.push(child);
          } else {
            timelines && a.push(child);
            nested && a.push.apply(a, child.getChildren(true, tweens, timelines));
          }
        }
        child = child._next;
      }
      return a;
    };
    _proto2.getById = function getById2(id) {
      var animations = this.getChildren(1, 1, 1), i = animations.length;
      while (i--) {
        if (animations[i].vars.id === id) {
          return animations[i];
        }
      }
    };
    _proto2.remove = function remove(child) {
      if (_isString(child)) {
        return this.removeLabel(child);
      }
      if (_isFunction(child)) {
        return this.killTweensOf(child);
      }
      child.parent === this && _removeLinkedListItem(this, child);
      if (child === this._recent) {
        this._recent = this._last;
      }
      return _uncache(this);
    };
    _proto2.totalTime = function totalTime(_totalTime2, suppressEvents) {
      if (!arguments.length) {
        return this._tTime;
      }
      this._forcing = 1;
      if (!this._dp && this._ts) {
        this._start = _roundPrecise(_ticker.time - (this._ts > 0 ? _totalTime2 / this._ts : (this.totalDuration() - _totalTime2) / -this._ts));
      }
      _Animation.prototype.totalTime.call(this, _totalTime2, suppressEvents);
      this._forcing = 0;
      return this;
    };
    _proto2.addLabel = function addLabel(label, position) {
      this.labels[label] = _parsePosition(this, position);
      return this;
    };
    _proto2.removeLabel = function removeLabel(label) {
      delete this.labels[label];
      return this;
    };
    _proto2.addPause = function addPause(position, callback, params) {
      var t = Tween.delayedCall(0, callback || _emptyFunc, params);
      t.data = "isPause";
      this._hasPause = 1;
      return _addToTimeline(this, t, _parsePosition(this, position));
    };
    _proto2.removePause = function removePause(position) {
      var child = this._first;
      position = _parsePosition(this, position);
      while (child) {
        if (child._start === position && child.data === "isPause") {
          _removeFromParent(child);
        }
        child = child._next;
      }
    };
    _proto2.killTweensOf = function killTweensOf(targets, props, onlyActive) {
      var tweens = this.getTweensOf(targets, onlyActive), i = tweens.length;
      while (i--) {
        _overwritingTween !== tweens[i] && tweens[i].kill(targets, props);
      }
      return this;
    };
    _proto2.getTweensOf = function getTweensOf2(targets, onlyActive) {
      var a = [], parsedTargets = toArray(targets), child = this._first, isGlobalTime = _isNumber(onlyActive), children;
      while (child) {
        if (child instanceof Tween) {
          if (_arrayContainsAny(child._targets, parsedTargets) && (isGlobalTime ? (!_overwritingTween || child._initted && child._ts) && child.globalTime(0) <= onlyActive && child.globalTime(child.totalDuration()) > onlyActive : !onlyActive || child.isActive())) {
            a.push(child);
          }
        } else if ((children = child.getTweensOf(parsedTargets, onlyActive)).length) {
          a.push.apply(a, children);
        }
        child = child._next;
      }
      return a;
    };
    _proto2.tweenTo = function tweenTo(position, vars) {
      vars = vars || {};
      var tl = this, endTime = _parsePosition(tl, position), _vars = vars, startAt = _vars.startAt, _onStart = _vars.onStart, onStartParams = _vars.onStartParams, immediateRender = _vars.immediateRender, initted, tween = Tween.to(tl, _setDefaults({
        ease: vars.ease || "none",
        lazy: false,
        immediateRender: false,
        time: endTime,
        overwrite: "auto",
        duration: vars.duration || Math.abs((endTime - (startAt && "time" in startAt ? startAt.time : tl._time)) / tl.timeScale()) || _tinyNum,
        onStart: function onStart() {
          tl.pause();
          if (!initted) {
            var duration = vars.duration || Math.abs((endTime - (startAt && "time" in startAt ? startAt.time : tl._time)) / tl.timeScale());
            tween._dur !== duration && _setDuration(tween, duration, 0, 1).render(tween._time, true, true);
            initted = 1;
          }
          _onStart && _onStart.apply(tween, onStartParams || []);
        }
      }, vars));
      return immediateRender ? tween.render(0) : tween;
    };
    _proto2.tweenFromTo = function tweenFromTo(fromPosition, toPosition, vars) {
      return this.tweenTo(toPosition, _setDefaults({
        startAt: {
          time: _parsePosition(this, fromPosition)
        }
      }, vars));
    };
    _proto2.recent = function recent() {
      return this._recent;
    };
    _proto2.nextLabel = function nextLabel(afterTime) {
      if (afterTime === void 0) {
        afterTime = this._time;
      }
      return _getLabelInDirection(this, _parsePosition(this, afterTime));
    };
    _proto2.previousLabel = function previousLabel(beforeTime) {
      if (beforeTime === void 0) {
        beforeTime = this._time;
      }
      return _getLabelInDirection(this, _parsePosition(this, beforeTime), 1);
    };
    _proto2.currentLabel = function currentLabel(value) {
      return arguments.length ? this.seek(value, true) : this.previousLabel(this._time + _tinyNum);
    };
    _proto2.shiftChildren = function shiftChildren(amount, adjustLabels, ignoreBeforeTime) {
      if (ignoreBeforeTime === void 0) {
        ignoreBeforeTime = 0;
      }
      var child = this._first, labels = this.labels, p;
      amount = _roundPrecise(amount);
      while (child) {
        if (child._start >= ignoreBeforeTime) {
          child._start += amount;
          child._end += amount;
        }
        child = child._next;
      }
      if (adjustLabels) {
        for (p in labels) {
          if (labels[p] >= ignoreBeforeTime) {
            labels[p] += amount;
          }
        }
      }
      return _uncache(this);
    };
    _proto2.invalidate = function invalidate(soft) {
      var child = this._first;
      this._lock = 0;
      while (child) {
        child.invalidate(soft);
        child = child._next;
      }
      return _Animation.prototype.invalidate.call(this, soft);
    };
    _proto2.clear = function clear(includeLabels) {
      if (includeLabels === void 0) {
        includeLabels = true;
      }
      var child = this._first, next;
      while (child) {
        next = child._next;
        this.remove(child);
        child = next;
      }
      this._dp && (this._time = this._tTime = this._pTime = 0);
      includeLabels && (this.labels = {});
      return _uncache(this);
    };
    _proto2.totalDuration = function totalDuration(value) {
      var max = 0, self = this, child = self._last, prevStart = _bigNum, prev, start, parent;
      if (arguments.length) {
        return self.timeScale((self._repeat < 0 ? self.duration() : self.totalDuration()) / (self.reversed() ? -value : value));
      }
      if (self._dirty) {
        parent = self.parent;
        while (child) {
          prev = child._prev;
          child._dirty && child.totalDuration();
          start = child._start;
          if (start > prevStart && self._sort && child._ts && !self._lock) {
            self._lock = 1;
            _addToTimeline(self, child, start - child._delay, 1)._lock = 0;
          } else {
            prevStart = start;
          }
          if (start < 0 && child._ts) {
            max -= start;
            if (!parent && !self._dp || parent && parent.smoothChildTiming) {
              self._start += _roundPrecise(start / self._ts);
              self._time -= start;
              self._tTime -= start;
            }
            self.shiftChildren(-start, false, -Infinity);
            prevStart = 0;
          }
          child._end > max && child._ts && (max = child._end);
          child = prev;
        }
        _setDuration(self, self === _globalTimeline && self._time > max ? self._time : max, 1, 1);
        self._dirty = 0;
      }
      return self._tDur;
    };
    Timeline2.updateRoot = function updateRoot(time) {
      if (_globalTimeline._ts) {
        _lazySafeRender(_globalTimeline, _parentToChildTotalTime(time, _globalTimeline));
        _lastRenderedFrame = _ticker.frame;
      }
      if (_ticker.frame >= _nextGCFrame) {
        _nextGCFrame += _config.autoSleep || 120;
        var child = _globalTimeline._first;
        if (!child || !child._ts) {
          if (_config.autoSleep && _ticker._listeners.length < 2) {
            while (child && !child._ts) {
              child = child._next;
            }
            child || _ticker.sleep();
          }
        }
      }
    };
    return Timeline2;
  })(Animation);
  _setDefaults(Timeline.prototype, {
    _lock: 0,
    _hasPause: 0,
    _forcing: 0
  });
  var _addComplexStringPropTween = function _addComplexStringPropTween2(target, prop, start, end, setter, stringFilter, funcParam) {
    var pt = new PropTween(this._pt, target, prop, 0, 1, _renderComplexString, null, setter), index = 0, matchIndex = 0, result, startNums, color, endNum, chunk, startNum, hasRandom, a;
    pt.b = start;
    pt.e = end;
    start += "";
    end += "";
    if (hasRandom = ~end.indexOf("random(")) {
      end = _replaceRandom(end);
    }
    if (stringFilter) {
      a = [start, end];
      stringFilter(a, target, prop);
      start = a[0];
      end = a[1];
    }
    startNums = start.match(_complexStringNumExp) || [];
    while (result = _complexStringNumExp.exec(end)) {
      endNum = result[0];
      chunk = end.substring(index, result.index);
      if (color) {
        color = (color + 1) % 5;
      } else if (chunk.substr(-5) === "rgba(") {
        color = 1;
      }
      if (endNum !== startNums[matchIndex++]) {
        startNum = parseFloat(startNums[matchIndex - 1]) || 0;
        pt._pt = {
          _next: pt._pt,
          p: chunk || matchIndex === 1 ? chunk : ",",
          //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
          s: startNum,
          c: endNum.charAt(1) === "=" ? _parseRelative(startNum, endNum) - startNum : parseFloat(endNum) - startNum,
          m: color && color < 4 ? Math.round : 0
        };
        index = _complexStringNumExp.lastIndex;
      }
    }
    pt.c = index < end.length ? end.substring(index, end.length) : "";
    pt.fp = funcParam;
    if (_relExp.test(end) || hasRandom) {
      pt.e = 0;
    }
    this._pt = pt;
    return pt;
  };
  var _addPropTween = function _addPropTween2(target, prop, start, end, index, targets, modifier, stringFilter, funcParam, optional) {
    _isFunction(end) && (end = end(index || 0, target, targets));
    var currentValue = target[prop], parsedStart = start !== "get" ? start : !_isFunction(currentValue) ? currentValue : funcParam ? target[prop.indexOf("set") || !_isFunction(target["get" + prop.substr(3)]) ? prop : "get" + prop.substr(3)](funcParam) : target[prop](), setter = !_isFunction(currentValue) ? _setterPlain : funcParam ? _setterFuncWithParam : _setterFunc, pt;
    if (_isString(end)) {
      if (~end.indexOf("random(")) {
        end = _replaceRandom(end);
      }
      if (end.charAt(1) === "=") {
        pt = _parseRelative(parsedStart, end) + (getUnit(parsedStart) || 0);
        if (pt || pt === 0) {
          end = pt;
        }
      }
    }
    if (!optional || parsedStart !== end || _forceAllPropTweens) {
      if (!isNaN(parsedStart * end) && end !== "") {
        pt = new PropTween(this._pt, target, prop, +parsedStart || 0, end - (parsedStart || 0), typeof currentValue === "boolean" ? _renderBoolean : _renderPlain, 0, setter);
        funcParam && (pt.fp = funcParam);
        modifier && pt.modifier(modifier, this, target);
        return this._pt = pt;
      }
      !currentValue && !(prop in target) && _missingPlugin(prop, end);
      return _addComplexStringPropTween.call(this, target, prop, parsedStart, end, setter, stringFilter || _config.stringFilter, funcParam);
    }
  };
  var _processVars = function _processVars2(vars, index, target, targets, tween) {
    _isFunction(vars) && (vars = _parseFuncOrString(vars, tween, index, target, targets));
    if (!_isObject(vars) || vars.style && vars.nodeType || _isArray(vars) || _isTypedArray(vars)) {
      return _isString(vars) ? _parseFuncOrString(vars, tween, index, target, targets) : vars;
    }
    var copy = {}, p;
    for (p in vars) {
      copy[p] = _parseFuncOrString(vars[p], tween, index, target, targets);
    }
    return copy;
  };
  var _checkPlugin = function _checkPlugin2(property, vars, tween, index, target, targets) {
    var plugin, pt, ptLookup, i;
    if (_plugins[property] && (plugin = new _plugins[property]()).init(target, plugin.rawVars ? vars[property] : _processVars(vars[property], index, target, targets, tween), tween, index, targets) !== false) {
      tween._pt = pt = new PropTween(tween._pt, target, property, 0, 1, plugin.render, plugin, 0, plugin.priority);
      if (tween !== _quickTween) {
        ptLookup = tween._ptLookup[tween._targets.indexOf(target)];
        i = plugin._props.length;
        while (i--) {
          ptLookup[plugin._props[i]] = pt;
        }
      }
    }
    return plugin;
  };
  var _overwritingTween;
  var _forceAllPropTweens;
  var _initTween = function _initTween2(tween, time, tTime) {
    var vars = tween.vars, ease = vars.ease, startAt = vars.startAt, immediateRender = vars.immediateRender, lazy = vars.lazy, onUpdate = vars.onUpdate, runBackwards = vars.runBackwards, yoyoEase = vars.yoyoEase, keyframes = vars.keyframes, autoRevert = vars.autoRevert, dur = tween._dur, prevStartAt = tween._startAt, targets = tween._targets, parent = tween.parent, fullTargets = parent && parent.data === "nested" ? parent.vars.targets : targets, autoOverwrite = tween._overwrite === "auto" && !_suppressOverwrites, tl = tween.timeline, reverseEase = vars.easeReverse || yoyoEase, cleanVars, i, p, pt, target, hasPriority, gsData, harness, plugin, ptLookup, index, harnessVars, overwritten;
    tl && (!keyframes || !ease) && (ease = "none");
    tween._ease = _parseEase(ease, _defaults.ease);
    tween._rEase = reverseEase && (_parseEase(reverseEase) || tween._ease);
    tween._from = !tl && !!vars.runBackwards;
    if (tween._from) tween.ratio = 1;
    if (!tl || keyframes && !vars.stagger) {
      harness = targets[0] ? _getCache(targets[0]).harness : 0;
      harnessVars = harness && vars[harness.prop];
      cleanVars = _copyExcluding(vars, _reservedProps);
      if (prevStartAt) {
        prevStartAt._zTime < 0 && prevStartAt.progress(1);
        time < 0 && runBackwards && immediateRender && !autoRevert ? prevStartAt.render(-1, true) : prevStartAt.revert(runBackwards && dur ? _revertConfigNoKill : _startAtRevertConfig);
        prevStartAt._lazy = 0;
      }
      if (startAt) {
        _removeFromParent(tween._startAt = Tween.set(targets, _setDefaults({
          data: "isStart",
          overwrite: false,
          parent,
          immediateRender: true,
          lazy: !prevStartAt && _isNotFalse(lazy),
          startAt: null,
          delay: 0,
          onUpdate: onUpdate && function() {
            return _callback(tween, "onUpdate");
          },
          stagger: 0
        }, startAt)));
        tween._startAt._dp = 0;
        tween._startAt._sat = tween;
        time < 0 && (_reverting || !immediateRender && !autoRevert) && tween._startAt.revert(_revertConfigNoKill);
        if (immediateRender) {
          if (dur && time <= 0 && tTime <= 0) {
            time && (tween._zTime = time);
            return;
          }
        }
      } else if (runBackwards && dur) {
        if (!prevStartAt) {
          time && (immediateRender = false);
          p = _setDefaults({
            overwrite: false,
            data: "isFromStart",
            //we tag the tween with as "isFromStart" so that if [inside a plugin] we need to only do something at the very END of a tween, we have a way of identifying this tween as merely the one that's setting the beginning values for a "from()" tween. For example, clearProps in CSSPlugin should only get applied at the very END of a tween and without this tag, from(...{height:100, clearProps:"height", delay:1}) would wipe the height at the beginning of the tween and after 1 second, it'd kick back in.
            lazy: immediateRender && !prevStartAt && _isNotFalse(lazy),
            immediateRender,
            //zero-duration tweens render immediately by default, but if we're not specifically instructed to render this tween immediately, we should skip this and merely _init() to record the starting values (rendering them immediately would push them to completion which is wasteful in that case - we'd have to render(-1) immediately after)
            stagger: 0,
            parent
            //ensures that nested tweens that had a stagger are handled properly, like gsap.from(".class", {y: gsap.utils.wrap([-100,100]), stagger: 0.5})
          }, cleanVars);
          harnessVars && (p[harness.prop] = harnessVars);
          _removeFromParent(tween._startAt = Tween.set(targets, p));
          tween._startAt._dp = 0;
          tween._startAt._sat = tween;
          time < 0 && (_reverting ? tween._startAt.revert(_revertConfigNoKill) : tween._startAt.render(-1, true));
          tween._zTime = time;
          if (!immediateRender) {
            _initTween2(tween._startAt, _tinyNum, _tinyNum);
          } else if (!time) {
            return;
          }
        }
      }
      tween._pt = tween._ptCache = 0;
      lazy = dur && _isNotFalse(lazy) || lazy && !dur;
      for (i = 0; i < targets.length; i++) {
        target = targets[i];
        gsData = target._gsap || _harness(targets)[i]._gsap;
        tween._ptLookup[i] = ptLookup = {};
        _lazyLookup[gsData.id] && _lazyTweens.length && _lazyRender();
        index = fullTargets === targets ? i : fullTargets.indexOf(target);
        if (harness && (plugin = new harness()).init(target, harnessVars || cleanVars, tween, index, fullTargets) !== false) {
          tween._pt = pt = new PropTween(tween._pt, target, plugin.name, 0, 1, plugin.render, plugin, 0, plugin.priority);
          plugin._props.forEach(function(name) {
            ptLookup[name] = pt;
          });
          plugin.priority && (hasPriority = 1);
        }
        if (!harness || harnessVars) {
          for (p in cleanVars) {
            if (_plugins[p] && (plugin = _checkPlugin(p, cleanVars, tween, index, target, fullTargets))) {
              plugin.priority && (hasPriority = 1);
            } else {
              ptLookup[p] = pt = _addPropTween.call(tween, target, p, "get", cleanVars[p], index, fullTargets, 0, vars.stringFilter);
            }
          }
        }
        tween._op && tween._op[i] && tween.kill(target, tween._op[i]);
        if (autoOverwrite && tween._pt) {
          _overwritingTween = tween;
          _globalTimeline.killTweensOf(target, ptLookup, tween.globalTime(time));
          overwritten = !tween.parent;
          _overwritingTween = 0;
        }
        tween._pt && lazy && (_lazyLookup[gsData.id] = 1);
      }
      hasPriority && _sortPropTweensByPriority(tween);
      tween._onInit && tween._onInit(tween);
    }
    tween._onUpdate = onUpdate;
    tween._initted = (!tween._op || tween._pt) && !overwritten;
    keyframes && time <= 0 && tl.render(_bigNum, true, true);
  };
  var _updatePropTweens = function _updatePropTweens2(tween, property, value, start, startIsRelative, ratio, time, skipRecursion) {
    var ptCache = (tween._pt && tween._ptCache || (tween._ptCache = {}))[property], pt, rootPT, lookup, i;
    if (!ptCache) {
      ptCache = tween._ptCache[property] = [];
      lookup = tween._ptLookup;
      i = tween._targets.length;
      while (i--) {
        pt = lookup[i][property];
        if (pt && pt.d && pt.d._pt) {
          pt = pt.d._pt;
          while (pt && pt.p !== property && pt.fp !== property) {
            pt = pt._next;
          }
        }
        if (!pt) {
          _forceAllPropTweens = 1;
          tween.vars[property] = "+=0";
          _initTween(tween, time);
          _forceAllPropTweens = 0;
          return skipRecursion ? _warn(property + " not eligible for reset. Try splitting into individual properties") : 1;
        }
        ptCache.push(pt);
      }
    }
    i = ptCache.length;
    while (i--) {
      rootPT = ptCache[i];
      pt = rootPT._pt || rootPT;
      pt.s = (start || start === 0) && !startIsRelative ? start : pt.s + (start || 0) + ratio * pt.c;
      pt.c = value - pt.s;
      rootPT.e && (rootPT.e = _round(value) + getUnit(rootPT.e));
      rootPT.b && (rootPT.b = pt.s + getUnit(rootPT.b));
    }
  };
  var _addAliasesToVars = function _addAliasesToVars2(targets, vars) {
    var harness = targets[0] ? _getCache(targets[0]).harness : 0, propertyAliases = harness && harness.aliases, copy, p, i, aliases;
    if (!propertyAliases) {
      return vars;
    }
    copy = _merge({}, vars);
    for (p in propertyAliases) {
      if (p in copy) {
        aliases = propertyAliases[p].split(",");
        i = aliases.length;
        while (i--) {
          copy[aliases[i]] = copy[p];
        }
      }
    }
    return copy;
  };
  var _parseKeyframe = function _parseKeyframe2(prop, obj, allProps, easeEach) {
    var ease = obj.ease || easeEach || "power1.inOut", p, a;
    if (_isArray(obj)) {
      a = allProps[prop] || (allProps[prop] = []);
      obj.forEach(function(value, i) {
        return a.push({
          t: i / (obj.length - 1) * 100,
          v: value,
          e: ease
        });
      });
    } else {
      for (p in obj) {
        a = allProps[p] || (allProps[p] = []);
        p === "ease" || a.push({
          t: parseFloat(prop),
          v: obj[p],
          e: ease
        });
      }
    }
  };
  var _parseFuncOrString = function _parseFuncOrString2(value, tween, i, target, targets) {
    return _isFunction(value) ? value.call(tween, i, target, targets) : _isString(value) && ~value.indexOf("random(") ? _replaceRandom(value) : value;
  };
  var _staggerTweenProps = _callbackNames + "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert";
  var _staggerPropsToSkip = {};
  _forEachName(_staggerTweenProps + ",id,stagger,delay,duration,paused,scrollTrigger", function(name) {
    return _staggerPropsToSkip[name] = 1;
  });
  _staggerTweenProps = _staggerTweenProps.split(",");
  var Tween = /* @__PURE__ */ (function(_Animation2) {
    _inheritsLoose(Tween2, _Animation2);
    function Tween2(targets, vars, position, skipInherit) {
      var _this3;
      if (typeof vars === "number") {
        position.duration = vars;
        vars = position;
        position = null;
      }
      _this3 = _Animation2.call(this, skipInherit ? vars : _inheritDefaults(vars)) || this;
      var _this3$vars = _this3.vars, duration = _this3$vars.duration, delay = _this3$vars.delay, immediateRender = _this3$vars.immediateRender, stagger = _this3$vars.stagger, overwrite = _this3$vars.overwrite, keyframes = _this3$vars.keyframes, defaults2 = _this3$vars.defaults, scrollTrigger = _this3$vars.scrollTrigger, parent = vars.parent || _globalTimeline, parsedTargets = (_isArray(targets) || _isTypedArray(targets) ? _isNumber(targets[0]) : "length" in vars) ? [targets] : toArray(targets), tl, i, copy, l, p, curTarget, staggerFunc, staggerVarsToMerge;
      _this3._targets = parsedTargets.length ? _harness(parsedTargets) : _warn("GSAP target " + targets + " not found. https://gsap.com", !_config.nullTargetWarn) || [];
      _this3._ptLookup = [];
      _this3._overwrite = overwrite;
      if (keyframes || stagger || _isFuncOrString(duration) || _isFuncOrString(delay)) {
        vars = _this3.vars;
        var easeReverse = vars.easeReverse || vars.yoyoEase;
        tl = _this3.timeline = new Timeline({
          data: "nested",
          defaults: defaults2 || {},
          targets: parent && parent.data === "nested" ? parent.vars.targets : parsedTargets
        });
        tl.kill();
        tl.parent = tl._dp = _assertThisInitialized(_this3);
        tl._start = 0;
        if (stagger || _isFuncOrString(duration) || _isFuncOrString(delay)) {
          l = parsedTargets.length;
          staggerFunc = stagger && distribute(stagger);
          if (_isObject(stagger)) {
            for (p in stagger) {
              if (~_staggerTweenProps.indexOf(p)) {
                staggerVarsToMerge || (staggerVarsToMerge = {});
                staggerVarsToMerge[p] = stagger[p];
              }
            }
          }
          for (i = 0; i < l; i++) {
            copy = _copyExcluding(vars, _staggerPropsToSkip);
            copy.stagger = 0;
            easeReverse && (copy.easeReverse = easeReverse);
            staggerVarsToMerge && _merge(copy, staggerVarsToMerge);
            curTarget = parsedTargets[i];
            copy.duration = +_parseFuncOrString(duration, _assertThisInitialized(_this3), i, curTarget, parsedTargets);
            copy.delay = (+_parseFuncOrString(delay, _assertThisInitialized(_this3), i, curTarget, parsedTargets) || 0) - _this3._delay;
            if (!stagger && l === 1 && copy.delay) {
              _this3._delay = delay = copy.delay;
              _this3._start += delay;
              copy.delay = 0;
            }
            tl.to(curTarget, copy, staggerFunc ? staggerFunc(i, curTarget, parsedTargets) : 0);
            tl._ease = _easeMap.none;
          }
          tl.duration() ? duration = delay = 0 : _this3.timeline = 0;
        } else if (keyframes) {
          _inheritDefaults(_setDefaults(tl.vars.defaults, {
            ease: "none"
          }));
          tl._ease = _parseEase(keyframes.ease || vars.ease || "none");
          var time = 0, a, kf, v;
          if (_isArray(keyframes)) {
            keyframes.forEach(function(frame) {
              return tl.to(parsedTargets, frame, ">");
            });
            tl.duration();
          } else {
            copy = {};
            for (p in keyframes) {
              p === "ease" || p === "easeEach" || _parseKeyframe(p, keyframes[p], copy, keyframes.easeEach);
            }
            for (p in copy) {
              a = copy[p].sort(function(a2, b) {
                return a2.t - b.t;
              });
              time = 0;
              for (i = 0; i < a.length; i++) {
                kf = a[i];
                v = {
                  ease: kf.e,
                  duration: (kf.t - (i ? a[i - 1].t : 0)) / 100 * duration
                };
                v[p] = kf.v;
                tl.to(parsedTargets, v, time);
                time += v.duration;
              }
            }
            tl.duration() < duration && tl.to({}, {
              duration: duration - tl.duration()
            });
          }
        }
        duration || _this3.duration(duration = tl.duration());
      } else {
        _this3.timeline = 0;
      }
      if (overwrite === true && !_suppressOverwrites) {
        _overwritingTween = _assertThisInitialized(_this3);
        _globalTimeline.killTweensOf(parsedTargets);
        _overwritingTween = 0;
      }
      _addToTimeline(parent, _assertThisInitialized(_this3), position);
      vars.reversed && _this3.reverse();
      vars.paused && _this3.paused(true);
      if (immediateRender || !duration && !keyframes && _this3._start === _roundPrecise(parent._time) && _isNotFalse(immediateRender) && _hasNoPausedAncestors(_assertThisInitialized(_this3)) && parent.data !== "nested") {
        _this3._tTime = -_tinyNum;
        _this3.render(Math.max(0, -delay) || 0);
      }
      scrollTrigger && _scrollTrigger(_assertThisInitialized(_this3), scrollTrigger);
      return _this3;
    }
    var _proto3 = Tween2.prototype;
    _proto3.render = function render3(totalTime, suppressEvents, force) {
      var prevTime = this._time, tDur = this._tDur, dur = this._dur, isNegative = totalTime < 0, tTime = totalTime > tDur - _tinyNum && !isNegative ? tDur : totalTime < _tinyNum ? 0 : totalTime, time, pt, iteration, cycleDuration, prevIteration, isYoyo, ratio, timeline2;
      if (!dur) {
        _renderZeroDurationTween(this, totalTime, suppressEvents, force);
      } else if (tTime !== this._tTime || !totalTime || force || !this._initted && this._tTime || this._startAt && this._zTime < 0 !== isNegative || this._lazy) {
        time = tTime;
        timeline2 = this.timeline;
        if (this._repeat) {
          cycleDuration = dur + this._rDelay;
          if (this._repeat < -1 && isNegative) {
            return this.totalTime(cycleDuration * 100 + totalTime, suppressEvents, force);
          }
          time = _roundPrecise(tTime % cycleDuration);
          if (tTime === tDur) {
            iteration = this._repeat;
            time = dur;
          } else {
            prevIteration = _roundPrecise(tTime / cycleDuration);
            iteration = ~~prevIteration;
            if (iteration && iteration === prevIteration) {
              time = dur;
              iteration--;
            } else if (time > dur) {
              time = dur;
            }
          }
          isYoyo = this._yoyo && iteration & 1;
          if (isYoyo) time = dur - time;
          prevIteration = _animationCycle(this._tTime, cycleDuration);
          if (time === prevTime && !force && this._initted && iteration === prevIteration) {
            this._tTime = tTime;
            return this;
          }
          if (iteration !== prevIteration) {
            if (this.vars.repeatRefresh && !isYoyo && !this._lock && time !== cycleDuration && this._initted) {
              this._lock = force = 1;
              this.render(_roundPrecise(cycleDuration * iteration), true).invalidate()._lock = 0;
            }
          }
        }
        if (!this._initted) {
          if (_attemptInitTween(this, isNegative ? totalTime : time, force, suppressEvents, tTime)) {
            this._tTime = 0;
            return this;
          }
          if (prevTime !== this._time && !(force && this.vars.repeatRefresh && iteration !== prevIteration)) {
            return this;
          }
          if (dur !== this._dur) {
            return this.render(totalTime, suppressEvents, force);
          }
        }
        if (this._rEase) {
          var inv = time < prevTime;
          if (inv !== this._inv) {
            var segDur = inv ? prevTime : dur - prevTime;
            this._inv = inv;
            if (this._from) this.ratio = 1 - this.ratio;
            this._invRatio = this.ratio;
            this._invTime = prevTime;
            this._invRecip = segDur ? (inv ? -1 : 1) / segDur : 0;
            this._invScale = inv ? -this.ratio : 1 - this.ratio;
            this._invEase = inv ? this._rEase : this._ease;
          }
          this.ratio = ratio = this._invRatio + this._invScale * this._invEase((time - this._invTime) * this._invRecip);
        } else {
          this.ratio = ratio = this._ease(time / dur);
        }
        if (this._from) this.ratio = ratio = 1 - ratio;
        this._tTime = tTime;
        this._time = time;
        if (!this._act && this._ts) {
          this._act = 1;
          this._lazy = 0;
        }
        if (!prevTime && tTime && !suppressEvents && !prevIteration) {
          _callback(this, "onStart");
          if (this._tTime !== tTime) {
            return this;
          }
        }
        pt = this._pt;
        while (pt) {
          pt.r(ratio, pt.d);
          pt = pt._next;
        }
        timeline2 && timeline2.render(totalTime < 0 ? totalTime : timeline2._dur * timeline2._ease(time / this._dur), suppressEvents, force) || this._startAt && (this._zTime = totalTime);
        if (this._onUpdate && !suppressEvents) {
          isNegative && _rewindStartAt(this, totalTime, suppressEvents, force);
          _callback(this, "onUpdate");
        }
        this._repeat && iteration !== prevIteration && this.vars.onRepeat && !suppressEvents && this.parent && _callback(this, "onRepeat");
        if ((tTime === this._tDur || !tTime) && this._tTime === tTime) {
          isNegative && !this._onUpdate && _rewindStartAt(this, totalTime, true, true);
          (totalTime || !dur) && (tTime === this._tDur && this._ts > 0 || !tTime && this._ts < 0) && _removeFromParent(this, 1);
          if (!suppressEvents && !(isNegative && !prevTime) && (tTime || prevTime || isYoyo)) {
            _callback(this, tTime === tDur ? "onComplete" : "onReverseComplete", true);
            this._prom && !(tTime < tDur && this.timeScale() > 0) && this._prom();
          }
        }
      }
      return this;
    };
    _proto3.targets = function targets() {
      return this._targets;
    };
    _proto3.invalidate = function invalidate(soft) {
      (!soft || !this.vars.runBackwards) && (this._startAt = 0);
      this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0;
      this._ptLookup = [];
      this.timeline && this.timeline.invalidate(soft);
      return _Animation2.prototype.invalidate.call(this, soft);
    };
    _proto3.resetTo = function resetTo(property, value, start, startIsRelative, skipRecursion) {
      _tickerActive || _ticker.wake();
      this._ts || this.play();
      var time = Math.min(this._dur, (this._dp._time - this._start) * this._ts), ratio;
      this._initted || _initTween(this, time);
      ratio = this._ease(time / this._dur);
      if (_updatePropTweens(this, property, value, start, startIsRelative, ratio, time, skipRecursion)) {
        return this.resetTo(property, value, start, startIsRelative, 1);
      }
      _alignPlayhead(this, 0);
      this.parent || _addLinkedListItem(this._dp, this, "_first", "_last", this._dp._sort ? "_start" : 0);
      return this.render(0);
    };
    _proto3.kill = function kill(targets, vars) {
      if (vars === void 0) {
        vars = "all";
      }
      if (!targets && (!vars || vars === "all")) {
        this._lazy = this._pt = 0;
        this.parent ? _interrupt(this) : this.scrollTrigger && this.scrollTrigger.kill(!!_reverting);
        return this;
      }
      if (this.timeline) {
        var tDur = this.timeline.totalDuration();
        this.timeline.killTweensOf(targets, vars, _overwritingTween && _overwritingTween.vars.overwrite !== true)._first || _interrupt(this);
        this.parent && tDur !== this.timeline.totalDuration() && _setDuration(this, this._dur * this.timeline._tDur / tDur, 0, 1);
        return this;
      }
      var parsedTargets = this._targets, killingTargets = targets ? toArray(targets) : parsedTargets, propTweenLookup = this._ptLookup, firstPT = this._pt, overwrittenProps, curLookup, curOverwriteProps, props, p, pt, i;
      if ((!vars || vars === "all") && _arraysMatch(parsedTargets, killingTargets)) {
        vars === "all" && (this._pt = 0);
        return _interrupt(this);
      }
      overwrittenProps = this._op = this._op || [];
      if (vars !== "all") {
        if (_isString(vars)) {
          p = {};
          _forEachName(vars, function(name) {
            return p[name] = 1;
          });
          vars = p;
        }
        vars = _addAliasesToVars(parsedTargets, vars);
      }
      i = parsedTargets.length;
      while (i--) {
        if (~killingTargets.indexOf(parsedTargets[i])) {
          curLookup = propTweenLookup[i];
          if (vars === "all") {
            overwrittenProps[i] = vars;
            props = curLookup;
            curOverwriteProps = {};
          } else {
            curOverwriteProps = overwrittenProps[i] = overwrittenProps[i] || {};
            props = vars;
          }
          for (p in props) {
            pt = curLookup && curLookup[p];
            if (pt) {
              if (!("kill" in pt.d) || pt.d.kill(p) === true) {
                _removeLinkedListItem(this, pt, "_pt");
              }
              delete curLookup[p];
            }
            if (curOverwriteProps !== "all") {
              curOverwriteProps[p] = 1;
            }
          }
        }
      }
      this._initted && !this._pt && firstPT && _interrupt(this);
      return this;
    };
    Tween2.to = function to(targets, vars) {
      return new Tween2(targets, vars, arguments[2]);
    };
    Tween2.from = function from(targets, vars) {
      return _createTweenType(1, arguments);
    };
    Tween2.delayedCall = function delayedCall(delay, callback, params, scope) {
      return new Tween2(callback, 0, {
        immediateRender: false,
        lazy: false,
        overwrite: false,
        delay,
        onComplete: callback,
        onReverseComplete: callback,
        onCompleteParams: params,
        onReverseCompleteParams: params,
        callbackScope: scope
      });
    };
    Tween2.fromTo = function fromTo(targets, fromVars, toVars) {
      return _createTweenType(2, arguments);
    };
    Tween2.set = function set(targets, vars) {
      vars.duration = 0;
      vars.repeatDelay || (vars.repeat = 0);
      return new Tween2(targets, vars);
    };
    Tween2.killTweensOf = function killTweensOf(targets, props, onlyActive) {
      return _globalTimeline.killTweensOf(targets, props, onlyActive);
    };
    return Tween2;
  })(Animation);
  _setDefaults(Tween.prototype, {
    _targets: [],
    _lazy: 0,
    _startAt: 0,
    _op: 0,
    _onInit: 0
  });
  _forEachName("staggerTo,staggerFrom,staggerFromTo", function(name) {
    Tween[name] = function() {
      var tl = new Timeline(), params = _slice.call(arguments, 0);
      params.splice(name === "staggerFromTo" ? 5 : 4, 0, 0);
      return tl[name].apply(tl, params);
    };
  });
  var _setterPlain = function _setterPlain2(target, property, value) {
    return target[property] = value;
  };
  var _setterFunc = function _setterFunc2(target, property, value) {
    return target[property](value);
  };
  var _setterFuncWithParam = function _setterFuncWithParam2(target, property, value, data) {
    return target[property](data.fp, value);
  };
  var _setterAttribute = function _setterAttribute2(target, property, value) {
    return target.setAttribute(property, value);
  };
  var _getSetter = function _getSetter2(target, property) {
    return _isFunction(target[property]) ? _setterFunc : _isUndefined(target[property]) && target.setAttribute ? _setterAttribute : _setterPlain;
  };
  var _renderPlain = function _renderPlain2(ratio, data) {
    return data.set(data.t, data.p, Math.round((data.s + data.c * ratio) * 1e6) / 1e6, data);
  };
  var _renderBoolean = function _renderBoolean2(ratio, data) {
    return data.set(data.t, data.p, !!(data.s + data.c * ratio), data);
  };
  var _renderComplexString = function _renderComplexString2(ratio, data) {
    var pt = data._pt, s = "";
    if (!ratio && data.b) {
      s = data.b;
    } else if (ratio === 1 && data.e) {
      s = data.e;
    } else {
      while (pt) {
        s = pt.p + (pt.m ? pt.m(pt.s + pt.c * ratio) : Math.round((pt.s + pt.c * ratio) * 1e4) / 1e4) + s;
        pt = pt._next;
      }
      s += data.c;
    }
    data.set(data.t, data.p, s, data);
  };
  var _renderPropTweens = function _renderPropTweens2(ratio, data) {
    var pt = data._pt;
    while (pt) {
      pt.r(ratio, pt.d);
      pt = pt._next;
    }
  };
  var _addPluginModifier = function _addPluginModifier2(modifier, tween, target, property) {
    var pt = this._pt, next;
    while (pt) {
      next = pt._next;
      pt.p === property && pt.modifier(modifier, tween, target);
      pt = next;
    }
  };
  var _killPropTweensOf = function _killPropTweensOf2(property) {
    var pt = this._pt, hasNonDependentRemaining, next;
    while (pt) {
      next = pt._next;
      if (pt.p === property && !pt.op || pt.op === property) {
        _removeLinkedListItem(this, pt, "_pt");
      } else if (!pt.dep) {
        hasNonDependentRemaining = 1;
      }
      pt = next;
    }
    return !hasNonDependentRemaining;
  };
  var _setterWithModifier = function _setterWithModifier2(target, property, value, data) {
    data.mSet(target, property, data.m.call(data.tween, value, data.mt), data);
  };
  var _sortPropTweensByPriority = function _sortPropTweensByPriority2(parent) {
    var pt = parent._pt, next, pt2, first, last;
    while (pt) {
      next = pt._next;
      pt2 = first;
      while (pt2 && pt2.pr > pt.pr) {
        pt2 = pt2._next;
      }
      if (pt._prev = pt2 ? pt2._prev : last) {
        pt._prev._next = pt;
      } else {
        first = pt;
      }
      if (pt._next = pt2) {
        pt2._prev = pt;
      } else {
        last = pt;
      }
      pt = next;
    }
    parent._pt = first;
  };
  var PropTween = /* @__PURE__ */ (function() {
    function PropTween2(next, target, prop, start, change, renderer, data, setter, priority) {
      this.t = target;
      this.s = start;
      this.c = change;
      this.p = prop;
      this.r = renderer || _renderPlain;
      this.d = data || this;
      this.set = setter || _setterPlain;
      this.pr = priority || 0;
      this._next = next;
      if (next) {
        next._prev = this;
      }
    }
    var _proto4 = PropTween2.prototype;
    _proto4.modifier = function modifier(func, tween, target) {
      this.mSet = this.mSet || this.set;
      this.set = _setterWithModifier;
      this.m = func;
      this.mt = target;
      this.tween = tween;
    };
    return PropTween2;
  })();
  _forEachName(_callbackNames + "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse", function(name) {
    return _reservedProps[name] = 1;
  });
  _globals.TweenMax = _globals.TweenLite = Tween;
  _globals.TimelineLite = _globals.TimelineMax = Timeline;
  _globalTimeline = new Timeline({
    sortChildren: false,
    defaults: _defaults,
    autoRemoveChildren: true,
    id: "root",
    smoothChildTiming: true
  });
  _config.stringFilter = _colorStringFilter;
  var _media = [];
  var _listeners = {};
  var _emptyArray = [];
  var _lastMediaTime = 0;
  var _contextID = 0;
  var _dispatch = function _dispatch2(type) {
    return (_listeners[type] || _emptyArray).map(function(f) {
      return f();
    });
  };
  var _onMediaChange = function _onMediaChange2() {
    var time = Date.now(), matches = [];
    if (time - _lastMediaTime > 2) {
      _dispatch("matchMediaInit");
      _media.forEach(function(c) {
        var queries = c.queries, conditions = c.conditions, match, p, anyMatch, toggled;
        for (p in queries) {
          match = _win.matchMedia(queries[p]).matches;
          match && (anyMatch = 1);
          if (match !== conditions[p]) {
            conditions[p] = match;
            toggled = 1;
          }
        }
        if (toggled) {
          c.revert();
          anyMatch && matches.push(c);
        }
      });
      _dispatch("matchMediaRevert");
      matches.forEach(function(c) {
        return c.onMatch(c, function(func) {
          return c.add(null, func);
        });
      });
      _lastMediaTime = time;
      _dispatch("matchMedia");
    }
  };
  var Context = /* @__PURE__ */ (function() {
    function Context2(func, scope) {
      this.selector = scope && selector(scope);
      this.data = [];
      this._r = [];
      this.isReverted = false;
      this.id = _contextID++;
      func && this.add(func);
    }
    var _proto5 = Context2.prototype;
    _proto5.add = function add(name, func, scope) {
      if (_isFunction(name)) {
        scope = func;
        func = name;
        name = _isFunction;
      }
      var self = this, f = function f2() {
        var prev = _context, prevSelector = self.selector, result;
        prev && prev !== self && prev.data.push(self);
        scope && (self.selector = selector(scope));
        _context = self;
        result = func.apply(self, arguments);
        _isFunction(result) && self._r.push(result);
        _context = prev;
        self.selector = prevSelector;
        self.isReverted = false;
        return result;
      };
      self.last = f;
      return name === _isFunction ? f(self, function(func2) {
        return self.add(null, func2);
      }) : name ? self[name] = f : f;
    };
    _proto5.ignore = function ignore(func) {
      var prev = _context;
      _context = null;
      func(this);
      _context = prev;
    };
    _proto5.getTweens = function getTweens() {
      var a = [];
      this.data.forEach(function(e) {
        return e instanceof Context2 ? a.push.apply(a, e.getTweens()) : e instanceof Tween && !(e.parent && e.parent.data === "nested") && a.push(e);
      });
      return a;
    };
    _proto5.clear = function clear() {
      this._r.length = this.data.length = 0;
    };
    _proto5.kill = function kill(revert, matchMedia2) {
      var _this4 = this;
      if (revert) {
        (function() {
          var tweens = _this4.getTweens(), i2 = _this4.data.length, t;
          while (i2--) {
            t = _this4.data[i2];
            if (t.data === "isFlip") {
              t.revert();
              t.getChildren(true, true, false).forEach(function(tween) {
                return tweens.splice(tweens.indexOf(tween), 1);
              });
            }
          }
          tweens.map(function(t2) {
            return {
              g: t2._dur || t2._delay || t2._sat && !t2._sat.vars.immediateRender ? t2.globalTime(0) : -Infinity,
              t: t2
            };
          }).sort(function(a, b) {
            return b.g - a.g || -Infinity;
          }).forEach(function(o) {
            return o.t.revert(revert);
          });
          i2 = _this4.data.length;
          while (i2--) {
            t = _this4.data[i2];
            if (t instanceof Timeline) {
              if (t.data !== "nested") {
                t.scrollTrigger && t.scrollTrigger.revert();
                t.kill();
              }
            } else {
              !(t instanceof Tween) && t.revert && t.revert(revert);
            }
          }
          _this4._r.forEach(function(f) {
            return f(revert, _this4);
          });
          _this4.isReverted = true;
        })();
      } else {
        this.data.forEach(function(e) {
          return e.kill && e.kill();
        });
      }
      this.clear();
      if (matchMedia2) {
        var i = _media.length;
        while (i--) {
          _media[i].id === this.id && _media.splice(i, 1);
        }
        this._mqs && this._mqs.forEach(function(mq) {
          return mq.removeListener ? mq.removeListener(_onMediaChange) : mq.removeEventListener("change", _onMediaChange);
        });
        this._mqs = null;
      }
    };
    _proto5.revert = function revert(config3) {
      this.kill(config3 || {});
    };
    return Context2;
  })();
  var MatchMedia = /* @__PURE__ */ (function() {
    function MatchMedia2(scope) {
      this.contexts = [];
      this.scope = scope;
      _context && _context.data.push(this);
    }
    var _proto6 = MatchMedia2.prototype;
    _proto6.add = function add(conditions, func, scope) {
      _isObject(conditions) || (conditions = {
        matches: conditions
      });
      var context3 = new Context(0, scope || this.scope), cond = context3.conditions = {}, mq, p, active;
      _context && !context3.selector && (context3.selector = _context.selector);
      this.contexts.push(context3);
      func = context3.add("onMatch", func);
      context3.queries = conditions;
      for (p in conditions) {
        if (p === "all") {
          active = 1;
        } else {
          mq = _win.matchMedia(conditions[p]);
          if (mq) {
            _media.indexOf(context3) < 0 && _media.push(context3);
            (cond[p] = mq.matches) && (active = 1);
            mq.addListener ? mq.addListener(_onMediaChange) : mq.addEventListener("change", _onMediaChange);
            (context3._mqs || (context3._mqs = [])).push(mq);
          }
        }
      }
      active && func(context3, function(f) {
        return context3.add(null, f);
      });
      return this;
    };
    _proto6.revert = function revert(config3) {
      this.kill(config3 || {});
    };
    _proto6.kill = function kill(revert) {
      this.contexts.forEach(function(c) {
        return c.kill(revert, true);
      });
    };
    return MatchMedia2;
  })();
  var _gsap = {
    registerPlugin: function registerPlugin() {
      for (var _len2 = arguments.length, args = new Array(_len2), _key2 = 0; _key2 < _len2; _key2++) {
        args[_key2] = arguments[_key2];
      }
      args.forEach(function(config3) {
        return _createPlugin(config3);
      });
    },
    timeline: function timeline(vars) {
      return new Timeline(vars);
    },
    getTweensOf: function getTweensOf(targets, onlyActive) {
      return _globalTimeline.getTweensOf(targets, onlyActive);
    },
    getProperty: function getProperty(target, property, unit, uncache) {
      _isString(target) && (target = toArray(target)[0]);
      var getter = _getCache(target || {}).get, format = unit ? _passThrough : _numericIfPossible;
      unit === "native" && (unit = "");
      return !target ? target : !property ? function(property2, unit2, uncache2) {
        return format((_plugins[property2] && _plugins[property2].get || getter)(target, property2, unit2, uncache2));
      } : format((_plugins[property] && _plugins[property].get || getter)(target, property, unit, uncache));
    },
    quickSetter: function quickSetter(target, property, unit) {
      target = toArray(target);
      if (target.length > 1) {
        var setters = target.map(function(t) {
          return gsap.quickSetter(t, property, unit);
        }), l = setters.length;
        return function(value) {
          var i = l;
          while (i--) {
            setters[i](value);
          }
        };
      }
      target = target[0] || {};
      var Plugin = _plugins[property], cache = _getCache(target), p = cache.harness && (cache.harness.aliases || {})[property] || property, setter = Plugin ? function(value) {
        var p2 = new Plugin();
        _quickTween._pt = 0;
        p2.init(target, unit ? value + unit : value, _quickTween, 0, [target]);
        p2.render(1, p2);
        _quickTween._pt && _renderPropTweens(1, _quickTween);
      } : cache.set(target, p);
      return Plugin ? setter : function(value) {
        return setter(target, p, unit ? value + unit : value, cache, 1);
      };
    },
    quickTo: function quickTo(target, property, vars) {
      var _setDefaults22;
      var tween = gsap.to(target, _setDefaults((_setDefaults22 = {}, _setDefaults22[property] = "+=0.1", _setDefaults22.paused = true, _setDefaults22.stagger = 0, _setDefaults22), vars || {})), func = function func2(value, start, startIsRelative) {
        return tween.resetTo(property, value, start, startIsRelative);
      };
      func.tween = tween;
      return func;
    },
    isTweening: function isTweening(targets) {
      return _globalTimeline.getTweensOf(targets, true).length > 0;
    },
    defaults: function defaults(value) {
      value && value.ease && (value.ease = _parseEase(value.ease, _defaults.ease));
      return _mergeDeep(_defaults, value || {});
    },
    config: function config2(value) {
      return _mergeDeep(_config, value || {});
    },
    registerEffect: function registerEffect(_ref3) {
      var name = _ref3.name, effect = _ref3.effect, plugins = _ref3.plugins, defaults2 = _ref3.defaults, extendTimeline = _ref3.extendTimeline;
      (plugins || "").split(",").forEach(function(pluginName) {
        return pluginName && !_plugins[pluginName] && !_globals[pluginName] && _warn(name + " effect requires " + pluginName + " plugin.");
      });
      _effects[name] = function(targets, vars, tl) {
        return effect(toArray(targets), _setDefaults(vars || {}, defaults2), tl);
      };
      if (extendTimeline) {
        Timeline.prototype[name] = function(targets, vars, position) {
          return this.add(_effects[name](targets, _isObject(vars) ? vars : (position = vars) && {}, this), position);
        };
      }
    },
    registerEase: function registerEase(name, ease) {
      _easeMap[name] = _parseEase(ease);
    },
    parseEase: function parseEase(ease, defaultEase) {
      return arguments.length ? _parseEase(ease, defaultEase) : _easeMap;
    },
    getById: function getById(id) {
      return _globalTimeline.getById(id);
    },
    exportRoot: function exportRoot(vars, includeDelayedCalls) {
      if (vars === void 0) {
        vars = {};
      }
      var tl = new Timeline(vars), child, next;
      tl.smoothChildTiming = _isNotFalse(vars.smoothChildTiming);
      _globalTimeline.remove(tl);
      tl._dp = 0;
      tl._time = tl._tTime = _globalTimeline._time;
      child = _globalTimeline._first;
      while (child) {
        next = child._next;
        if (includeDelayedCalls || !(!child._dur && child instanceof Tween && child.vars.onComplete === child._targets[0])) {
          _addToTimeline(tl, child, child._start - child._delay);
        }
        child = next;
      }
      _addToTimeline(_globalTimeline, tl, 0);
      return tl;
    },
    context: function context(func, scope) {
      return func ? new Context(func, scope) : _context;
    },
    matchMedia: function matchMedia(scope) {
      return new MatchMedia(scope);
    },
    matchMediaRefresh: function matchMediaRefresh() {
      return _media.forEach(function(c) {
        var cond = c.conditions, found, p;
        for (p in cond) {
          if (cond[p]) {
            cond[p] = false;
            found = 1;
          }
        }
        found && c.revert();
      }) || _onMediaChange();
    },
    addEventListener: function addEventListener(type, callback) {
      var a = _listeners[type] || (_listeners[type] = []);
      ~a.indexOf(callback) || a.push(callback);
    },
    removeEventListener: function removeEventListener(type, callback) {
      var a = _listeners[type], i = a && a.indexOf(callback);
      i >= 0 && a.splice(i, 1);
    },
    utils: {
      wrap,
      wrapYoyo,
      distribute,
      random,
      snap,
      normalize,
      getUnit,
      clamp,
      splitColor,
      toArray,
      selector,
      mapRange,
      pipe,
      unitize,
      interpolate,
      shuffle
    },
    install: _install,
    effects: _effects,
    ticker: _ticker,
    updateRoot: Timeline.updateRoot,
    plugins: _plugins,
    globalTimeline: _globalTimeline,
    core: {
      PropTween,
      globals: _addGlobal,
      Tween,
      Timeline,
      Animation,
      getCache: _getCache,
      _removeLinkedListItem,
      reverting: function reverting() {
        return _reverting;
      },
      context: function context2(toAdd) {
        if (toAdd && _context) {
          _context.data.push(toAdd);
          toAdd._ctx = _context;
        }
        return _context;
      },
      suppressOverwrites: function suppressOverwrites(value) {
        return _suppressOverwrites = value;
      }
    }
  };
  _forEachName("to,from,fromTo,delayedCall,set,killTweensOf", function(name) {
    return _gsap[name] = Tween[name];
  });
  _ticker.add(Timeline.updateRoot);
  _quickTween = _gsap.to({}, {
    duration: 0
  });
  var _getPluginPropTween = function _getPluginPropTween2(plugin, prop) {
    var pt = plugin._pt;
    while (pt && pt.p !== prop && pt.op !== prop && pt.fp !== prop) {
      pt = pt._next;
    }
    return pt;
  };
  var _addModifiers = function _addModifiers2(tween, modifiers) {
    var targets = tween._targets, p, i, pt;
    for (p in modifiers) {
      i = targets.length;
      while (i--) {
        pt = tween._ptLookup[i][p];
        if (pt && (pt = pt.d)) {
          if (pt._pt) {
            pt = _getPluginPropTween(pt, p);
          }
          pt && pt.modifier && pt.modifier(modifiers[p], tween, targets[i], p);
        }
      }
    }
  };
  var _buildModifierPlugin = function _buildModifierPlugin2(name, modifier) {
    return {
      name,
      headless: 1,
      rawVars: 1,
      //don't pre-process function-based values or "random()" strings.
      init: function init4(target, vars, tween) {
        tween._onInit = function(tween2) {
          var temp, p;
          if (_isString(vars)) {
            temp = {};
            _forEachName(vars, function(name2) {
              return temp[name2] = 1;
            });
            vars = temp;
          }
          if (modifier) {
            temp = {};
            for (p in vars) {
              temp[p] = modifier(vars[p]);
            }
            vars = temp;
          }
          _addModifiers(tween2, vars);
        };
      }
    };
  };
  var gsap = _gsap.registerPlugin({
    name: "attr",
    init: function init(target, vars, tween, index, targets) {
      var p, pt, v;
      this.tween = tween;
      for (p in vars) {
        v = target.getAttribute(p) || "";
        pt = this.add(target, "setAttribute", (v || 0) + "", vars[p], index, targets, 0, 0, p);
        pt.op = p;
        pt.b = v;
        this._props.push(p);
      }
    },
    render: function render(ratio, data) {
      var pt = data._pt;
      while (pt) {
        _reverting ? pt.set(pt.t, pt.p, pt.b, pt) : pt.r(ratio, pt.d);
        pt = pt._next;
      }
    }
  }, {
    name: "endArray",
    headless: 1,
    init: function init2(target, value) {
      var i = value.length;
      while (i--) {
        this.add(target, i, target[i] || 0, value[i], 0, 0, 0, 0, 0, 1);
      }
    }
  }, _buildModifierPlugin("roundProps", _roundModifier), _buildModifierPlugin("modifiers"), _buildModifierPlugin("snap", snap)) || _gsap;
  Tween.version = Timeline.version = gsap.version = "3.15.1";
  _coreReady = 1;
  _windowExists() && _wake();
  var Power0 = _easeMap.Power0;
  var Power1 = _easeMap.Power1;
  var Power2 = _easeMap.Power2;
  var Power3 = _easeMap.Power3;
  var Power4 = _easeMap.Power4;
  var Linear = _easeMap.Linear;
  var Quad = _easeMap.Quad;
  var Cubic = _easeMap.Cubic;
  var Quart = _easeMap.Quart;
  var Quint = _easeMap.Quint;
  var Strong = _easeMap.Strong;
  var Elastic = _easeMap.Elastic;
  var Back = _easeMap.Back;
  var SteppedEase = _easeMap.SteppedEase;
  var Bounce = _easeMap.Bounce;
  var Sine = _easeMap.Sine;
  var Expo = _easeMap.Expo;
  var Circ = _easeMap.Circ;

  // node_modules/.pnpm/gsap@3.15.1/node_modules/gsap/CSSPlugin.js
  var _win2;
  var _doc2;
  var _docElement;
  var _pluginInitted;
  var _tempDiv;
  var _tempDivStyler;
  var _recentSetterPlugin;
  var _reverting2;
  var _windowExists3 = function _windowExists4() {
    return typeof window !== "undefined";
  };
  var _transformProps = {};
  var _RAD2DEG = 180 / Math.PI;
  var _DEG2RAD = Math.PI / 180;
  var _atan2 = Math.atan2;
  var _bigNum2 = 1e8;
  var _capsExp = /([A-Z])/g;
  var _horizontalExp = /(left|right|width|margin|padding|x)/i;
  var _complexExp = /[\s,\(]\S/;
  var _propertyAliases = {
    autoAlpha: "opacity,visibility",
    scale: "scaleX,scaleY",
    alpha: "opacity"
  };
  var _renderCSSProp = function _renderCSSProp2(ratio, data) {
    return data.set(data.t, data.p, Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u, data);
  };
  var _renderPropWithEnd = function _renderPropWithEnd2(ratio, data) {
    return data.set(data.t, data.p, ratio === 1 ? data.e : Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u, data);
  };
  var _renderCSSPropWithBeginning = function _renderCSSPropWithBeginning2(ratio, data) {
    return data.set(data.t, data.p, ratio ? Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u : data.b, data);
  };
  var _renderCSSPropWithBeginningAndEnd = function _renderCSSPropWithBeginningAndEnd2(ratio, data) {
    return data.set(data.t, data.p, ratio === 1 ? data.e : ratio ? Math.round((data.s + data.c * ratio) * 1e4) / 1e4 + data.u : data.b, data);
  };
  var _renderRoundedCSSProp = function _renderRoundedCSSProp2(ratio, data) {
    var value = data.s + data.c * ratio;
    data.set(data.t, data.p, ~~(value + (value < 0 ? -0.5 : 0.5)) + data.u, data);
  };
  var _renderNonTweeningValue = function _renderNonTweeningValue2(ratio, data) {
    return data.set(data.t, data.p, ratio ? data.e : data.b, data);
  };
  var _renderNonTweeningValueOnlyAtEnd = function _renderNonTweeningValueOnlyAtEnd2(ratio, data) {
    return data.set(data.t, data.p, ratio !== 1 ? data.b : data.e, data);
  };
  var _setterCSSStyle = function _setterCSSStyle2(target, property, value) {
    return target.style[property] = value;
  };
  var _setterCSSProp = function _setterCSSProp2(target, property, value) {
    return target.style.setProperty(property, value);
  };
  var _setterTransform = function _setterTransform2(target, property, value) {
    return target._gsap[property] = value;
  };
  var _setterScale = function _setterScale2(target, property, value) {
    return target._gsap.scaleX = target._gsap.scaleY = value;
  };
  var _setterScaleWithRender = function _setterScaleWithRender2(target, property, value, data, ratio) {
    var cache = target._gsap;
    cache.scaleX = cache.scaleY = value;
    cache.renderTransform(ratio, cache);
  };
  var _setterTransformWithRender = function _setterTransformWithRender2(target, property, value, data, ratio) {
    var cache = target._gsap;
    cache[property] = value;
    cache.renderTransform(ratio, cache);
  };
  var _transformProp = "transform";
  var _transformOriginProp = _transformProp + "Origin";
  var _saveStyle = function _saveStyle2(property, isNotCSS) {
    var _this = this;
    var target = this.target, style = target.style, cache = target._gsap;
    if (property in _transformProps && style) {
      this.tfm = this.tfm || {};
      if (property !== "transform") {
        property = _propertyAliases[property] || property;
        ~property.indexOf(",") ? property.split(",").forEach(function(a) {
          return _this.tfm[a] = _get(target, a);
        }) : this.tfm[property] = cache.x ? cache[property] : _get(target, property);
        property === _transformOriginProp && (this.tfm.zOrigin = cache.zOrigin);
      } else {
        return _propertyAliases.transform.split(",").forEach(function(p) {
          return _saveStyle2.call(_this, p, isNotCSS);
        });
      }
      if (this.props.indexOf(_transformProp) >= 0) {
        return;
      }
      if (cache.svg) {
        this.svgo = target.getAttribute("data-svg-origin");
        this.props.push(_transformOriginProp, isNotCSS, "");
      }
      property = _transformProp;
    }
    (style || isNotCSS) && this.props.push(property, isNotCSS, style[property]);
  };
  var _removeIndependentTransforms = function _removeIndependentTransforms2(style) {
    if (style.translate) {
      style.removeProperty("translate");
      style.removeProperty("scale");
      style.removeProperty("rotate");
    }
  };
  var _revertStyle = function _revertStyle2() {
    var props = this.props, target = this.target, style = target.style, cache = target._gsap, i, p;
    for (i = 0; i < props.length; i += 3) {
      if (!props[i + 1]) {
        props[i + 2] ? style[props[i]] = props[i + 2] : style.removeProperty(props[i].substr(0, 2) === "--" ? props[i] : props[i].replace(_capsExp, "-$1").toLowerCase());
      } else if (props[i + 1] === 2) {
        target[props[i]](props[i + 2]);
      } else {
        target[props[i]] = props[i + 2];
      }
    }
    if (this.tfm) {
      for (p in this.tfm) {
        cache[p] = this.tfm[p];
      }
      if (cache.svg) {
        cache.renderTransform();
        target.setAttribute("data-svg-origin", this.svgo || "");
      }
      i = _reverting2();
      if ((!i || !i.isStart) && !style[_transformProp]) {
        _removeIndependentTransforms(style);
        if (cache.zOrigin && style[_transformOriginProp]) {
          style[_transformOriginProp] += " " + cache.zOrigin + "px";
          cache.zOrigin = 0;
          cache.renderTransform();
        }
        cache.uncache = 1;
      }
    }
  };
  var _getStyleSaver = function _getStyleSaver2(target, properties) {
    var saver = {
      target,
      props: [],
      revert: _revertStyle,
      save: _saveStyle
    };
    target._gsap || gsap.core.getCache(target);
    properties && target.style && target.nodeType && properties.split(",").forEach(function(p) {
      return saver.save(p);
    });
    return saver;
  };
  var _supports3D;
  var _createElement = function _createElement2(type, ns) {
    var e = _doc2.createElementNS ? _doc2.createElementNS((ns || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"), type) : _doc2.createElement(type);
    return e && e.style ? e : _doc2.createElement(type);
  };
  var _getComputedProperty = function _getComputedProperty2(target, property, skipPrefixFallback) {
    var cs = getComputedStyle(target);
    return cs[property] || cs.getPropertyValue(property.replace(_capsExp, "-$1").toLowerCase()) || cs.getPropertyValue(property) || !skipPrefixFallback && _getComputedProperty2(target, _checkPropPrefix(property) || property, 1) || "";
  };
  var _prefixes = "O,Moz,ms,Ms,Webkit".split(",");
  var _checkPropPrefix = function _checkPropPrefix2(property, element, preferPrefix) {
    var e = element || _tempDiv, s = e.style, i = 5;
    if (property in s && !preferPrefix) {
      return property;
    }
    property = property.charAt(0).toUpperCase() + property.substr(1);
    while (i-- && !(_prefixes[i] + property in s)) {
    }
    return i < 0 ? null : (i === 3 ? "ms" : i >= 0 ? _prefixes[i] : "") + property;
  };
  var _initCore = function _initCore2() {
    if (_windowExists3() && window.document) {
      _win2 = window;
      _doc2 = _win2.document;
      _docElement = _doc2.documentElement;
      _tempDiv = _createElement("div") || {
        style: {}
      };
      _tempDivStyler = _createElement("div");
      _transformProp = _checkPropPrefix(_transformProp);
      _transformOriginProp = _transformProp + "Origin";
      _tempDiv.style.cssText = "border-width:0;line-height:0;position:absolute;padding:0";
      _supports3D = !!_checkPropPrefix("perspective");
      _reverting2 = gsap.core.reverting;
      _pluginInitted = 1;
    }
  };
  var _getReparentedCloneBBox = function _getReparentedCloneBBox2(target) {
    var owner = target.ownerSVGElement, svg = _createElement("svg", owner && owner.getAttribute("xmlns") || "http://www.w3.org/2000/svg"), clone = target.cloneNode(true), bbox;
    clone.style.display = "block";
    svg.appendChild(clone);
    _docElement.appendChild(svg);
    try {
      bbox = clone.getBBox();
    } catch (e) {
    }
    svg.removeChild(clone);
    _docElement.removeChild(svg);
    return bbox;
  };
  var _getAttributeFallbacks = function _getAttributeFallbacks2(target, attributesArray) {
    var i = attributesArray.length;
    while (i--) {
      if (target.hasAttribute(attributesArray[i])) {
        return target.getAttribute(attributesArray[i]);
      }
    }
  };
  var _getBBox = function _getBBox2(target) {
    var bounds, cloned;
    try {
      bounds = target.getBBox();
    } catch (error) {
      bounds = _getReparentedCloneBBox(target);
      cloned = 1;
    }
    bounds && (bounds.width || bounds.height) || cloned || (bounds = _getReparentedCloneBBox(target));
    return bounds && !bounds.width && !bounds.x && !bounds.y ? {
      x: +_getAttributeFallbacks(target, ["x", "cx", "x1"]) || 0,
      y: +_getAttributeFallbacks(target, ["y", "cy", "y1"]) || 0,
      width: 0,
      height: 0
    } : bounds;
  };
  var _isSVG = function _isSVG2(e) {
    return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && _getBBox(e));
  };
  var _removeProperty = function _removeProperty2(target, property) {
    if (property) {
      var style = target.style, first2Chars;
      if (property in _transformProps && property !== _transformOriginProp) {
        property = _transformProp;
      }
      if (style.removeProperty) {
        first2Chars = property.substr(0, 2);
        if (first2Chars === "ms" || property.substr(0, 6) === "webkit") {
          property = "-" + property;
        }
        style.removeProperty(first2Chars === "--" ? property : property.replace(_capsExp, "-$1").toLowerCase());
      } else {
        style.removeAttribute(property);
      }
    }
  };
  var _addNonTweeningPT = function _addNonTweeningPT2(plugin, target, property, beginning, end, onlySetAtEnd) {
    var pt = new PropTween(plugin._pt, target, property, 0, 1, onlySetAtEnd ? _renderNonTweeningValueOnlyAtEnd : _renderNonTweeningValue);
    plugin._pt = pt;
    pt.b = beginning;
    pt.e = end;
    plugin._props.push(property);
    return pt;
  };
  var _nonConvertibleUnits = {
    deg: 1,
    rad: 1,
    turn: 1
  };
  var _nonStandardLayouts = {
    grid: 1,
    flex: 1
  };
  var _convertToUnit = function _convertToUnit2(target, property, value, unit) {
    var curValue = parseFloat(value) || 0, curUnit = (value + "").trim().substr((curValue + "").length) || "px", style = _tempDiv.style, horizontal = _horizontalExp.test(property), isRootSVG = target.tagName.toLowerCase() === "svg", measureProperty = (isRootSVG ? "client" : "offset") + (horizontal ? "Width" : "Height"), amount = 100, toPixels = unit === "px", toPercent = unit === "%", px, parent, cache, isSVG;
    if (unit === curUnit || !curValue || _nonConvertibleUnits[unit] || _nonConvertibleUnits[curUnit]) {
      return curValue;
    }
    curUnit !== "px" && !toPixels && (curValue = _convertToUnit2(target, property, value, "px"));
    isSVG = target.getCTM && _isSVG(target);
    if ((toPercent || curUnit === "%") && (_transformProps[property] || ~property.indexOf("adius"))) {
      px = isSVG ? target.getBBox()[horizontal ? "width" : "height"] : target[measureProperty];
      return _round(toPercent ? curValue / px * amount : curValue / 100 * px);
    }
    style[horizontal ? "width" : "height"] = amount + (toPixels ? curUnit : unit);
    parent = unit !== "rem" && ~property.indexOf("adius") || unit === "em" && target.appendChild && !isRootSVG ? target : target.parentNode;
    if (isSVG) {
      parent = (target.ownerSVGElement || {}).parentNode;
    }
    if (!parent || parent === _doc2 || !parent.appendChild) {
      parent = _doc2.body;
    }
    cache = parent._gsap;
    if (cache && toPercent && cache.width && horizontal && cache.time === _ticker.time && !cache.uncache) {
      return _round(curValue / cache.width * amount);
    } else {
      if (toPercent && (property === "height" || property === "width")) {
        var v = target.style[property];
        target.style[property] = amount + unit;
        px = target[measureProperty];
        v ? target.style[property] = v : _removeProperty(target, property);
      } else {
        (toPercent || curUnit === "%") && !_nonStandardLayouts[_getComputedProperty(parent, "display")] && (style.position = _getComputedProperty(target, "position"));
        parent === target && (style.position = "static");
        parent.appendChild(_tempDiv);
        px = _tempDiv[measureProperty];
        parent.removeChild(_tempDiv);
        style.position = "absolute";
      }
      if (horizontal && toPercent) {
        cache = _getCache(parent);
        cache.time = _ticker.time;
        cache.width = parent[measureProperty];
      }
    }
    return _round(toPixels ? px * curValue / amount : px && curValue ? amount / px * curValue : 0);
  };
  var _get = function _get2(target, property, unit, uncache) {
    var value;
    _pluginInitted || _initCore();
    if (property in _propertyAliases && property !== "transform") {
      property = _propertyAliases[property];
      if (~property.indexOf(",")) {
        property = property.split(",")[0];
      }
    }
    if (_transformProps[property] && property !== "transform") {
      value = _parseTransform(target, uncache);
      value = property !== "transformOrigin" ? value[property] : value.svg ? value.origin : _firstTwoOnly(_getComputedProperty(target, _transformOriginProp)) + " " + value.zOrigin + "px";
    } else {
      value = target.style[property];
      if (!value || value === "auto" || uncache || ~(value + "").indexOf("calc(")) {
        value = _specialProps[property] && _specialProps[property](target, property, unit) || _getComputedProperty(target, property) || _getProperty(target, property) || (property === "opacity" ? 1 : 0);
      }
    }
    return unit && !~(value + "").trim().indexOf(" ") ? _convertToUnit(target, property, value, unit) + unit : value;
  };
  var _tweenComplexCSSString = function _tweenComplexCSSString2(target, prop, start, end) {
    if (!start || start === "none") {
      var p = _checkPropPrefix(prop, target, 1), s = p && _getComputedProperty(target, p, 1);
      if (s && s !== start) {
        prop = p;
        start = s;
      } else if (prop === "borderColor") {
        start = _getComputedProperty(target, "borderTopColor");
      }
    }
    var pt = new PropTween(this._pt, target.style, prop, 0, 1, _renderComplexString), index = 0, matchIndex = 0, a, result, startValues, startNum, color, startValue, endValue, endNum, chunk, endUnit, startUnit, endValues;
    pt.b = start;
    pt.e = end;
    start += "";
    end += "";
    if (end.substring(0, 6) === "var(--") {
      end = _getComputedProperty(target, end.substring(4, end.indexOf(")")));
    }
    if (end === "auto") {
      startValue = target.style[prop];
      target.style[prop] = end;
      end = _getComputedProperty(target, prop) || end;
      startValue ? target.style[prop] = startValue : _removeProperty(target, prop);
    }
    a = [start, end];
    _colorStringFilter(a);
    start = a[0];
    end = a[1];
    startValues = start.match(_numWithUnitExp) || [];
    endValues = end.match(_numWithUnitExp) || [];
    if (endValues.length) {
      while (result = _numWithUnitExp.exec(end)) {
        endValue = result[0];
        chunk = end.substring(index, result.index);
        if (color) {
          color = (color + 1) % 5;
        } else if (chunk.substr(-5) === "rgba(" || chunk.substr(-5) === "hsla(") {
          color = 1;
        }
        if (endValue !== (startValue = startValues[matchIndex++] || "")) {
          startNum = parseFloat(startValue) || 0;
          startUnit = startValue.substr((startNum + "").length);
          endValue.charAt(1) === "=" && (endValue = _parseRelative(startNum, endValue) + startUnit);
          endNum = parseFloat(endValue);
          endUnit = endValue.substr((endNum + "").length);
          index = _numWithUnitExp.lastIndex - endUnit.length;
          if (!endUnit) {
            endUnit = endUnit || _config.units[prop] || startUnit;
            if (index === end.length) {
              end += endUnit;
              pt.e += endUnit;
            }
          }
          if (startUnit !== endUnit) {
            startNum = _convertToUnit(target, prop, startValue, endUnit) || 0;
          }
          pt._pt = {
            _next: pt._pt,
            p: chunk || matchIndex === 1 ? chunk : ",",
            //note: SVG spec allows omission of comma/space when a negative sign is wedged between two numbers, like 2.5-5.3 instead of 2.5,-5.3 but when tweening, the negative value may switch to positive, so we insert the comma just in case.
            s: startNum,
            c: endNum - startNum,
            m: color && color < 4 || prop === "zIndex" ? Math.round : 0
          };
        }
      }
      pt.c = index < end.length ? end.substring(index, end.length) : "";
    } else {
      pt.r = prop === "display" && end === "none" ? _renderNonTweeningValueOnlyAtEnd : _renderNonTweeningValue;
    }
    _relExp.test(end) && (pt.e = 0);
    this._pt = pt;
    return pt;
  };
  var _keywordToPercent = {
    top: "0%",
    bottom: "100%",
    left: "0%",
    right: "100%",
    center: "50%"
  };
  var _convertKeywordsToPercentages = function _convertKeywordsToPercentages2(value) {
    var split = value.split(" "), x = split[0], y = split[1] || "50%";
    if (x === "top" || x === "bottom" || y === "left" || y === "right") {
      value = x;
      x = y;
      y = value;
    }
    split[0] = _keywordToPercent[x] || x;
    split[1] = _keywordToPercent[y] || y;
    return split.join(" ");
  };
  var _renderClearProps = function _renderClearProps2(ratio, data) {
    if (data.tween && data.tween._time === data.tween._dur) {
      var target = data.t, style = target.style, props = data.u, cache = target._gsap, prop, clearTransforms, i;
      if (props === "all" || props === true) {
        style.cssText = "";
        clearTransforms = 1;
      } else {
        props = props.split(",");
        i = props.length;
        while (--i > -1) {
          prop = props[i];
          if (_transformProps[prop]) {
            clearTransforms = 1;
            prop = prop === "transformOrigin" ? _transformOriginProp : _transformProp;
          }
          _removeProperty(target, prop);
        }
      }
      if (clearTransforms) {
        _removeProperty(target, _transformProp);
        if (cache) {
          cache.svg && target.removeAttribute("transform");
          style.scale = style.rotate = style.translate = "none";
          _parseTransform(target, 1);
          cache.uncache = 1;
          _removeIndependentTransforms(style);
        }
      }
    }
  };
  var _specialProps = {
    clearProps: function clearProps(plugin, target, property, endValue, tween) {
      if (tween.data !== "isFromStart") {
        var pt = plugin._pt = new PropTween(plugin._pt, target, property, 0, 0, _renderClearProps);
        pt.u = endValue;
        pt.pr = -10;
        pt.tween = tween;
        plugin._props.push(property);
        return 1;
      }
    }
    /* className feature (about 0.4kb gzipped).
    , className(plugin, target, property, endValue, tween) {
    	let _renderClassName = (ratio, data) => {
    			data.css.render(ratio, data.css);
    			if (!ratio || ratio === 1) {
    				let inline = data.rmv,
    					target = data.t,
    					p;
    				target.setAttribute("class", ratio ? data.e : data.b);
    				for (p in inline) {
    					_removeProperty(target, p);
    				}
    			}
    		},
    		_getAllStyles = (target) => {
    			let styles = {},
    				computed = getComputedStyle(target),
    				p;
    			for (p in computed) {
    				if (isNaN(p) && p !== "cssText" && p !== "length") {
    					styles[p] = computed[p];
    				}
    			}
    			_setDefaults(styles, _parseTransform(target, 1));
    			return styles;
    		},
    		startClassList = target.getAttribute("class"),
    		style = target.style,
    		cssText = style.cssText,
    		cache = target._gsap,
    		classPT = cache.classPT,
    		inlineToRemoveAtEnd = {},
    		data = {t:target, plugin:plugin, rmv:inlineToRemoveAtEnd, b:startClassList, e:(endValue.charAt(1) !== "=") ? endValue : startClassList.replace(new RegExp("(?:\\s|^)" + endValue.substr(2) + "(?![\\w-])"), "") + ((endValue.charAt(0) === "+") ? " " + endValue.substr(2) : "")},
    		changingVars = {},
    		startVars = _getAllStyles(target),
    		transformRelated = /(transform|perspective)/i,
    		endVars, p;
    	if (classPT) {
    		classPT.r(1, classPT.d);
    		_removeLinkedListItem(classPT.d.plugin, classPT, "_pt");
    	}
    	target.setAttribute("class", data.e);
    	endVars = _getAllStyles(target, true);
    	target.setAttribute("class", startClassList);
    	for (p in endVars) {
    		if (endVars[p] !== startVars[p] && !transformRelated.test(p)) {
    			changingVars[p] = endVars[p];
    			if (!style[p] && style[p] !== "0") {
    				inlineToRemoveAtEnd[p] = 1;
    			}
    		}
    	}
    	cache.classPT = plugin._pt = new PropTween(plugin._pt, target, "className", 0, 0, _renderClassName, data, 0, -11);
    	if (style.cssText !== cssText) { //only apply if things change. Otherwise, in cases like a background-image that's pulled dynamically, it could cause a refresh. See https://gsap.com/forums/topic/20368-possible-gsap-bug-switching-classnames-in-chrome/.
    		style.cssText = cssText; //we recorded cssText before we swapped classes and ran _getAllStyles() because in cases when a className tween is overwritten, we remove all the related tweening properties from that class change (otherwise class-specific stuff can't override properties we've directly set on the target's style object due to specificity).
    	}
    	_parseTransform(target, true); //to clear the caching of transforms
    	data.css = new gsap.plugins.css();
    	data.css.init(target, changingVars, tween);
    	plugin._props.push(...data.css._props);
    	return 1;
    }
    */
  };
  var _identity2DMatrix = [1, 0, 0, 1, 0, 0];
  var _rotationalProperties = {};
  var _isNullTransform = function _isNullTransform2(value) {
    return value === "matrix(1, 0, 0, 1, 0, 0)" || value === "none" || !value;
  };
  var _getComputedTransformMatrixAsArray = function _getComputedTransformMatrixAsArray2(target) {
    var matrixString = _getComputedProperty(target, _transformProp);
    return _isNullTransform(matrixString) ? _identity2DMatrix : matrixString.substr(7).match(_numExp).map(_round);
  };
  var _getMatrix = function _getMatrix2(target, force2D) {
    var cache = target._gsap || _getCache(target), style = target.style, matrix = _getComputedTransformMatrixAsArray(target), parent, nextSibling, temp, addedToDOM;
    if (cache.svg && target.getAttribute("transform")) {
      temp = target.transform.baseVal.consolidate().matrix;
      matrix = [temp.a, temp.b, temp.c, temp.d, temp.e, temp.f];
      return matrix.join(",") === "1,0,0,1,0,0" ? _identity2DMatrix : matrix;
    } else if (matrix === _identity2DMatrix && !target.offsetParent && target !== _docElement && !cache.svg) {
      temp = style.display;
      style.display = "block";
      parent = target.parentNode;
      if (!parent || !target.offsetParent && !target.getBoundingClientRect().width) {
        addedToDOM = 1;
        nextSibling = target.nextElementSibling;
        _docElement.appendChild(target);
      }
      matrix = _getComputedTransformMatrixAsArray(target);
      temp ? style.display = temp : _removeProperty(target, "display");
      if (addedToDOM) {
        nextSibling ? parent.insertBefore(target, nextSibling) : parent ? parent.appendChild(target) : _docElement.removeChild(target);
      }
    }
    return force2D && matrix.length > 6 ? [matrix[0], matrix[1], matrix[4], matrix[5], matrix[12], matrix[13]] : matrix;
  };
  var _applySVGOrigin = function _applySVGOrigin2(target, origin, originIsAbsolute, smooth, matrixArray, pluginToAddPropTweensTo) {
    var cache = target._gsap, matrix = matrixArray || _getMatrix(target, true), xOriginOld = cache.xOrigin || 0, yOriginOld = cache.yOrigin || 0, xOffsetOld = cache.xOffset || 0, yOffsetOld = cache.yOffset || 0, a = matrix[0], b = matrix[1], c = matrix[2], d = matrix[3], tx = matrix[4], ty = matrix[5], originSplit = origin.split(" "), xOrigin = parseFloat(originSplit[0]) || 0, yOrigin = parseFloat(originSplit[1]) || 0, bounds, determinant, x, y;
    if (!originIsAbsolute) {
      bounds = _getBBox(target);
      xOrigin = bounds.x + (~originSplit[0].indexOf("%") ? xOrigin / 100 * bounds.width : xOrigin);
      yOrigin = bounds.y + (~(originSplit[1] || originSplit[0]).indexOf("%") ? yOrigin / 100 * bounds.height : yOrigin);
    } else if (matrix !== _identity2DMatrix && (determinant = a * d - b * c)) {
      x = xOrigin * (d / determinant) + yOrigin * (-c / determinant) + (c * ty - d * tx) / determinant;
      y = xOrigin * (-b / determinant) + yOrigin * (a / determinant) - (a * ty - b * tx) / determinant;
      xOrigin = x;
      yOrigin = y;
    }
    if (smooth || smooth !== false && cache.smooth) {
      tx = xOrigin - xOriginOld;
      ty = yOrigin - yOriginOld;
      cache.xOffset = xOffsetOld + (tx * a + ty * c) - tx;
      cache.yOffset = yOffsetOld + (tx * b + ty * d) - ty;
    } else {
      cache.xOffset = cache.yOffset = 0;
    }
    cache.xOrigin = xOrigin;
    cache.yOrigin = yOrigin;
    cache.smooth = !!smooth;
    cache.origin = origin;
    cache.originIsAbsolute = !!originIsAbsolute;
    target.style[_transformOriginProp] = "0px 0px";
    if (pluginToAddPropTweensTo) {
      _addNonTweeningPT(pluginToAddPropTweensTo, cache, "xOrigin", xOriginOld, xOrigin);
      _addNonTweeningPT(pluginToAddPropTweensTo, cache, "yOrigin", yOriginOld, yOrigin);
      _addNonTweeningPT(pluginToAddPropTweensTo, cache, "xOffset", xOffsetOld, cache.xOffset);
      _addNonTweeningPT(pluginToAddPropTweensTo, cache, "yOffset", yOffsetOld, cache.yOffset);
    }
    target.setAttribute("data-svg-origin", xOrigin + " " + yOrigin);
  };
  var _parseTransform = function _parseTransform2(target, uncache) {
    var cache = target._gsap || new GSCache(target);
    if ("x" in cache && !uncache && !cache.uncache) {
      return cache;
    }
    var style = target.style, invertedScaleX = cache.scaleX < 0, px = "px", deg = "deg", cs = getComputedStyle(target), origin = _getComputedProperty(target, _transformOriginProp) || "0", x, y, z, scaleX, scaleY, rotation, rotationX, rotationY, skewX, skewY, perspective, xOrigin, yOrigin, matrix, angle, cos, sin, a, b, c, d, a12, a22, t1, t2, t3, a13, a23, a33, a42, a43, a32;
    x = y = z = rotation = rotationX = rotationY = skewX = skewY = perspective = 0;
    scaleX = scaleY = 1;
    cache.svg = !!(target.getCTM && _isSVG(target));
    if (cs.translate) {
      if (cs.translate !== "none" || cs.scale !== "none" || cs.rotate !== "none") {
        style[_transformProp] = (cs.translate !== "none" ? "translate3d(" + (cs.translate + " 0 0").split(" ").slice(0, 3).join(", ") + ") " : "") + (cs.rotate !== "none" ? "rotate(" + cs.rotate + ") " : "") + (cs.scale !== "none" ? "scale(" + cs.scale.split(" ").join(",") + ") " : "") + (cs[_transformProp] !== "none" ? cs[_transformProp] : "");
      }
      style.scale = style.rotate = style.translate = "none";
    }
    matrix = _getMatrix(target, cache.svg);
    if (cache.svg) {
      if (cache.uncache) {
        t2 = target.getBBox();
        origin = cache.xOrigin - t2.x + "px " + (cache.yOrigin - t2.y) + "px";
        t1 = "";
      } else {
        t1 = !uncache && target.getAttribute("data-svg-origin");
      }
      _applySVGOrigin(target, t1 || origin, !!t1 || cache.originIsAbsolute, cache.smooth !== false, matrix);
    }
    xOrigin = cache.xOrigin || 0;
    yOrigin = cache.yOrigin || 0;
    if (matrix !== _identity2DMatrix) {
      a = matrix[0];
      b = matrix[1];
      c = matrix[2];
      d = matrix[3];
      x = a12 = matrix[4];
      y = a22 = matrix[5];
      if (matrix.length === 6) {
        scaleX = Math.sqrt(a * a + b * b);
        scaleY = Math.sqrt(d * d + c * c);
        rotation = a || b ? _atan2(b, a) * _RAD2DEG : 0;
        skewX = c || d ? _atan2(c, d) * _RAD2DEG + rotation : 0;
        skewX && (scaleY *= Math.abs(Math.cos(skewX * _DEG2RAD)));
        if (cache.svg) {
          x -= xOrigin - (xOrigin * a + yOrigin * c);
          y -= yOrigin - (xOrigin * b + yOrigin * d);
        }
      } else {
        a32 = matrix[6];
        a42 = matrix[7];
        a13 = matrix[8];
        a23 = matrix[9];
        a33 = matrix[10];
        a43 = matrix[11];
        x = matrix[12];
        y = matrix[13];
        z = matrix[14];
        angle = _atan2(a32, a33);
        rotationX = angle * _RAD2DEG;
        if (angle) {
          cos = Math.cos(-angle);
          sin = Math.sin(-angle);
          t1 = a12 * cos + a13 * sin;
          t2 = a22 * cos + a23 * sin;
          t3 = a32 * cos + a33 * sin;
          a13 = a12 * -sin + a13 * cos;
          a23 = a22 * -sin + a23 * cos;
          a33 = a32 * -sin + a33 * cos;
          a43 = a42 * -sin + a43 * cos;
          a12 = t1;
          a22 = t2;
          a32 = t3;
        }
        angle = _atan2(-c, a33);
        rotationY = angle * _RAD2DEG;
        if (angle) {
          cos = Math.cos(-angle);
          sin = Math.sin(-angle);
          t1 = a * cos - a13 * sin;
          t2 = b * cos - a23 * sin;
          t3 = c * cos - a33 * sin;
          a43 = d * sin + a43 * cos;
          a = t1;
          b = t2;
          c = t3;
        }
        angle = _atan2(b, a);
        rotation = angle * _RAD2DEG;
        if (angle) {
          cos = Math.cos(angle);
          sin = Math.sin(angle);
          t1 = a * cos + b * sin;
          t2 = a12 * cos + a22 * sin;
          b = b * cos - a * sin;
          a22 = a22 * cos - a12 * sin;
          a = t1;
          a12 = t2;
        }
        if (rotationX && Math.abs(rotationX) + Math.abs(rotation) > 359.9) {
          rotationX = rotation = 0;
          rotationY = 180 - rotationY;
        }
        scaleX = _round(Math.sqrt(a * a + b * b + c * c));
        scaleY = _round(Math.sqrt(a22 * a22 + a32 * a32));
        angle = _atan2(a12, a22);
        skewX = Math.abs(angle) > 2e-4 ? angle * _RAD2DEG : 0;
        perspective = a43 ? 1 / (a43 < 0 ? -a43 : a43) : 0;
      }
      if (cache.svg) {
        t1 = target.getAttribute("transform");
        cache.forceCSS = target.setAttribute("transform", "") || !_isNullTransform(_getComputedProperty(target, _transformProp));
        t1 && target.setAttribute("transform", t1);
      }
    }
    if (Math.abs(skewX) > 90 && Math.abs(skewX) < 270) {
      if (invertedScaleX) {
        scaleX *= -1;
        skewX += rotation <= 0 ? 180 : -180;
        rotation += rotation <= 0 ? 180 : -180;
      } else {
        scaleY *= -1;
        skewX += skewX <= 0 ? 180 : -180;
      }
    }
    uncache = uncache || cache.uncache;
    cache.x = x - ((cache.xPercent = x && (!uncache && cache.xPercent || (Math.round(target.offsetWidth / 2) === Math.round(-x) ? -50 : 0))) ? target.offsetWidth * cache.xPercent / 100 : 0) + px;
    cache.y = y - ((cache.yPercent = y && (!uncache && cache.yPercent || (Math.round(target.offsetHeight / 2) === Math.round(-y) ? -50 : 0))) ? target.offsetHeight * cache.yPercent / 100 : 0) + px;
    cache.z = z + px;
    cache.scaleX = _round(scaleX);
    cache.scaleY = _round(scaleY);
    cache.rotation = _round(rotation) + deg;
    cache.rotationX = _round(rotationX) + deg;
    cache.rotationY = _round(rotationY) + deg;
    cache.skewX = skewX + deg;
    cache.skewY = skewY + deg;
    cache.transformPerspective = perspective + px;
    if (cache.zOrigin = parseFloat(origin.split(" ")[2]) || !uncache && cache.zOrigin || 0) {
      style[_transformOriginProp] = _firstTwoOnly(origin);
    }
    cache.xOffset = cache.yOffset = 0;
    cache.force3D = _config.force3D;
    cache.renderTransform = cache.svg ? _renderSVGTransforms : _supports3D ? _renderCSSTransforms : _renderNon3DTransforms;
    cache.uncache = 0;
    return cache;
  };
  var _firstTwoOnly = function _firstTwoOnly2(value) {
    return (value = value.split(" "))[0] + " " + value[1];
  };
  var _addPxTranslate = function _addPxTranslate2(target, start, value) {
    var unit = getUnit(start);
    return _round(parseFloat(start) + parseFloat(_convertToUnit(target, "x", value + "px", unit))) + unit;
  };
  var _renderNon3DTransforms = function _renderNon3DTransforms2(ratio, cache) {
    cache.z = "0px";
    cache.rotationY = cache.rotationX = "0deg";
    cache.force3D = 0;
    _renderCSSTransforms(ratio, cache);
  };
  var _zeroDeg = "0deg";
  var _zeroPx = "0px";
  var _endParenthesis = ") ";
  var _renderCSSTransforms = function _renderCSSTransforms2(ratio, cache) {
    var _ref = cache || this, xPercent = _ref.xPercent, yPercent = _ref.yPercent, x = _ref.x, y = _ref.y, z = _ref.z, rotation = _ref.rotation, rotationY = _ref.rotationY, rotationX = _ref.rotationX, skewX = _ref.skewX, skewY = _ref.skewY, scaleX = _ref.scaleX, scaleY = _ref.scaleY, transformPerspective = _ref.transformPerspective, force3D = _ref.force3D, target = _ref.target, zOrigin = _ref.zOrigin, transforms = "", use3D = force3D === "auto" && ratio && ratio !== 1 || force3D === true;
    if (zOrigin && (rotationX !== _zeroDeg || rotationY !== _zeroDeg)) {
      var angle = parseFloat(rotationY) * _DEG2RAD, a13 = Math.sin(angle), a33 = Math.cos(angle), cos;
      angle = parseFloat(rotationX) * _DEG2RAD;
      cos = Math.cos(angle);
      x = _addPxTranslate(target, x, a13 * cos * -zOrigin);
      y = _addPxTranslate(target, y, -Math.sin(angle) * -zOrigin);
      z = _addPxTranslate(target, z, a33 * cos * -zOrigin + zOrigin);
    }
    if (transformPerspective !== _zeroPx) {
      transforms += "perspective(" + transformPerspective + _endParenthesis;
    }
    if (xPercent || yPercent) {
      transforms += "translate(" + xPercent + "%, " + yPercent + "%) ";
    }
    if (use3D || x !== _zeroPx || y !== _zeroPx || z !== _zeroPx) {
      transforms += z !== _zeroPx || use3D ? "translate3d(" + x + ", " + y + ", " + z + ") " : "translate(" + x + ", " + y + _endParenthesis;
    }
    if (rotation !== _zeroDeg) {
      transforms += "rotate(" + rotation + _endParenthesis;
    }
    if (rotationY !== _zeroDeg) {
      transforms += "rotateY(" + rotationY + _endParenthesis;
    }
    if (rotationX !== _zeroDeg) {
      transforms += "rotateX(" + rotationX + _endParenthesis;
    }
    if (skewX !== _zeroDeg || skewY !== _zeroDeg) {
      transforms += "skew(" + skewX + ", " + skewY + _endParenthesis;
    }
    if (scaleX !== 1 || scaleY !== 1) {
      transforms += "scale(" + scaleX + ", " + scaleY + _endParenthesis;
    }
    target.style[_transformProp] = transforms || "translate(0, 0)";
  };
  var _renderSVGTransforms = function _renderSVGTransforms2(ratio, cache) {
    var _ref2 = cache || this, xPercent = _ref2.xPercent, yPercent = _ref2.yPercent, x = _ref2.x, y = _ref2.y, rotation = _ref2.rotation, skewX = _ref2.skewX, skewY = _ref2.skewY, scaleX = _ref2.scaleX, scaleY = _ref2.scaleY, target = _ref2.target, xOrigin = _ref2.xOrigin, yOrigin = _ref2.yOrigin, xOffset = _ref2.xOffset, yOffset = _ref2.yOffset, forceCSS = _ref2.forceCSS, tx = parseFloat(x), ty = parseFloat(y), a11, a21, a12, a22, temp;
    rotation = parseFloat(rotation);
    skewX = parseFloat(skewX);
    skewY = parseFloat(skewY);
    if (skewY) {
      skewY = parseFloat(skewY);
      skewX += skewY;
      rotation += skewY;
    }
    if (rotation || skewX) {
      rotation *= _DEG2RAD;
      skewX *= _DEG2RAD;
      a11 = Math.cos(rotation) * scaleX;
      a21 = Math.sin(rotation) * scaleX;
      a12 = Math.sin(rotation - skewX) * -scaleY;
      a22 = Math.cos(rotation - skewX) * scaleY;
      if (skewX) {
        skewY *= _DEG2RAD;
        temp = Math.tan(skewX - skewY);
        temp = Math.sqrt(1 + temp * temp);
        a12 *= temp;
        a22 *= temp;
        if (skewY) {
          temp = Math.tan(skewY);
          temp = Math.sqrt(1 + temp * temp);
          a11 *= temp;
          a21 *= temp;
        }
      }
      a11 = _round(a11);
      a21 = _round(a21);
      a12 = _round(a12);
      a22 = _round(a22);
    } else {
      a11 = scaleX;
      a22 = scaleY;
      a21 = a12 = 0;
    }
    if (tx && !~(x + "").indexOf("px") || ty && !~(y + "").indexOf("px")) {
      tx = _convertToUnit(target, "x", x, "px");
      ty = _convertToUnit(target, "y", y, "px");
    }
    if (xOrigin || yOrigin || xOffset || yOffset) {
      tx = _round(tx + xOrigin - (xOrigin * a11 + yOrigin * a12) + xOffset);
      ty = _round(ty + yOrigin - (xOrigin * a21 + yOrigin * a22) + yOffset);
    }
    if (xPercent || yPercent) {
      temp = target.getBBox();
      tx = _round(tx + xPercent / 100 * temp.width);
      ty = _round(ty + yPercent / 100 * temp.height);
    }
    temp = "matrix(" + a11 + "," + a21 + "," + a12 + "," + a22 + "," + tx + "," + ty + ")";
    target.setAttribute("transform", temp);
    forceCSS && (target.style[_transformProp] = temp);
  };
  var _addRotationalPropTween = function _addRotationalPropTween2(plugin, target, property, startNum, endValue) {
    var cap = 360, isString = _isString(endValue), endNum = parseFloat(endValue) * (isString && ~endValue.indexOf("rad") ? _RAD2DEG : 1), change = endNum - startNum, finalValue = startNum + change + "deg", direction, pt;
    if (isString) {
      direction = endValue.split("_")[1];
      if (direction === "short") {
        change %= cap;
        if (change !== change % (cap / 2)) {
          change += change < 0 ? cap : -cap;
        }
      }
      if (direction === "cw" && change < 0) {
        change = (change + cap * _bigNum2) % cap - ~~(change / cap) * cap;
      } else if (direction === "ccw" && change > 0) {
        change = (change - cap * _bigNum2) % cap - ~~(change / cap) * cap;
      }
    }
    plugin._pt = pt = new PropTween(plugin._pt, target, property, startNum, change, _renderPropWithEnd);
    pt.e = finalValue;
    pt.u = "deg";
    plugin._props.push(property);
    return pt;
  };
  var _assign = function _assign2(target, source) {
    for (var p in source) {
      target[p] = source[p];
    }
    return target;
  };
  var _addRawTransformPTs = function _addRawTransformPTs2(plugin, transforms, target) {
    var startCache = _assign({}, target._gsap), exclude = "perspective,force3D,transformOrigin,svgOrigin", style = target.style, endCache, p, startValue, endValue, startNum, endNum, startUnit, endUnit;
    if (startCache.svg) {
      startValue = target.getAttribute("transform");
      target.setAttribute("transform", "");
      style[_transformProp] = transforms;
      endCache = _parseTransform(target, 1);
      _removeProperty(target, _transformProp);
      target.setAttribute("transform", startValue);
    } else {
      startValue = getComputedStyle(target)[_transformProp];
      style[_transformProp] = transforms;
      endCache = _parseTransform(target, 1);
      style[_transformProp] = startValue;
    }
    for (p in _transformProps) {
      startValue = startCache[p];
      endValue = endCache[p];
      if (startValue !== endValue && exclude.indexOf(p) < 0) {
        startUnit = getUnit(startValue);
        endUnit = getUnit(endValue);
        startNum = startUnit !== endUnit ? _convertToUnit(target, p, startValue, endUnit) : parseFloat(startValue);
        endNum = parseFloat(endValue);
        plugin._pt = new PropTween(plugin._pt, endCache, p, startNum, endNum - startNum, _renderCSSProp);
        plugin._pt.u = endUnit || 0;
        plugin._props.push(p);
      }
    }
    _assign(endCache, startCache);
  };
  _forEachName("padding,margin,Width,Radius", function(name, index) {
    var t = "Top", r = "Right", b = "Bottom", l = "Left", props = (index < 3 ? [t, r, b, l] : [t + l, t + r, b + r, b + l]).map(function(side) {
      return index < 2 ? name + side : "border" + side + name;
    });
    _specialProps[index > 1 ? "border" + name : name] = function(plugin, target, property, endValue, tween) {
      var a, vars;
      if (arguments.length < 4) {
        a = props.map(function(prop) {
          return _get(plugin, prop, property);
        });
        vars = a.join(" ");
        return vars.split(a[0]).length === 5 ? a[0] : vars;
      }
      a = (endValue + "").split(" ");
      vars = {};
      props.forEach(function(prop, i) {
        return vars[prop] = a[i] = a[i] || a[(i - 1) / 2 | 0];
      });
      plugin.init(target, vars, tween);
    };
  });
  var CSSPlugin = {
    name: "css",
    register: _initCore,
    targetTest: function targetTest(target) {
      return target.style && target.nodeType;
    },
    init: function init3(target, vars, tween, index, targets) {
      var props = this._props, style = target.style, startAt = tween.vars.startAt, startValue, endValue, endNum, startNum, type, specialProp, p, startUnit, endUnit, relative, isTransformRelated, transformPropTween, cache, smooth, hasPriority, inlineProps, finalTransformValue;
      _pluginInitted || _initCore();
      this.styles = this.styles || _getStyleSaver(target);
      inlineProps = this.styles.props;
      this.tween = tween;
      for (p in vars) {
        if (p === "autoRound") {
          continue;
        }
        endValue = vars[p];
        if (_plugins[p] && _checkPlugin(p, vars, tween, index, target, targets)) {
          continue;
        }
        type = typeof endValue;
        specialProp = _specialProps[p];
        if (type === "function") {
          endValue = endValue.call(tween, index, target, targets);
          type = typeof endValue;
        }
        if (type === "string" && ~endValue.indexOf("random(")) {
          endValue = _replaceRandom(endValue);
        }
        if (specialProp) {
          specialProp(this, target, p, endValue, tween) && (hasPriority = 1);
        } else if (p.substr(0, 2) === "--") {
          startValue = (getComputedStyle(target).getPropertyValue(p) + "").trim();
          endValue += "";
          _colorExp.lastIndex = 0;
          if (!_colorExp.test(startValue)) {
            startUnit = getUnit(startValue);
            endUnit = getUnit(endValue);
            endUnit ? startUnit !== endUnit && (startValue = _convertToUnit(target, p, startValue, endUnit) + endUnit) : startUnit && (endValue += startUnit);
          }
          this.add(style, "setProperty", startValue, endValue, index, targets, 0, 0, p);
          props.push(p);
          inlineProps.push(p, 0, style[p]);
        } else if (type !== "undefined") {
          if (startAt && p in startAt) {
            startValue = typeof startAt[p] === "function" ? startAt[p].call(tween, index, target, targets) : startAt[p];
            _isString(startValue) && ~startValue.indexOf("random(") && (startValue = _replaceRandom(startValue));
            getUnit(startValue + "") || startValue === "auto" || (startValue += _config.units[p] || getUnit(_get(target, p)) || "");
            (startValue + "").charAt(1) === "=" && (startValue = _get(target, p));
          } else {
            startValue = _get(target, p);
          }
          startNum = parseFloat(startValue);
          relative = type === "string" && endValue.charAt(1) === "=" && endValue.substr(0, 2);
          relative && (endValue = endValue.substr(2));
          endNum = parseFloat(endValue);
          if (p in _propertyAliases) {
            if (p === "autoAlpha") {
              if (startNum === 1 && _get(target, "visibility") === "hidden" && endNum) {
                startNum = 0;
              }
              inlineProps.push("visibility", 0, style.visibility);
              _addNonTweeningPT(this, style, "visibility", startNum ? "inherit" : "hidden", endNum ? "inherit" : "hidden", !endNum);
            }
            if (p !== "scale" && p !== "transform") {
              p = _propertyAliases[p];
              ~p.indexOf(",") && (p = p.split(",")[0]);
            }
          }
          isTransformRelated = p in _transformProps;
          if (isTransformRelated) {
            this.styles.save(p);
            finalTransformValue = endValue;
            if (type === "string" && endValue.substring(0, 6) === "var(--") {
              endValue = _getComputedProperty(target, endValue.substring(4, endValue.indexOf(")")));
              if (endValue.substring(0, 5) === "calc(") {
                var origPerspective = target.style.perspective;
                target.style.perspective = endValue;
                endValue = _getComputedProperty(target, "perspective");
                origPerspective ? target.style.perspective = origPerspective : _removeProperty(target, "perspective");
              }
              endNum = parseFloat(endValue);
            }
            if (!transformPropTween) {
              cache = target._gsap;
              cache.renderTransform && !vars.parseTransform || _parseTransform(target, vars.parseTransform);
              smooth = vars.smoothOrigin !== false && cache.smooth;
              transformPropTween = this._pt = new PropTween(this._pt, style, _transformProp, 0, 1, cache.renderTransform, cache, 0, -1);
              transformPropTween.dep = 1;
            }
            if (p === "scale") {
              this._pt = new PropTween(this._pt, cache, "scaleY", cache.scaleY, (relative ? _parseRelative(cache.scaleY, relative + endNum) : endNum) - cache.scaleY || 0, _renderCSSProp);
              this._pt.u = 0;
              props.push("scaleY", p);
              p += "X";
            } else if (p === "transformOrigin") {
              inlineProps.push(_transformOriginProp, 0, style[_transformOriginProp]);
              endValue = _convertKeywordsToPercentages(endValue);
              if (cache.svg) {
                _applySVGOrigin(target, endValue, 0, smooth, 0, this);
              } else {
                endUnit = parseFloat(endValue.split(" ")[2]) || 0;
                endUnit !== cache.zOrigin && _addNonTweeningPT(this, cache, "zOrigin", cache.zOrigin, endUnit);
                _addNonTweeningPT(this, style, p, _firstTwoOnly(startValue), _firstTwoOnly(endValue));
              }
              continue;
            } else if (p === "svgOrigin") {
              _applySVGOrigin(target, endValue, 1, smooth, 0, this);
              continue;
            } else if (p in _rotationalProperties) {
              _addRotationalPropTween(this, cache, p, startNum, relative ? _parseRelative(startNum, relative + endValue) : endValue);
              continue;
            } else if (p === "smoothOrigin") {
              _addNonTweeningPT(this, cache, "smooth", cache.smooth, endValue);
              continue;
            } else if (p === "force3D") {
              cache[p] = endValue;
              continue;
            } else if (p === "transform") {
              _addRawTransformPTs(this, endValue, target);
              continue;
            }
          } else if (!(p in style)) {
            p = _checkPropPrefix(p) || p;
          }
          if (isTransformRelated || (endNum || endNum === 0) && (startNum || startNum === 0) && !_complexExp.test(endValue) && p in style) {
            startUnit = (startValue + "").substr((startNum + "").length);
            endNum || (endNum = 0);
            endUnit = getUnit(endValue) || (p in _config.units ? _config.units[p] : startUnit);
            startUnit !== endUnit && (startNum = _convertToUnit(target, p, startValue, endUnit));
            this._pt = new PropTween(this._pt, isTransformRelated ? cache : style, p, startNum, (relative ? _parseRelative(startNum, relative + endNum) : endNum) - startNum, !isTransformRelated && (endUnit === "px" || p === "zIndex") && vars.autoRound !== false ? _renderRoundedCSSProp : _renderCSSProp);
            this._pt.u = endUnit || 0;
            if (isTransformRelated && finalTransformValue !== endValue) {
              this._pt.b = startValue;
              this._pt.e = finalTransformValue;
              this._pt.r = _renderCSSPropWithBeginningAndEnd;
            } else if (startUnit !== endUnit && endUnit !== "%") {
              this._pt.b = startValue;
              this._pt.r = _renderCSSPropWithBeginning;
            }
          } else if (!(p in style)) {
            if (p in target) {
              this.add(target, p, startValue || target[p], relative ? relative + endValue : endValue, index, targets);
            } else if (p !== "parseTransform") {
              _missingPlugin(p, endValue);
              continue;
            }
          } else {
            _tweenComplexCSSString.call(this, target, p, startValue, relative ? relative + endValue : endValue);
          }
          isTransformRelated || (p in style ? inlineProps.push(p, 0, style[p]) : typeof target[p] === "function" ? inlineProps.push(p, 2, target[p]()) : inlineProps.push(p, 1, startValue || target[p]));
          props.push(p);
        }
      }
      hasPriority && _sortPropTweensByPriority(this);
    },
    render: function render2(ratio, data) {
      if (data.tween._time || !_reverting2()) {
        var pt = data._pt;
        while (pt) {
          pt.r(ratio, pt.d);
          pt = pt._next;
        }
      } else {
        data.styles.revert();
      }
    },
    get: _get,
    aliases: _propertyAliases,
    getSetter: function getSetter(target, property, plugin) {
      var p = _propertyAliases[property];
      p && p.indexOf(",") < 0 && (property = p);
      return property in _transformProps && property !== _transformOriginProp && (target._gsap.x || _get(target, "x")) ? plugin && _recentSetterPlugin === plugin ? property === "scale" ? _setterScale : _setterTransform : (_recentSetterPlugin = plugin || {}) && (property === "scale" ? _setterScaleWithRender : _setterTransformWithRender) : target.style && !_isUndefined(target.style[property]) ? _setterCSSStyle : ~property.indexOf("-") ? _setterCSSProp : _getSetter(target, property);
    },
    core: {
      _removeProperty,
      _getMatrix
    }
  };
  gsap.utils.checkPrefix = _checkPropPrefix;
  gsap.core.getStyleSaver = _getStyleSaver;
  (function(positionAndScale, rotation, others, aliases) {
    var all = _forEachName(positionAndScale + "," + rotation + "," + others, function(name) {
      _transformProps[name] = 1;
    });
    _forEachName(rotation, function(name) {
      _config.units[name] = "deg";
      _rotationalProperties[name] = 1;
    });
    _propertyAliases[all[13]] = positionAndScale + "," + rotation;
    _forEachName(aliases, function(name) {
      var split = name.split(":");
      _propertyAliases[split[1]] = all[split[0]];
    });
  })("x,y,z,scale,scaleX,scaleY,xPercent,yPercent", "rotation,rotationX,rotationY,skewX,skewY", "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective", "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");
  _forEachName("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective", function(name) {
    _config.units[name] = "px";
  });
  gsap.registerPlugin(CSSPlugin);

  // node_modules/.pnpm/gsap@3.15.1/node_modules/gsap/index.js
  var gsapWithCSS = gsap.registerPlugin(CSSPlugin) || gsap;
  var TweenMaxWithCSS = gsapWithCSS.core.Tween;

  // ../quarantine/low_depth/00_studio_showcases__akella__videoTransitions/js/app.js
  var currentTexture = 0;
  var timer = 0;
  var isRunning = 0;
  window.addEventListener("load", () => {
    const curtains = new Curtains({
      container: "canvas",
      alpha: true,
      pixelRatio: Math.min(1.5, window.devicePixelRatio)
      // limit pixel ratio for performance
    });
    const planeElements = [...document.getElementsByClassName("plane")];
    const navElements = [...document.getElementsByClassName("js-nav")];
    const duration = planeElements[0].getAttribute("data-duration") || 2;
    const params = {
      vertexShaderID: "vert",
      fragmentShaderID: "frag",
      uniforms: {
        transitionTimer: {
          name: "uTransitionTimer",
          type: "1f",
          value: 0
        },
        fadeIn: {
          name: "uFadeIn",
          type: "1f",
          value: 0
        },
        timer: {
          name: "uTimer",
          type: "1f",
          value: 0
        },
        to: {
          name: "uTo",
          type: "1f",
          value: 0
        },
        from: {
          name: "uFrom",
          type: "1f",
          value: 0
        }
      }
    };
    const multiTexturesPlane = new Plane(curtains, planeElements[0], params);
    multiTexturesPlane.onReady(() => {
      document.body.classList.add("curtains-ready");
      let length = multiTexturesPlane.videos.length;
      navElements.forEach((nav) => {
        nav.addEventListener("click", (event) => {
          let to = event.target.getAttribute("data-nav");
          if (isRunning || to == currentTexture) return;
          var elems = document.querySelectorAll(".frame__switch-item");
          [].forEach.call(elems, function(el) {
            el.classList.remove("frame__switch-item--current");
          });
          event.target.classList.add("frame__switch-item--current");
          isRunning = true;
          multiTexturesPlane.uniforms.to.value = to;
          let fake = { progress: 0 };
          gsapWithCSS.to(fake, {
            duration,
            progress: 1,
            ease: "power2.in",
            onStart: () => {
              multiTexturesPlane.videos[to].play();
              currentTexture = to;
            },
            onUpdate: () => {
              if (fake.progress === 1) {
                multiTexturesPlane.uniforms.from.value = to;
              }
              multiTexturesPlane.uniforms.transitionTimer.value = fake.progress;
            },
            onComplete: () => {
              multiTexturesPlane.uniforms.from.value = to;
              multiTexturesPlane.videos[(currentTexture + length - 1) % length].pause();
              multiTexturesPlane.videos[(currentTexture + length + 1) % length].pause();
              isRunning = false;
            }
          });
        });
      });
      document.getElementById("intro").addEventListener(
        "click",
        () => {
          gsapWithCSS.to("#intro", { duration: 0.1, autoAlpha: 0 });
          document.body.classList.add("video-started");
          gsapWithCSS.to(multiTexturesPlane.uniforms.fadeIn, {
            duration: 1,
            value: 1
          });
          multiTexturesPlane.playVideos();
          curtains.nextRender(() => {
            multiTexturesPlane.videos[1].pause();
            multiTexturesPlane.videos[2].pause();
          });
        },
        false
      );
    }).onRender(() => {
      timer += 1e-3;
      multiTexturesPlane.uniforms.timer.value = timer;
    });
  });
})();
/*! Bundled license information:

gsap/gsap-core.js:
  (*!
   * GSAP 3.15.1
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)

gsap/CSSPlugin.js:
  (*!
   * CSSPlugin 3.15.1
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
  *)
*/
