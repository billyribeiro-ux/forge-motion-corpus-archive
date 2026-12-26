// node_modules/.pnpm/@lottiefiles+dotlottie-web@0.85.0/node_modules/@lottiefiles/dotlottie-web/dist/index.js
function e(t2) {
  "@babel/helpers - typeof";
  return e = typeof Symbol == `function` && typeof Symbol.iterator == `symbol` ? function(e4) {
    return typeof e4;
  } : function(e4) {
    return e4 && typeof Symbol == `function` && e4.constructor === Symbol && e4 !== Symbol.prototype ? `symbol` : typeof e4;
  }, e(t2);
}
function t(t2, n2) {
  if (e(t2) != `object` || !t2) return t2;
  var r2;
  if (typeof Symbol < `u` && (r2 = t2[Symbol.toPrimitive]) !== void 0) {
    var i2 = r2.call(t2, n2 || `default`);
    if (e(i2) != `object`) return i2;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return (n2 === `string` ? String : Number)(t2);
}
function n(n2) {
  var r2 = t(n2, `string`);
  return e(r2) == `symbol` ? r2 : r2 + ``;
}
function r(e4, t2, r2) {
  return (t2 = n(t2)) in e4 ? Object.defineProperty(e4, t2, { value: r2, enumerable: true, configurable: true, writable: true }) : e4[t2] = r2, e4;
}
var i = class {
  requestAnimationFrame(e4) {
    return requestAnimationFrame(e4);
  }
  cancelAnimationFrame(e4) {
    cancelAnimationFrame(e4);
  }
};
var a = class {
  constructor() {
    r(this, `_lastHandleId`, 0), r(this, `_lastImmediate`, null);
  }
  requestAnimationFrame(e4) {
    return this._lastHandleId >= 2 ** 53 - 1 && (this._lastHandleId = 0), this._lastHandleId += 1, this._lastImmediate = setImmediate(() => {
      e4(performance.now());
    }), this._lastHandleId;
  }
  cancelAnimationFrame(e4) {
    this._lastImmediate && clearImmediate(this._lastImmediate);
  }
};
var o = class {
  constructor() {
    r(this, `_strategy`, void 0), this._strategy = typeof requestAnimationFrame == `function` ? new i() : new a();
  }
  requestAnimationFrame(e4) {
    return this._strategy.requestAnimationFrame(e4);
  }
  cancelAnimationFrame(e4) {
    this._strategy.cancelAnimationFrame(e4);
  }
};
var s = typeof window < `u` && window.document !== void 0;
var c = new Uint8Array([80, 75, 3, 4]);
var l = [`v`, `ip`, `op`, `layers`, `fr`, `w`, `h`];
var u = class {
  __destroy_into_raw() {
    let e4 = this.__wbg_ptr;
    return this.__wbg_ptr = 0, m.unregister(this), e4;
  }
  free() {
    let e4 = this.__destroy_into_raw();
    M.__wbg_dotlottieplayerwasm_free(e4, 0);
  }
  animation_id() {
    let e4 = M.dotlottieplayerwasm_animation_id(this.__wbg_ptr), t2;
    return e4[0] !== 0 && (t2 = b(e4[0], e4[1]), M.__wbindgen_free_command_export(e4[0], +e4[1], 1)), t2;
  }
  animation_size() {
    return M.dotlottieplayerwasm_animation_size(this.__wbg_ptr);
  }
  audio_volume() {
    return M.dotlottieplayerwasm_audio_volume(this.__wbg_ptr);
  }
  autoplay() {
    return M.dotlottieplayerwasm_autoplay(this.__wbg_ptr) !== 0;
  }
  background_a() {
    return M.dotlottieplayerwasm_background_a(this.__wbg_ptr);
  }
  background_b() {
    return M.dotlottieplayerwasm_background_b(this.__wbg_ptr);
  }
  background_g() {
    return M.dotlottieplayerwasm_background_g(this.__wbg_ptr);
  }
  background_r() {
    return M.dotlottieplayerwasm_background_r(this.__wbg_ptr);
  }
  clear_marker() {
    M.dotlottieplayerwasm_clear_marker(this.__wbg_ptr);
  }
  clear_segment() {
    return M.dotlottieplayerwasm_clear_segment(this.__wbg_ptr) !== 0;
  }
  clear_slot(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_clear_slot(this.__wbg_ptr, t2, n2) !== 0;
  }
  clear_slots() {
    return M.dotlottieplayerwasm_clear_slots(this.__wbg_ptr) !== 0;
  }
  current_frame() {
    return M.dotlottieplayerwasm_current_frame(this.__wbg_ptr);
  }
  current_loop_count() {
    return M.dotlottieplayerwasm_current_loop_count(this.__wbg_ptr) >>> 0;
  }
  current_marker() {
    let e4 = M.dotlottieplayerwasm_current_marker(this.__wbg_ptr), t2;
    return e4[0] !== 0 && (t2 = b(e4[0], e4[1]), M.__wbindgen_free_command_export(e4[0], +e4[1], 1)), t2;
  }
  duration() {
    return M.dotlottieplayerwasm_duration(this.__wbg_ptr);
  }
  emit_on_loop() {
    M.dotlottieplayerwasm_emit_on_loop(this.__wbg_ptr);
  }
  get_pixel_buffer() {
    return M.dotlottieplayerwasm_get_pixel_buffer(this.__wbg_ptr);
  }
  get_slot_ids() {
    return M.dotlottieplayerwasm_get_slot_ids(this.__wbg_ptr);
  }
  get_slot_str(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j, r2 = M.dotlottieplayerwasm_get_slot_str(this.__wbg_ptr, t2, n2), i2;
    return r2[0] !== 0 && (i2 = b(r2[0], r2[1]), M.__wbindgen_free_command_export(r2[0], +r2[1], 1)), i2;
  }
  get_slot_type(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j, r2 = M.dotlottieplayerwasm_get_slot_type(this.__wbg_ptr, t2, n2), i2;
    return r2[0] !== 0 && (i2 = b(r2[0], r2[1]), M.__wbindgen_free_command_export(r2[0], +r2[1], 1)), i2;
  }
  get_slots_str() {
    let e4, t2;
    try {
      let n2 = M.dotlottieplayerwasm_get_slots_str(this.__wbg_ptr);
      return e4 = n2[0], t2 = n2[1], b(n2[0], n2[1]);
    } finally {
      M.__wbindgen_free_command_export(e4, t2, 1);
    }
  }
  get_state_machine(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j, r2 = M.dotlottieplayerwasm_get_state_machine(this.__wbg_ptr, t2, n2), i2;
    return r2[0] !== 0 && (i2 = b(r2[0], r2[1]), M.__wbindgen_free_command_export(r2[0], +r2[1], 1)), i2;
  }
  get_transform() {
    return M.dotlottieplayerwasm_get_transform(this.__wbg_ptr);
  }
  height() {
    return M.dotlottieplayerwasm_height(this.__wbg_ptr) >>> 0;
  }
  is_complete() {
    return M.dotlottieplayerwasm_is_complete(this.__wbg_ptr) !== 0;
  }
  layout_align_x() {
    return M.dotlottieplayerwasm_layout_align_x(this.__wbg_ptr);
  }
  layout_align_y() {
    return M.dotlottieplayerwasm_layout_align_y(this.__wbg_ptr);
  }
  layout_fit() {
    let e4, t2;
    try {
      let n2 = M.dotlottieplayerwasm_layout_fit(this.__wbg_ptr);
      return e4 = n2[0], t2 = n2[1], b(n2[0], n2[1]);
    } finally {
      M.__wbindgen_free_command_export(e4, t2, 1);
    }
  }
  load_animation(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_load_animation(this.__wbg_ptr, t2, n2) !== 0;
  }
  load_animation_from_id(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_load_animation_from_id(this.__wbg_ptr, t2, n2) !== 0;
  }
  load_dotlottie_data(e4) {
    let t2 = T(e4, M.__wbindgen_malloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_load_dotlottie_data(this.__wbg_ptr, t2, n2) !== 0;
  }
  load_font(e4, t2) {
    let n2, r2, i2, a2;
    try {
      n2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), r2 = j, i2 = T(t2, M.__wbindgen_malloc_command_export), a2 = j;
    } catch (e5) {
      throw i2 && M.__wbindgen_free_command_export(i2, +a2, 1), n2 && M.__wbindgen_free_command_export(n2, +r2, 1), e5;
    }
    return M.dotlottieplayerwasm_load_font(this.__wbg_ptr, n2, r2, i2, a2) !== 0;
  }
  loop_animation() {
    return M.dotlottieplayerwasm_loop_animation(this.__wbg_ptr) !== 0;
  }
  loop_count() {
    return M.dotlottieplayerwasm_loop_count(this.__wbg_ptr) >>> 0;
  }
  manifest_string() {
    let e4, t2;
    try {
      let n2 = M.dotlottieplayerwasm_manifest_string(this.__wbg_ptr);
      return e4 = n2[0], t2 = n2[1], b(n2[0], n2[1]);
    } finally {
      M.__wbindgen_free_command_export(e4, t2, 1);
    }
  }
  marker_names() {
    return M.dotlottieplayerwasm_marker_names(this.__wbg_ptr);
  }
  markers() {
    return M.dotlottieplayerwasm_markers(this.__wbg_ptr);
  }
  mode() {
    return M.dotlottieplayerwasm_mode(this.__wbg_ptr);
  }
  constructor() {
    let e4 = M.dotlottieplayerwasm_new();
    return this.__wbg_ptr = e4, m.register(this, this.__wbg_ptr, this), this;
  }
  pause() {
    return M.dotlottieplayerwasm_pause(this.__wbg_ptr) !== 0;
  }
  play() {
    return M.dotlottieplayerwasm_play(this.__wbg_ptr) !== 0;
  }
  poll_event() {
    return M.dotlottieplayerwasm_poll_event(this.__wbg_ptr);
  }
  render() {
    return M.dotlottieplayerwasm_render(this.__wbg_ptr) !== 0;
  }
  reset_current_loop_count() {
    M.dotlottieplayerwasm_reset_current_loop_count(this.__wbg_ptr);
  }
  reset_slot(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_reset_slot(this.__wbg_ptr, t2, n2) !== 0;
  }
  reset_slots() {
    return M.dotlottieplayerwasm_reset_slots(this.__wbg_ptr) !== 0;
  }
  reset_theme() {
    return M.dotlottieplayerwasm_reset_theme(this.__wbg_ptr) !== 0;
  }
  segment_end() {
    return M.dotlottieplayerwasm_segment_end(this.__wbg_ptr);
  }
  segment_start() {
    return M.dotlottieplayerwasm_segment_start(this.__wbg_ptr);
  }
  set_asset_resolver(e4) {
    M.dotlottieplayerwasm_set_asset_resolver(this.__wbg_ptr, w(e4) ? 0 : h(e4));
  }
  set_audio_volume(e4) {
    M.dotlottieplayerwasm_set_audio_volume(this.__wbg_ptr, e4);
  }
  set_autoplay(e4) {
    M.dotlottieplayerwasm_set_autoplay(this.__wbg_ptr, e4);
  }
  set_background(e4, t2, n2, r2) {
    return M.dotlottieplayerwasm_set_background(this.__wbg_ptr, e4, t2, n2, r2) !== 0;
  }
  set_bezier_path_slot(e4, t2, n2, r2, i2) {
    let a2 = +n2, o2, s2, c2, l2, u2, d2, f2, p2;
    try {
      o2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), s2 = j, c2 = E(t2, M.__wbindgen_malloc_command_export), l2 = j, u2 = w(r2) ? 0 : E(r2, M.__wbindgen_malloc_command_export), d2 = j, f2 = w(i2) ? 0 : E(i2, M.__wbindgen_malloc_command_export), p2 = j;
    } catch (e5) {
      throw f2 && M.__wbindgen_free_command_export(f2, p2 * 4, 4), u2 && M.__wbindgen_free_command_export(u2, d2 * 4, 4), c2 && M.__wbindgen_free_command_export(c2, l2 * 4, 4), o2 && M.__wbindgen_free_command_export(o2, +s2, 1), e5;
    }
    return M.dotlottieplayerwasm_set_bezier_path_slot(this.__wbg_ptr, o2, s2, c2, l2, a2, u2, d2, f2, p2) !== 0;
  }
  set_color_slot(e4, t2, n2, r2) {
    let i2 = +t2, a2 = +n2, o2 = +r2, s2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), c2 = j;
    return M.dotlottieplayerwasm_set_color_slot(this.__wbg_ptr, s2, c2, i2, a2, o2) !== 0;
  }
  set_frame(e4) {
    return M.dotlottieplayerwasm_set_frame(this.__wbg_ptr, e4) !== 0;
  }
  set_image_slot(e4, t2) {
    let n2, r2, i2, a2;
    try {
      n2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), r2 = j, i2 = D(t2, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), a2 = j;
    } catch (e5) {
      throw i2 && M.__wbindgen_free_command_export(i2, +a2, 1), n2 && M.__wbindgen_free_command_export(n2, +r2, 1), e5;
    }
    return M.dotlottieplayerwasm_set_image_slot(this.__wbg_ptr, n2, r2, i2, a2) !== 0;
  }
  set_layout(e4, t2, n2) {
    let r2 = +t2, i2 = +n2, a2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), o2 = j;
    return M.dotlottieplayerwasm_set_layout(this.__wbg_ptr, a2, o2, r2, i2) !== 0;
  }
  set_loop(e4) {
    M.dotlottieplayerwasm_set_loop(this.__wbg_ptr, e4);
  }
  set_loop_count(e4) {
    M.dotlottieplayerwasm_set_loop_count(this.__wbg_ptr, e4);
  }
  set_marker(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    M.dotlottieplayerwasm_set_marker(this.__wbg_ptr, t2, n2);
  }
  set_mode(e4) {
    M.dotlottieplayerwasm_set_mode(this.__wbg_ptr, e4);
  }
  set_position_slot(e4, t2, n2) {
    let r2 = +t2, i2 = +n2, a2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), o2 = j;
    return M.dotlottieplayerwasm_set_position_slot(this.__wbg_ptr, a2, o2, r2, i2) !== 0;
  }
  set_quality(e4) {
    return M.dotlottieplayerwasm_set_quality(this.__wbg_ptr, e4) !== 0;
  }
  set_scalar_slot(e4, t2) {
    let n2 = +t2, r2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), i2 = j;
    return M.dotlottieplayerwasm_set_scalar_slot(this.__wbg_ptr, r2, i2, n2) !== 0;
  }
  set_segment(e4, t2) {
    return M.dotlottieplayerwasm_set_segment(this.__wbg_ptr, e4, t2) !== 0;
  }
  set_slot_str(e4, t2) {
    let n2, r2, i2, a2;
    try {
      n2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), r2 = j, i2 = D(t2, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), a2 = j;
    } catch (e5) {
      throw i2 && M.__wbindgen_free_command_export(i2, +a2, 1), n2 && M.__wbindgen_free_command_export(n2, +r2, 1), e5;
    }
    return M.dotlottieplayerwasm_set_slot_str(this.__wbg_ptr, n2, r2, i2, a2) !== 0;
  }
  set_slots_str(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_set_slots_str(this.__wbg_ptr, t2, n2) !== 0;
  }
  set_speed(e4) {
    M.dotlottieplayerwasm_set_speed(this.__wbg_ptr, e4);
  }
  set_text_slot(e4, t2) {
    let n2, r2, i2, a2;
    try {
      n2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), r2 = j, i2 = D(t2, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), a2 = j;
    } catch (e5) {
      throw i2 && M.__wbindgen_free_command_export(i2, +a2, 1), n2 && M.__wbindgen_free_command_export(n2, +r2, 1), e5;
    }
    return M.dotlottieplayerwasm_set_text_slot(this.__wbg_ptr, n2, r2, i2, a2) !== 0;
  }
  set_theme(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_set_theme(this.__wbg_ptr, t2, n2) !== 0;
  }
  set_theme_data(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_set_theme_data(this.__wbg_ptr, t2, n2) !== 0;
  }
  set_transform(e4) {
    let t2 = E(e4, M.__wbindgen_malloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_set_transform(this.__wbg_ptr, t2, n2) !== 0;
  }
  set_use_frame_interpolation(e4) {
    M.dotlottieplayerwasm_set_use_frame_interpolation(this.__wbg_ptr, e4);
  }
  set_vector_slot(e4, t2, n2) {
    let r2 = +t2, i2 = +n2, a2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), o2 = j;
    return M.dotlottieplayerwasm_set_vector_slot(this.__wbg_ptr, a2, o2, r2, i2) !== 0;
  }
  set_viewport(e4, t2, n2, r2) {
    return M.dotlottieplayerwasm_set_viewport(this.__wbg_ptr, e4, t2, n2, r2) !== 0;
  }
  setup_sw_target(e4, t2) {
    return M.dotlottieplayerwasm_setup_sw_target(this.__wbg_ptr, e4, t2) !== 0;
  }
  sm_current_state() {
    let e4, t2;
    try {
      let n2 = M.dotlottieplayerwasm_sm_current_state(this.__wbg_ptr);
      return e4 = n2[0], t2 = n2[1], b(n2[0], n2[1]);
    } finally {
      M.__wbindgen_free_command_export(e4, t2, 1);
    }
  }
  sm_fire(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_sm_fire(this.__wbg_ptr, t2, n2) !== 0;
  }
  sm_framework_setup() {
    return M.dotlottieplayerwasm_sm_framework_setup(this.__wbg_ptr);
  }
  sm_get_boolean_input(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j, r2 = M.dotlottieplayerwasm_sm_get_boolean_input(this.__wbg_ptr, t2, n2);
    return r2 === 16777215 ? void 0 : r2 !== 0;
  }
  sm_get_inputs() {
    return M.dotlottieplayerwasm_sm_get_inputs(this.__wbg_ptr);
  }
  sm_get_numeric_input(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j, r2 = M.dotlottieplayerwasm_sm_get_numeric_input(this.__wbg_ptr, t2, n2);
    return r2 === 2 ** 53 - 1 ? void 0 : r2;
  }
  sm_get_string_input(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j, r2 = M.dotlottieplayerwasm_sm_get_string_input(this.__wbg_ptr, t2, n2), i2;
    return r2[0] !== 0 && (i2 = b(r2[0], r2[1]), M.__wbindgen_free_command_export(r2[0], +r2[1], 1)), i2;
  }
  sm_override_current_state(e4, t2) {
    let n2 = +t2, r2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), i2 = j;
    return M.dotlottieplayerwasm_sm_override_current_state(this.__wbg_ptr, r2, i2, n2) !== 0;
  }
  sm_poll_event() {
    return M.dotlottieplayerwasm_sm_poll_event(this.__wbg_ptr);
  }
  sm_poll_internal_event() {
    return M.dotlottieplayerwasm_sm_poll_internal_event(this.__wbg_ptr);
  }
  sm_post_click(e4, t2) {
    M.dotlottieplayerwasm_sm_post_click(this.__wbg_ptr, e4, t2);
  }
  sm_post_pointer_down(e4, t2) {
    M.dotlottieplayerwasm_sm_post_pointer_down(this.__wbg_ptr, e4, t2);
  }
  sm_post_pointer_enter(e4, t2) {
    M.dotlottieplayerwasm_sm_post_pointer_enter(this.__wbg_ptr, e4, t2);
  }
  sm_post_pointer_exit(e4, t2) {
    M.dotlottieplayerwasm_sm_post_pointer_exit(this.__wbg_ptr, e4, t2);
  }
  sm_post_pointer_move(e4, t2) {
    M.dotlottieplayerwasm_sm_post_pointer_move(this.__wbg_ptr, e4, t2);
  }
  sm_post_pointer_up(e4, t2) {
    M.dotlottieplayerwasm_sm_post_pointer_up(this.__wbg_ptr, e4, t2);
  }
  sm_reset_input(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    M.dotlottieplayerwasm_sm_reset_input(this.__wbg_ptr, t2, n2);
  }
  sm_set_boolean_input(e4, t2) {
    let n2 = +t2, r2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), i2 = j;
    return M.dotlottieplayerwasm_sm_set_boolean_input(this.__wbg_ptr, r2, i2, n2) !== 0;
  }
  sm_set_numeric_input(e4, t2) {
    let n2 = +t2, r2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), i2 = j;
    return M.dotlottieplayerwasm_sm_set_numeric_input(this.__wbg_ptr, r2, i2, n2) !== 0;
  }
  sm_set_seed(e4) {
    return M.dotlottieplayerwasm_sm_set_seed(this.__wbg_ptr, e4) !== 0;
  }
  sm_set_string_input(e4, t2) {
    let n2, r2, i2, a2;
    try {
      n2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), r2 = j, i2 = D(t2, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), a2 = j;
    } catch (e5) {
      throw i2 && M.__wbindgen_free_command_export(i2, +a2, 1), n2 && M.__wbindgen_free_command_export(n2, +r2, 1), e5;
    }
    return M.dotlottieplayerwasm_sm_set_string_input(this.__wbg_ptr, n2, r2, i2, a2) !== 0;
  }
  sm_start(e4, t2) {
    let n2 = +e4, r2 = ne(t2, M.__wbindgen_malloc_command_export), i2 = j;
    return M.dotlottieplayerwasm_sm_start(this.__wbg_ptr, n2, r2, i2) !== 0;
  }
  sm_status() {
    let e4, t2;
    try {
      let n2 = M.dotlottieplayerwasm_sm_status(this.__wbg_ptr);
      return e4 = n2[0], t2 = n2[1], b(n2[0], n2[1]);
    } finally {
      M.__wbindgen_free_command_export(e4, t2, 1);
    }
  }
  sm_stop() {
    return M.dotlottieplayerwasm_sm_stop(this.__wbg_ptr) !== 0;
  }
  sm_tick(e4) {
    return M.dotlottieplayerwasm_sm_tick(this.__wbg_ptr, e4) !== 0;
  }
  speed() {
    return M.dotlottieplayerwasm_speed(this.__wbg_ptr);
  }
  state_machine_id() {
    let e4 = M.dotlottieplayerwasm_state_machine_id(this.__wbg_ptr), t2;
    return e4[0] !== 0 && (t2 = b(e4[0], e4[1]), M.__wbindgen_free_command_export(e4[0], +e4[1], 1)), t2;
  }
  state_machine_load(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_state_machine_load(this.__wbg_ptr, t2, n2) !== 0;
  }
  state_machine_load_from_id(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_state_machine_load_from_id(this.__wbg_ptr, t2, n2) !== 0;
  }
  state_machine_unload() {
    M.dotlottieplayerwasm_state_machine_unload(this.__wbg_ptr);
  }
  status() {
    return M.dotlottieplayerwasm_status(this.__wbg_ptr);
  }
  stop() {
    return M.dotlottieplayerwasm_stop(this.__wbg_ptr) !== 0;
  }
  theme_id() {
    let e4 = M.dotlottieplayerwasm_theme_id(this.__wbg_ptr), t2;
    return e4[0] !== 0 && (t2 = b(e4[0], e4[1]), M.__wbindgen_free_command_export(e4[0], +e4[1], 1)), t2;
  }
  tick(e4) {
    return M.dotlottieplayerwasm_tick(this.__wbg_ptr, e4) !== 0;
  }
  total_frames() {
    return M.dotlottieplayerwasm_total_frames(this.__wbg_ptr);
  }
  static unload_font(e4) {
    let t2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), n2 = j;
    return M.dotlottieplayerwasm_unload_font(t2, n2) !== 0;
  }
  use_frame_interpolation() {
    return M.dotlottieplayerwasm_use_frame_interpolation(this.__wbg_ptr) !== 0;
  }
  width() {
    return M.dotlottieplayerwasm_width(this.__wbg_ptr) >>> 0;
  }
};
Symbol.dispose && (u.prototype[Symbol.dispose] = u.prototype.free);
var d = Object.freeze({ Forward: 0, 0: `Forward`, Reverse: 1, 1: `Reverse`, Bounce: 2, 2: `Bounce`, ReverseBounce: 3, 3: `ReverseBounce` });
var f = Object.freeze({ Idle: 0, 0: `Idle`, Playing: 1, 1: `Playing`, Paused: 2, 2: `Paused`, Stopped: 3, 3: `Stopped`, Tweening: 4, 4: `Tweening` });
function p(e4, t2) {
  let n2, r2, i2, a2;
  try {
    n2 = D(e4, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), r2 = j, i2 = T(t2, M.__wbindgen_malloc_command_export), a2 = j;
  } catch (e5) {
    throw i2 && M.__wbindgen_free_command_export(i2, +a2, 1), n2 && M.__wbindgen_free_command_export(n2, +r2, 1), e5;
  }
  return M.register_font(n2, r2, i2, a2) !== 0;
}
function ee() {
  return { __proto__: null, "./dotlottie_rs_bg.js": { __proto__: null, __wbg___wbindgen_is_null_c22311b1cc228e3a: function(e4) {
    return e4 === null;
  }, __wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(e4) {
    return e4 === void 0;
  }, __wbg___wbindgen_string_get_7ce8eee7fd327545: function(e4, t2) {
    let n2 = t2, r2 = typeof n2 == `string` ? n2 : void 0;
    var i2 = w(r2) ? 0 : D(r2, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), a2 = j;
    v().setInt32((e4 >>> 0) + 4, a2, true), v().setInt32(e4 >>> 0, i2, true);
  }, __wbg___wbindgen_throw_4c88d8bf264fd984: function(e4, t2) {
    throw Error(b(e4, t2));
  }, __wbg_call_a410eb4b59ed5965: function() {
    return C(function(e4, t2, n2) {
      return e4.call(t2, n2);
    }, arguments);
  }, __wbg_createObjectURL_45693a1454d24dac: function() {
    return C(function(e4, t2) {
      let n2 = D(URL.createObjectURL(t2), M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), r2 = j;
      v().setInt32((e4 >>> 0) + 4, r2, true), v().setInt32(e4 >>> 0, n2, true);
    }, arguments);
  }, __wbg_error_757e9472f8410341: function(e4, t2) {
    let n2, r2;
    try {
      n2 = e4, r2 = t2, console.error(b(e4, t2));
    } finally {
      M.__wbindgen_free_command_export(n2, r2, 1);
    }
  }, __wbg_length_186163212ffe79c3: function(e4) {
    return e4.length;
  }, __wbg_new_13de428334042d26: function(e4) {
    return new Uint8Array(e4);
  }, __wbg_new_37eb45aaf5eeb820: function() {
    return [];
  }, __wbg_new_bb74001155cb8ca8: function() {
    return /* @__PURE__ */ Error();
  }, __wbg_new_cd4348290afae586: function() {
    return {};
  }, __wbg_new_from_slice_b8daf545a41c6aa0: function(e4, t2) {
    return new Uint8Array(g(e4, t2));
  }, __wbg_new_with_length_5c0c9043ebd9ec32: function(e4) {
    return new Float32Array(e4 >>> 0);
  }, __wbg_new_with_src_e7990850ea897fac: function() {
    return C(function(e4, t2) {
      return new Audio(b(e4, t2));
    }, arguments);
  }, __wbg_new_with_u8_array_sequence_and_options_ca80bf9b8bbc67cf: function() {
    return C(function(e4, t2) {
      return new Blob(e4, t2);
    }, arguments);
  }, __wbg_pause_35cb701edb524778: function() {
    return C(function(e4) {
      e4.pause();
    }, arguments);
  }, __wbg_play_26a96ac37b543ddc: function() {
    return C(function(e4) {
      return e4.play();
    }, arguments);
  }, __wbg_prototypesetcall_13162965d1fe7aa3: function(e4, t2, n2) {
    Uint8Array.prototype.set.call(g(e4, t2), n2);
  }, __wbg_push_c9f4893fc209f768: function(e4, t2) {
    return e4.push(t2);
  }, __wbg_revokeObjectURL_52940372bc4245cf: function() {
    return C(function(e4, t2) {
      URL.revokeObjectURL(b(e4, t2));
    }, arguments);
  }, __wbg_set_2793479888329cb6: function() {
    return C(function(e4, t2, n2) {
      return Reflect.set(e4, t2, n2);
    }, arguments);
  }, __wbg_set_currentTime_394068ede1cd71d4: function(e4, t2) {
    e4.currentTime = t2;
  }, __wbg_set_index_839acc297b0f8e94: function(e4, t2, n2) {
    e4[t2 >>> 0] = n2;
  }, __wbg_set_muted_d288b35e5b608c31: function(e4, t2) {
    e4.muted = t2 !== 0;
  }, __wbg_set_playbackRate_049427241cbd1b47: function(e4, t2) {
    e4.playbackRate = t2;
  }, __wbg_set_type_609b0cea6429d7bb: function(e4, t2, n2) {
    e4.type = b(t2, n2);
  }, __wbg_set_volume_df841d42ef221858: function(e4, t2) {
    e4.volume = t2;
  }, __wbg_stack_575c4e0918581b9c: function(e4, t2) {
    let n2 = D(t2.stack, M.__wbindgen_malloc_command_export, M.__wbindgen_realloc_command_export), r2 = j;
    v().setInt32((e4 >>> 0) + 4, r2, true), v().setInt32(e4 >>> 0, n2, true);
  }, __wbindgen_generic_0000000000000001: function(e4) {
    return e4;
  }, __wbindgen_generic_0000000000000002: function(e4, t2) {
    return g(e4, t2);
  }, __wbindgen_generic_0000000000000003: function(e4, t2) {
    return b(e4, t2);
  }, __wbindgen_init_externref_table: function() {
    let e4 = M.__wbindgen_externrefs;
    e4.set(0, void 0), e4.set(1024, void 0), e4.set(1025, null), e4.set(1026, true), e4.set(1027, false);
  } } };
}
var m = typeof FinalizationRegistry > `u` ? { register: () => {
}, unregister: () => {
} } : new FinalizationRegistry((e4) => M.__wbg_dotlottieplayerwasm_free(e4, 1));
function h(e4) {
  let t2 = M.__externref_table_alloc_command_export();
  return M.__wbindgen_externrefs.set(t2, e4), t2;
}
function g(e4, t2) {
  return e4 >>>= 0, S().subarray(+e4, +e4 + t2);
}
var _ = null;
function v() {
  return (_ === null || _.buffer.detached === true || _.buffer.detached === void 0 && _.buffer !== M.memory.buffer) && (_ = new DataView(M.memory.buffer)), _;
}
var y = null;
function te() {
  return (y === null || y.byteLength === 0) && (y = new Float32Array(M.memory.buffer)), y;
}
function b(e4, t2) {
  return e4 >>>= 0, re(S().subarray(e4, e4 + t2));
}
var x = null;
function S() {
  return (x === null || x.byteLength === 0) && (x = new Uint8Array(M.memory.buffer)), x;
}
function C(e4, t2) {
  try {
    return e4.apply(this, t2);
  } catch (e5) {
    let t3 = h(e5);
    M.__wbindgen_exn_store_command_export(t3);
  }
}
function w(e4) {
  return e4 == null;
}
function T(e4, t2) {
  let n2 = t2(+e4.length, 1) >>> 0;
  return S().set(e4, +n2), j = e4.length, n2;
}
function E(e4, t2) {
  let n2 = t2(e4.length * 4, 4) >>> 0;
  return te().set(e4, n2 / 4), j = e4.length, n2;
}
function ne(e4, t2) {
  let n2 = t2(e4.length * 4, 4) >>> 0;
  for (let t3 = 0; t3 < e4.length; t3++) {
    let r2 = h(e4[t3]);
    v().setUint32(n2 + 4 * t3, r2, true);
  }
  return j = e4.length, n2;
}
function D(e4, t2, n2) {
  if (n2 === void 0) {
    let n3 = A.encode(e4), r3 = t2(n3.length, 1) >>> 0;
    return S().subarray(r3, r3 + n3.length).set(n3), j = n3.length, r3;
  }
  let r2 = e4.length, i2 = t2(r2, 1) >>> 0, a2 = S(), o2 = 0;
  for (; o2 < r2; o2++) {
    let t3 = e4.charCodeAt(o2);
    if (t3 > 127) break;
    a2[i2 + o2] = t3;
  }
  if (o2 !== r2) {
    o2 !== 0 && (e4 = e4.slice(o2)), i2 = n2(i2, r2, r2 = o2 + e4.length * 3, 1) >>> 0;
    let t3 = S().subarray(i2 + o2, i2 + r2), a3 = A.encodeInto(e4, t3);
    o2 += a3.written, i2 = n2(i2, r2, o2, 1) >>> 0;
  }
  return j = o2, i2;
}
var O = new TextDecoder(`utf-8`, { ignoreBOM: true });
O.decode();
var k = 0;
function re(e4) {
  return k += e4.length, k >= 2146435072 && (O = new TextDecoder(`utf-8`, { ignoreBOM: true }), O.decode(), k = e4.length), O.decode(e4);
}
var A = new TextEncoder();
`encodeInto` in A || (A.encodeInto = function(e4, t2) {
  let n2 = A.encode(e4);
  return t2.set(n2), { read: e4.length, written: n2.length };
});
var j = 0;
var M;
function ie(e4, t2) {
  return M = e4.exports, _ = null, y = null, x = null, M.__wbindgen_start(), M;
}
async function ae(e4, t2) {
  if (typeof Response == `function` && e4 instanceof Response) {
    if (!e4.ok) throw Error(`failed to fetch Wasm: ${e4.status} ${e4.statusText} fetching '${e4.url}'`);
    if (typeof WebAssembly.instantiateStreaming == `function`) try {
      return await WebAssembly.instantiateStreaming(e4, t2);
    } catch (t3) {
      if (n2(e4.type) && e4.headers.get(`Content-Type`) !== `application/wasm`) console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", t3);
      else throw t3;
    }
    let r2 = await e4.arrayBuffer();
    return await WebAssembly.instantiate(r2, t2);
  }
  {
    let n3 = await WebAssembly.instantiate(e4, t2);
    return n3 instanceof WebAssembly.Instance ? { instance: n3, module: e4 } : n3;
  }
  function n2(e5) {
    switch (e5) {
      case `basic`:
      case `cors`:
      case `default`:
        return true;
    }
    return false;
  }
}
var N;
async function oe(e4) {
  return M === void 0 ? (N === void 0 && (N = se(e4), N.catch(() => {
    N = void 0;
  })), N) : M;
}
async function se(e4) {
  if (e4 !== void 0 && (Object.getPrototypeOf(e4) === Object.prototype ? { module_or_path: e4 } = e4 : console.warn(`using deprecated parameters for the initialization function; pass a single object instead`)), e4 === void 0) throw Error(`WASM module URL must be provided via DotLottieWasmLoader or setWasmUrl().`);
  let t2 = ee();
  (typeof e4 == `string` || typeof Request == `function` && e4 instanceof Request || typeof URL == `function` && e4 instanceof URL) && (e4 = fetch(e4));
  let { instance: n2, module: r2 } = await ae(await e4, t2);
  return ie(n2, r2);
}
var P = class {
  constructor() {
    r(this, `_eventListeners`, /* @__PURE__ */ new Map());
  }
  addEventListener(e4, t2) {
    let n2 = this._eventListeners.get(e4);
    n2 || (n2 = /* @__PURE__ */ new Set(), this._eventListeners.set(e4, n2)), n2.add(t2);
  }
  removeEventListener(e4, t2) {
    let n2 = this._eventListeners.get(e4);
    n2 && (t2 ? (n2.delete(t2), n2.size === 0 && this._eventListeners.delete(e4)) : this._eventListeners.delete(e4));
  }
  dispatch(e4) {
    this._eventListeners.get(e4.type)?.forEach((t2) => t2(e4));
  }
  removeAllEventListeners() {
    this._eventListeners.clear();
  }
};
var F = class e2 {
  static _initializeObserver() {
    e2._observer || (e2._observer = new IntersectionObserver((t2) => {
      t2.forEach((t3) => {
        let n2 = e2._observedCanvases.get(t3.target);
        n2 && (t3.isIntersecting ? n2.unfreeze() : n2.freeze());
      });
    }, { threshold: 0 }));
  }
  static observe(t2, n2) {
    e2._initializeObserver(), e2._observedCanvases.has(t2) || (e2._observedCanvases.set(t2, n2), e2._observer?.observe(t2));
  }
  static unobserve(t2) {
    e2._observer?.unobserve(t2), e2._observedCanvases.delete(t2), e2._observedCanvases.size === 0 && (e2._observer?.disconnect(), e2._observer = null);
  }
};
r(F, `_observer`, null), r(F, `_observedCanvases`, /* @__PURE__ */ new Map());
var I = class e3 {
  static _initializeObserver() {
    e3._observer || (e3._observer = new ResizeObserver((t2) => {
      t2.forEach((t3) => {
        let n2 = e3._observedCanvases.get(t3.target);
        if (!n2) return;
        let [r2, i2] = n2;
        clearTimeout(i2);
        let a2 = setTimeout(() => {
          r2.resize();
        }, 100);
        e3._observedCanvases.set(t3.target, [r2, a2]);
      });
    }));
  }
  static observe(t2, n2) {
    e3._initializeObserver(), e3._observedCanvases.has(t2) || (e3._observedCanvases.set(t2, [n2, 0]), e3._observer?.observe(t2));
  }
  static unobserve(t2) {
    let n2 = e3._observedCanvases.get(t2);
    if (n2) {
      let e4 = n2[1];
      e4 && clearTimeout(e4);
    }
    e3._observer?.unobserve(t2), e3._observedCanvases.delete(t2), !e3._observedCanvases.size && e3._observer && (e3._observer.disconnect(), e3._observer = null);
  }
};
r(I, `_observer`, null), r(I, `_observedCanvases`, /* @__PURE__ */ new Map());
function ce(e4) {
  return /^#([\da-f]{6}|[\da-f]{8})$/iu.test(e4);
}
function le(e4) {
  if (!ce(e4)) return [0, 0, 0, 0];
  let t2 = e4.replace(`#`, ``);
  return t2 = t2.length === 6 ? `${t2}ff` : t2, [parseInt(t2.slice(0, 2), 16) / 255, parseInt(t2.slice(2, 4), 16) / 255, parseInt(t2.slice(4, 6), 16) / 255, parseInt(t2.slice(6, 8), 16) / 255];
}
function ue(e4) {
  if (e4.byteLength < 4) return false;
  let t2 = new Uint8Array(e4.slice(0, c.byteLength));
  for (let e5 = 0; e5 < c.length; e5 += 1) if (c[e5] !== t2[e5]) return false;
  return true;
}
function de(e4) {
  return l.every((t2) => Object.hasOwn(e4, t2));
}
function fe(e4) {
  return typeof e4 == `string` ? /^\s*\{/u.test(e4) && /\}\s*$/u.test(e4) : de(e4);
}
function L() {
  return 1 + ((s ? window.devicePixelRatio : 1) - 1) * 0.75;
}
function R(e4) {
  if (typeof e4.checkVisibility == `function` && !e4.checkVisibility()) return false;
  let t2 = e4.getBoundingClientRect(), n2 = window.innerHeight || document.documentElement.clientHeight, r2 = window.innerWidth || document.documentElement.clientWidth;
  return !(t2.bottom < 0 || t2.top > n2 || t2.right < 0 || t2.left > r2);
}
function z(e4) {
  let t2 = e4.target;
  if (t2 instanceof HTMLCanvasElement) {
    let n2 = t2.getBoundingClientRect();
    if (n2.width === 0 || n2.height === 0 || t2.width === 0 || t2.height === 0) return null;
    let r2 = t2.width / n2.width, i2 = t2.height / n2.height, a2 = (e4.clientX - n2.left) * r2, o2 = (e4.clientY - n2.top) * i2;
    return !Number.isFinite(a2) || !Number.isFinite(o2) || Number.isNaN(a2) || Number.isNaN(o2) ? null : { x: a2, y: o2 };
  }
  return null;
}
function pe(e4) {
  return new Promise((t2, n2) => {
    let r2 = new FileReader();
    r2.onerror = () => n2(r2.error ?? /* @__PURE__ */ Error(`Failed to read image slot source`)), r2.onload = () => t2(r2.result), r2.readAsDataURL(e4);
  });
}
async function B(e4) {
  if (!/^https?:\/\//i.test(e4)) return e4;
  let t2 = await fetch(e4);
  if (!t2.ok) throw Error(`Failed to fetch image slot source from URL: ${e4}. ${t2.status}: ${t2.statusText}`);
  return pe(await t2.blob());
}
function V(e4) {
  let t2 = e4.replace(`OpenUrl: `, ``), n2 = t2.indexOf(` | Target: `), r2, i2;
  n2 === -1 ? (r2 = t2, i2 = `_blank`) : (r2 = t2.substring(0, n2), i2 = t2.substring(n2 + 11)), window.open(r2, i2);
}
function H() {
  try {
    return WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0, 1, 5, 1, 96, 0, 1, 123, 3, 2, 1, 0, 10, 10, 1, 8, 0, 65, 0, 253, 15, 253, 98, 11]));
  } catch {
    return false;
  }
}
function me(e4, t2, n2, r2) {
  let i2 = null, a2 = t2, o2 = n2;
  async function s2(t3) {
    await e4({ module_or_path: t3 });
  }
  async function c2(t3) {
    let n3 = await fetch(t3);
    if (!n3.ok) throw Error(`fetch ${t3} responded with ${n3.status} ${n3.statusText}`);
    await e4({ module_or_path: await n3.arrayBuffer() });
  }
  async function l2(e5, t3) {
    try {
      return await e5(t3), null;
    } catch (e6) {
      return e6;
    }
  }
  async function u2(e5) {
    let t3 = null;
    for (let n3 of [s2, c2]) for (let r3 of [e5.primaryUrl, e5.backupUrl]) {
      if (o2 === null) return t3 ?? /* @__PURE__ */ Error(`superseded by setWasmUrl()`);
      if (t3 = await l2(n3, r3), !t3) return null;
    }
    return t3;
  }
  return { load() {
    if (!i2) {
      let e5 = a2, t3 = null;
      t3 = (async () => {
        if (r2 && o2 !== null && H()) {
          let e6 = await u2(r2);
          if (!e6) return;
          console.warn(`SIMD WASM load failed, using the non-SIMD build: ${e6.message}`);
        }
        let n3 = await l2(s2, e5);
        if (!n3) return;
        console.warn(`Primary WASM load failed from ${e5}: ${n3.message}`);
        let a3 = null;
        if (o2 !== null) {
          if (console.warn(`Attempting to load WASM from backup URL: ${o2}`), a3 = await l2(s2, o2), !a3) return;
          console.warn(`Backup WASM load failed from ${o2}: ${a3.message}`);
        }
        console.warn(`Retrying WASM load with buffered instantiation`);
        let d2 = await l2(c2, e5);
        if (d2 && (console.warn(`Buffered WASM load from ${e5} failed: ${d2.message}`), !(o2 !== null && (d2 = await l2(c2, o2), !d2)))) throw console.error(`Primary WASM URL failed: ${n3.message}`), a3 && console.error(`Backup WASM URL failed: ${a3.message}`), console.error(`Buffered fallback failed: ${d2.message}`), i2 === t3 && (i2 = null), Error(`WASM loading failed from all sources.`);
      })(), i2 = t3;
    }
    return i2;
  }, setWasmUrl(e5) {
    if (typeof e5 != `string` || e5.trim() === ``) throw TypeError(`setWasmUrl() expects a non-empty URL string`);
    o2 = null, e5 !== a2 && (a2 = e5, i2 = null);
  } };
}
var U = null;
function W() {
  return U ?? (U = me(oe, `https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web@0.85.0/dist/dotlottie-player.wasm`, `https://unpkg.com/@lottiefiles/dotlottie-web@0.85.0/dist/dotlottie-player.wasm`, { primaryUrl: `https://cdn.jsdelivr.net/npm/@lottiefiles/dotlottie-web@0.85.0/dist/dotlottie-player.simd.wasm`, backupUrl: `https://unpkg.com/@lottiefiles/dotlottie-web@0.85.0/dist/dotlottie-player.simd.wasm` })), U;
}
var G = (e4) => {
  switch (e4) {
    case `reverse`:
      return d.Reverse;
    case `bounce`:
      return d.Bounce;
    case `reverse-bounce`:
      return d.ReverseBounce;
    default:
      return d.Forward;
  }
};
var he = (e4) => {
  switch (e4) {
    case d.Reverse:
      return `reverse`;
    case d.Bounce:
      return `bounce`;
    case d.ReverseBounce:
      return `reverse-bounce`;
    default:
      return `forward`;
  }
};
var ge = (e4) => {
  switch (e4) {
    case `contain`:
      return `contain`;
    case `cover`:
      return `cover`;
    case `fill`:
      return `fill`;
    case `fit-height`:
      return `fit-height`;
    case `fit-width`:
      return `fit-width`;
    case `none`:
      return `none`;
    default:
      return `contain`;
  }
};
var _e = class {
  constructor(e4) {
    r(this, `_canvas`, null), r(this, `_pendingLoad`, null), r(this, `_queuedLoad`, null), r(this, `_srcFetchAbort`, null), r(this, `_reusablePrefetch`, null), r(this, `_initialSrc`, null), r(this, `_loadGeneration`, 0), r(this, `_context`, null), r(this, `_eventManager`, void 0), r(this, `_animationFrameId`, null), r(this, `_frameManager`, void 0), r(this, `_boundAnimationLoop`, void 0), r(this, `_dotLottieCore`, null), r(this, `_stateMachineId`, ``), r(this, `_themeId`, ``), r(this, `_animationId`, ``), r(this, `_stateMachineConfig`, null), r(this, `_isStateMachineRunning`, false), r(this, `_renderConfig`, {}), r(this, `_isFrozen`, false), r(this, `_backgroundColor`, null), r(this, `_volume`, 1), r(this, `_lastFrameTime`, null), r(this, `_boundOnClick`, null), r(this, `_boundOnPointerUp`, null), r(this, `_boundOnPointerDown`, null), r(this, `_boundOnPointerMove`, null), r(this, `_boundOnPointerEnter`, null), r(this, `_boundOnPointerLeave`, null), r(this, `_bufferMismatchCount`, 0), r(this, `_lastExpectedBufferSize`, 0), r(this, `_cachedImageData`, null), r(this, `_cachedImageDataBuffer`, null), r(this, `_cachedImageDataByteOffset`, 0), r(this, `_marker`, ``), r(this, `_segment`, null), this._canvas = e4.canvas ?? null, this._eventManager = new P(), this._frameManager = new o(), this._boundAnimationLoop = this._animationLoop.bind(this), this._renderConfig = { ...e4.renderConfig, devicePixelRatio: e4.renderConfig?.devicePixelRatio || L(), freezeOnOffscreen: e4.renderConfig?.freezeOnOffscreen ?? true }, e4.volume !== void 0 && this.setVolume(e4.volume);
    let t2 = this._loadGeneration, n2 = null;
    e4.src && !e4.data && (this._srcFetchAbort = new AbortController(), n2 = this._fetchData(e4.src, this._srcFetchAbort.signal), n2.catch(() => {
    }), this._initialSrc = e4.src), this._initWasm().then(() => {
      if (t2 !== this._loadGeneration || (this._dotLottieCore = this._createCore(), this._dotLottieCore.set_autoplay(e4.autoplay ?? false), this._dotLottieCore.set_loop(e4.loop ?? false), this._dotLottieCore.set_loop_count(e4.loopCount ?? 0), this._dotLottieCore.set_mode(G(e4.mode ?? `forward`)), this._dotLottieCore.set_speed(e4.speed ?? 1), this._dotLottieCore.set_use_frame_interpolation(e4.useFrameInterpolation ?? true), e4.segment && e4.segment.length === 2 && (this._segment = [e4.segment[0], e4.segment[1]], this._dotLottieCore.set_segment(this._segment[0], this._segment[1])), this._marker = e4.marker ?? ``, this._marker && this._dotLottieCore.set_marker(this._marker), this._dotLottieCore.set_layout(e4.layout?.fit ?? `contain`, e4.layout?.align?.[0] ?? 0.5, e4.layout?.align?.[1] ?? 0.5), this._applyAssetResolver(e4.assetResolver ?? null), this._stateMachineId = e4.stateMachineId ?? ``, this._themeId = e4.themeId ?? ``, this._animationId = e4.animationId ?? ``, this._stateMachineConfig = e4.stateMachineConfig ?? null, this._onCoreCreated(), e4.backgroundColor && this.setBackgroundColor(e4.backgroundColor), this._eventManager.dispatch({ type: `ready` }), t2 !== this._loadGeneration)) return;
      let r2 = this._queuedLoad;
      r2?.data || r2?.src ? (this._queuedLoad = null, n2 && this._srcFetchAbort && !this._srcFetchAbort.signal.aborted && !r2.data && e4.src && r2.src === e4.src && (this._reusablePrefetch = { abort: this._srcFetchAbort, promise: n2, src: e4.src }), this.load(r2)) : e4.data ? this._canvas ? this._loadFromData(e4.data) : this._pendingLoad = { data: e4.data } : e4.src && (this._canvas ? this._loadFromSrc(e4.src, n2) : this._pendingLoad = { src: e4.src, dataPromise: n2 });
    }).catch((e5) => {
      let n3 = t2 !== this._loadGeneration;
      if (n3 && this._dotLottieCore === null) return;
      n3 || this._invalidateAnimationLoad();
      let r2 = n3 ? `Ready listener failed` : `Failed to load wasm module`;
      console.error(n3 ? `[dotlottie-web] Ready listener failed:` : `[dotlottie-web] Initialization failed:`, e5), this._eventManager.dispatch({ type: `loadError`, error: /* @__PURE__ */ Error(`${r2}: ${e5}`) });
    });
  }
  async _initWasm() {
    return W().load();
  }
  _createCore() {
    return new u();
  }
  _onCoreCreated() {
  }
  _setupTarget(e4, t2) {
    return this._dotLottieCore ? this._dotLottieCore.setup_sw_target(e4, t2) : false;
  }
  _drainPlayerEvents({ skipFrame: e4 = false } = {}) {
    if (this._dotLottieCore) for (; ; ) {
      let t2 = this._dotLottieCore.poll_event();
      if (t2 == null) break;
      switch (t2.type) {
        case `Load`:
          this._dotLottieCore.set_audio_volume(this._volume), setTimeout(() => this._eventManager.dispatch({ type: `load` }), 0);
          break;
        case `LoadError`:
          setTimeout(() => this._eventManager.dispatch({ type: `loadError`, error: /* @__PURE__ */ Error(`failed to load`) }), 0);
          break;
        case `Play`:
          queueMicrotask(() => this._eventManager.dispatch({ type: `play` }));
          break;
        case `Pause`:
          queueMicrotask(() => this._eventManager.dispatch({ type: `pause` }));
          break;
        case `Stop`:
          queueMicrotask(() => this._eventManager.dispatch({ type: `stop` }));
          break;
        case `Frame`: {
          let n2 = t2.frameNo ?? 0;
          e4 || queueMicrotask(() => this._eventManager.dispatch({ type: `frame`, currentFrame: n2 }));
          break;
        }
        case `Render`: {
          let n2 = t2.frameNo ?? 0;
          e4 || queueMicrotask(() => this._eventManager.dispatch({ type: `render`, currentFrame: n2 }));
          break;
        }
        case `Loop`: {
          let e5 = t2.loopCount ?? 0;
          queueMicrotask(() => this._eventManager.dispatch({ type: `loop`, loopCount: e5 }));
          break;
        }
        case `Complete`:
          queueMicrotask(() => this._eventManager.dispatch({ type: `complete` }));
      }
    }
  }
  _discardPlayerEvents() {
    for (; this._dotLottieCore?.poll_event() != null; ) ;
  }
  _drainSmEvents() {
    if (this._dotLottieCore) {
      for (; ; ) {
        let e4 = this._dotLottieCore.sm_poll_event();
        if (e4 == null) break;
        switch (e4.type) {
          case `Start`:
            queueMicrotask(() => {
              this._isStateMachineRunning = true, this._eventManager.dispatch({ type: `stateMachineStart` }), this._startAnimationLoop();
            });
            break;
          case `Stop`:
            queueMicrotask(() => {
              this._isStateMachineRunning = false, this._eventManager.dispatch({ type: `stateMachineStop` }), this._dotLottieCore?.status() !== f.Playing && this._stopAnimationLoop();
            });
            break;
          case `CustomEvent`:
            this._eventManager.dispatch({ type: `stateMachineCustomEvent`, eventName: e4.message ?? `` });
            break;
          case `BooleanInputChange`:
            this._eventManager.dispatch({ type: `stateMachineBooleanInputValueChange`, inputName: e4.name ?? ``, newValue: e4.newValue, oldValue: e4.oldValue });
            break;
          case `NumericInputChange`:
            this._eventManager.dispatch({ type: `stateMachineNumericInputValueChange`, inputName: e4.name ?? ``, newValue: e4.newValue, oldValue: e4.oldValue });
            break;
          case `StringInputChange`:
            this._eventManager.dispatch({ type: `stateMachineStringInputValueChange`, inputName: e4.name ?? ``, newValue: e4.newValue, oldValue: e4.oldValue });
            break;
          case `InputFired`:
            this._eventManager.dispatch({ type: `stateMachineInputFired`, inputName: e4.name ?? `` });
            break;
          case `Transition`:
            this._eventManager.dispatch({ type: `stateMachineTransition`, fromState: e4.previousState ?? ``, toState: e4.newState ?? `` });
            break;
          case `StateEntered`:
            this._eventManager.dispatch({ type: `stateMachineStateEntered`, state: e4.state ?? `` });
            break;
          case `StateExit`:
            this._eventManager.dispatch({ type: `stateMachineStateExit`, state: e4.state ?? `` });
            break;
          case `Error`:
            this._eventManager.dispatch({ type: `stateMachineError`, error: e4.message ?? `` });
        }
      }
      for (; ; ) {
        let e4 = this._dotLottieCore.sm_poll_internal_event();
        if (e4 == null) break;
        if (e4.type === `Message`) {
          let t2 = e4.message ?? ``;
          s && t2.startsWith(`OpenUrl: `) ? V(t2) : this._eventManager.dispatch({ type: `stateMachineInternalMessage`, message: t2 });
        }
      }
    }
  }
  _dispatchError(e4) {
    console.error(e4), this._eventManager.dispatch({ type: `loadError`, error: Error(e4) });
  }
  async _fetchData(e4, t2 = null) {
    let n2 = await fetch(e4, { signal: t2 });
    if (!n2.ok) throw Error(`Failed to fetch animation data from URL: ${e4}. ${n2.status}: ${n2.statusText}`);
    let r2 = await n2.arrayBuffer();
    return ue(r2) ? r2 : new TextDecoder().decode(r2);
  }
  _loadFromData(e4) {
    if (this._dotLottieCore === null) return;
    if (!this._canvas) {
      console.warn(`[dotlottie-web] Cannot load animation without canvas. Call setCanvas() first.`);
      return;
    }
    this._syncCanvasSize(), this._setupTarget(this._canvas.width, this._canvas.height);
    let t2 = false;
    if (typeof e4 == `string`) {
      if (t2 = this._dotLottieCore.load_animation(e4), !t2 && !fe(e4)) {
        this._discardPlayerEvents(), this._dispatchError(`Invalid Lottie JSON string: The provided string does not conform to the Lottie JSON format.`);
        return;
      }
    } else if (e4 instanceof ArrayBuffer) {
      if (!ue(e4)) {
        this._dispatchError(`Invalid dotLottie ArrayBuffer: The provided ArrayBuffer does not conform to the dotLottie format.`);
        return;
      }
      t2 = this._dotLottieCore.load_dotlottie_data(new Uint8Array(e4)), t2 && this._animationId && this._dotLottieCore.animation_id() !== this._animationId && this.manifest?.animations.some((e5) => e5.id === this._animationId) && (this._discardPlayerEvents(), t2 = this._dotLottieCore.load_animation_from_id(this._animationId));
    } else if (typeof e4 == `object`) {
      if (!fe(e4)) {
        this._dispatchError(`Invalid Lottie JSON object: The provided object does not conform to the Lottie JSON format.`);
        return;
      }
      t2 = this._dotLottieCore.load_animation(JSON.stringify(e4));
    } else {
      this._dispatchError(`Unsupported data type for animation data. Expected:
          - string (Lottie JSON),
          - ArrayBuffer (dotLottie),
          - object (Lottie JSON).
          Received: ${typeof e4}`);
      return;
    }
    if (t2) {
      if (this._renderConfig.quality !== void 0 && this._dotLottieCore.set_quality(this._renderConfig.quality), this._themeId && this._dotLottieCore.set_theme(this._themeId), this._drainPlayerEvents({ skipFrame: !!this._marker || !!this._segment }), this._marker && this._dotLottieCore.set_marker(this._marker), this._segment) {
        this._dotLottieCore.set_segment(this._segment[0], this._segment[1]);
        let e5 = he(this._dotLottieCore.mode()), t3 = e5 === `reverse` || e5 === `reverse-bounce` ? this._segment[1] : this._segment[0];
        this._dotLottieCore.set_frame(t3);
      }
      setTimeout(() => {
        this._eventManager.dispatch({ type: `frame`, currentFrame: this.currentFrame });
      }, 0), this._dotLottieCore.render(), this._drainPlayerEvents(), this._draw(), this._stateMachineId ? this.stateMachineLoad(this._stateMachineId) && this.stateMachineStart() && this._startAnimationLoop() : this._dotLottieCore.status() === f.Playing && this._startAnimationLoop(), s && this._canvas instanceof HTMLCanvasElement && (this._renderConfig.freezeOnOffscreen && (F.observe(this._canvas, this), R(this._canvas) || this.freeze()), this._renderConfig.autoResize && I.observe(this._canvas, this));
    } else this._drainPlayerEvents();
  }
  _invalidateAnimationLoad(e4 = null) {
    let t2 = this._srcFetchAbort;
    this._loadGeneration += 1, this._pendingLoad = null, this._srcFetchAbort = e4, t2 !== e4 && t2?.abort();
  }
  _loadFromSrc(e4, t2) {
    let n2 = this._loadGeneration, r2 = t2 ? this._srcFetchAbort : new AbortController();
    this._srcFetchAbort = r2, (t2 ?? this._fetchData(e4, r2?.signal)).then((e5) => {
      n2 === this._loadGeneration && this._loadFromData(e5);
    }).catch((t3) => {
      n2 === this._loadGeneration && this._dispatchError(`Failed to load animation data from URL: ${e4}. ${t3}`);
    }).finally(() => {
      n2 === this._loadGeneration && (this._srcFetchAbort = null);
    });
  }
  get buffer() {
    return this._dotLottieCore ? this._dotLottieCore.get_pixel_buffer() : null;
  }
  get activeAnimationId() {
    return this._dotLottieCore?.animation_id() ?? void 0;
  }
  get activeThemeId() {
    return this._dotLottieCore?.theme_id() ?? void 0;
  }
  get layout() {
    if (this._dotLottieCore) return { align: [this._dotLottieCore.layout_align_x(), this._dotLottieCore.layout_align_y()], fit: ge(this._dotLottieCore.layout_fit()) };
  }
  get marker() {
    return this._dotLottieCore?.current_marker() ?? ``;
  }
  get manifest() {
    try {
      let e4 = this._dotLottieCore?.manifest_string();
      if (this._dotLottieCore === null || !e4) return null;
      let t2 = JSON.parse(e4);
      return Object.keys(t2).length === 0 ? null : t2;
    } catch {
      return null;
    }
  }
  get renderConfig() {
    return this._renderConfig;
  }
  get segment() {
    if (this._dotLottieCore) return [this._dotLottieCore.segment_start(), this._dotLottieCore.segment_end()];
  }
  get loop() {
    return this._dotLottieCore?.loop_animation() ?? false;
  }
  get mode() {
    return this._dotLottieCore ? he(this._dotLottieCore.mode()) : `forward`;
  }
  get isFrozen() {
    return this._isFrozen;
  }
  get isStateMachineRunning() {
    return this._isStateMachineRunning;
  }
  get backgroundColor() {
    return this._backgroundColor ?? ``;
  }
  get autoplay() {
    return this._dotLottieCore?.autoplay() ?? false;
  }
  get useFrameInterpolation() {
    return this._dotLottieCore?.use_frame_interpolation() ?? false;
  }
  get speed() {
    return this._dotLottieCore?.speed() ?? 0;
  }
  get volume() {
    return this._volume;
  }
  get isReady() {
    return this._dotLottieCore !== null;
  }
  get isLoaded() {
    return (this._dotLottieCore?.status() ?? f.Idle) !== f.Idle;
  }
  get isPlaying() {
    return this._dotLottieCore?.status() === f.Playing;
  }
  get isPaused() {
    return this._dotLottieCore?.status() === f.Paused;
  }
  get isStopped() {
    return this._dotLottieCore?.status() === f.Stopped;
  }
  get currentFrame() {
    return this._dotLottieCore ? Math.round(this._dotLottieCore.current_frame() * 100) / 100 : 0;
  }
  get loopCount() {
    return this._dotLottieCore?.current_loop_count() ?? 0;
  }
  get totalFrames() {
    return this._dotLottieCore?.total_frames() ?? 0;
  }
  get duration() {
    return (this._dotLottieCore?.duration() ?? 0) / 1e3;
  }
  get canvas() {
    return this._canvas;
  }
  load(e4) {
    if (this._dotLottieCore === null) {
      (e4.data || e4.src) && (this._queuedLoad = e4, (e4.data || e4.src !== this._initialSrc) && this._srcFetchAbort?.abort());
      return;
    }
    this._queuedLoad = null;
    let t2 = this._reusablePrefetch;
    this._reusablePrefetch = null;
    let n2 = t2 && !e4.data && e4.src === t2.src ? t2 : null;
    (e4.data || e4.src) && this._invalidateAnimationLoad(n2?.abort ?? null), this._stopAnimationLoop(), this._cleanupCanvas(), this._isFrozen = false, this._dotLottieCore.set_autoplay(e4.autoplay ?? false), this._dotLottieCore.set_loop(e4.loop ?? false), this._dotLottieCore.set_loop_count(e4.loopCount ?? 0), this._dotLottieCore.set_mode(G(e4.mode ?? `forward`)), this._dotLottieCore.set_speed(e4.speed ?? 1), this._dotLottieCore.set_use_frame_interpolation(e4.useFrameInterpolation ?? true), e4.segment && e4.segment.length === 2 ? (this._segment = [e4.segment[0], e4.segment[1]], this._dotLottieCore.set_segment(this._segment[0], this._segment[1])) : (this._segment = null, this._dotLottieCore.clear_segment()), this._marker = e4.marker ?? ``, this._marker && !(e4.data || e4.src) ? this._dotLottieCore.set_marker(this._marker) : this._dotLottieCore.clear_marker(), this._themeId = e4.themeId ?? ``, this._animationId = e4.animationId ?? ``, this._dotLottieCore.set_layout(e4.layout?.fit ?? `contain`, e4.layout?.align?.[0] ?? 0.5, e4.layout?.align?.[1] ?? 0.5), this._applyAssetResolver(e4.assetResolver ?? null), e4.volume !== void 0 && this.setVolume(e4.volume), e4.data ? this._canvas ? this._loadFromData(e4.data) : this._pendingLoad = { data: e4.data } : e4.src && (this._canvas ? this._loadFromSrc(e4.src, n2?.promise) : this._pendingLoad = { src: e4.src, dataPromise: n2?.promise ?? null }), e4.backgroundColor && this.setBackgroundColor(e4.backgroundColor);
  }
  _draw() {
    if (this._dotLottieCore === null || this._canvas === null || (!this._context && `getContext` in this._canvas && typeof this._canvas.getContext == `function` && (!s || typeof HTMLCanvasElement < `u` && this._canvas instanceof HTMLCanvasElement || typeof OffscreenCanvas < `u` && this._canvas instanceof OffscreenCanvas) && (this._context = this._canvas.getContext(`2d`)), !this._context)) return;
    let e4 = this._dotLottieCore.get_pixel_buffer(), t2 = this._canvas.width, n2 = this._canvas.height, r2 = t2 * n2 * 4;
    if (e4.byteLength !== r2) {
      this._lastExpectedBufferSize === r2 ? this._bufferMismatchCount += 1 : (this._bufferMismatchCount = 1, this._lastExpectedBufferSize = r2), this._bufferMismatchCount === 10 && console.warn(`[dotlottie-web] Persistent buffer size mismatch detected. Expected ${r2} bytes for canvas ${t2}x${n2}, but got ${e4.byteLength} bytes. This may indicate a WASM memory allocation issue or invalid canvas dimensions.`);
      return;
    }
    this._bufferMismatchCount = 0, this._lastExpectedBufferSize = r2;
    let i2 = this._cachedImageData;
    if (i2 === null || i2.width !== t2 || i2.height !== n2 || i2.data.byteLength !== r2 || this._cachedImageDataBuffer !== e4.buffer || this._cachedImageDataByteOffset !== e4.byteOffset) {
      if (typeof ImageData > `u`) this._cachedImageData = this._context.createImageData(t2, n2);
      else {
        let r3 = new Uint8ClampedArray(e4.buffer, e4.byteOffset, e4.byteLength);
        this._cachedImageData = new ImageData(r3, t2, n2);
      }
      this._cachedImageDataBuffer = e4.buffer, this._cachedImageDataByteOffset = e4.byteOffset;
    }
    if (typeof ImageData > `u`) {
      let t3 = new Uint8ClampedArray(e4.buffer, e4.byteOffset, e4.byteLength);
      this._cachedImageData.data.set(t3);
    }
    this._context.putImageData(this._cachedImageData, 0, 0);
  }
  _cleanupCanvas() {
    this._canvas && s && this._canvas instanceof HTMLCanvasElement && (F.unobserve(this._canvas), I.unobserve(this._canvas), this._cleanupStateMachineListeners());
  }
  _initializeCanvas() {
    this._setupRendererOnCanvas(), this._canvas && s && this._canvas instanceof HTMLCanvasElement && this.isLoaded && (this._renderConfig.freezeOnOffscreen && (F.observe(this._canvas, this), R(this._canvas) || this.freeze()), this._renderConfig.autoResize && I.observe(this._canvas, this), this._isStateMachineRunning && this._setupStateMachineListeners()), this._canvas && this._dotLottieCore && this.isLoaded && this._setupTarget(this._canvas.width, this._canvas.height) && (this._dotLottieCore.render(), this._draw());
  }
  _setupRendererOnCanvas() {
    this._context = null;
  }
  _stopAnimationLoop() {
    this._animationFrameId !== null && (this._frameManager.cancelAnimationFrame(this._animationFrameId), this._animationFrameId = null), this._lastFrameTime = null;
  }
  _startAnimationLoop() {
    this._animationFrameId === null && this._dotLottieCore && !this._isFrozen && (this._dotLottieCore.status() === f.Playing || this._isStateMachineRunning) && (this._animationFrameId = this._frameManager.requestAnimationFrame(this._boundAnimationLoop));
  }
  _animationLoop(e4) {
    if (this._dotLottieCore === null || this._dotLottieCore.status() !== f.Playing && !this._isStateMachineRunning) {
      this._stopAnimationLoop();
      return;
    }
    let t2 = this._animationFrameId;
    try {
      let n2 = this._lastFrameTime === null ? 0 : e4 - this._lastFrameTime;
      this._lastFrameTime = e4;
      let r2 = this._isStateMachineRunning ? this._dotLottieCore.sm_tick(n2) : this._dotLottieCore.tick(n2);
      this._isStateMachineRunning ? this._drainSmEvents() : this._drainPlayerEvents(), r2 && this._draw(), this._animationFrameId === t2 && (this._animationFrameId = this._frameManager.requestAnimationFrame(this._boundAnimationLoop));
    } catch (e5) {
      console.error(`Error in animation frame:`, e5), this._eventManager.dispatch({ type: `renderError`, error: e5 }), e5 instanceof WebAssembly.RuntimeError && this.destroy();
    }
  }
  play() {
    if (this._dotLottieCore === null || !this.isLoaded) return;
    this._stopAnimationLoop();
    let e4 = this._dotLottieCore.play();
    this._drainPlayerEvents(), (e4 || this._dotLottieCore.status() === f.Playing) && (this._isFrozen = false, this._startAnimationLoop()), this._canvas && s && this._canvas instanceof HTMLCanvasElement && this._renderConfig.freezeOnOffscreen && !R(this._canvas) && this.freeze();
  }
  pause() {
    this._dotLottieCore !== null && (this._dotLottieCore.pause(), this._drainPlayerEvents(), this._stopAnimationLoop());
  }
  stop() {
    if (this._dotLottieCore === null) return;
    let e4 = this._dotLottieCore.stop();
    this._drainPlayerEvents(), this._stopAnimationLoop(), e4 && (this._eventManager.dispatch({ type: `frame`, currentFrame: this.currentFrame }), this._dotLottieCore.render(), this._draw());
  }
  setFrame(e4) {
    if (this._dotLottieCore !== null && this._dotLottieCore.set_frame(e4)) {
      let e5 = this._dotLottieCore.render();
      this._drainPlayerEvents(), e5 && this._draw();
    }
  }
  setSpeed(e4) {
    this._dotLottieCore !== null && this._dotLottieCore.set_speed(e4);
  }
  setVolume(e4) {
    Number.isNaN(e4) || (this._volume = Math.min(Math.max(e4, 0), 1), this._dotLottieCore?.set_audio_volume(this._volume));
  }
  setBackgroundColor(e4) {
    if (this._dotLottieCore !== null) {
      if (s && this._canvas instanceof HTMLCanvasElement) this._canvas.style.backgroundColor = e4;
      else {
        let [t2, n2, r2, i2] = le(e4);
        this._dotLottieCore.set_background(t2, n2, r2, i2);
      }
      this._backgroundColor = e4;
    }
  }
  setLoop(e4) {
    this._dotLottieCore !== null && this._dotLottieCore.set_loop(e4);
  }
  setLoopCount(e4) {
    this._dotLottieCore !== null && this._dotLottieCore.set_loop_count(e4);
  }
  setUseFrameInterpolation(e4) {
    this._dotLottieCore !== null && this._dotLottieCore.set_use_frame_interpolation(e4);
  }
  _applyAssetResolver(e4) {
    this._dotLottieCore !== null && (e4 === null ? this._dotLottieCore.set_asset_resolver(null) : this._dotLottieCore.set_asset_resolver((t2) => {
      try {
        return e4(t2) ?? null;
      } catch (e5) {
        return console.error(`[dotlottie-web] assetResolver threw for "${t2}":`, e5), null;
      }
    }));
  }
  addEventListener(e4, t2) {
    this._eventManager.addEventListener(e4, t2);
  }
  removeEventListener(e4, t2) {
    this._eventManager.removeEventListener(e4, t2);
  }
  destroy() {
    this._queuedLoad = null, this._reusablePrefetch = null, this._invalidateAnimationLoad(), this._stopAnimationLoop(), this._isStateMachineRunning = false, this._cleanupCanvas();
    let e4 = this._dotLottieCore;
    if (this._dotLottieCore = null, this._context = null, e4) try {
      e4.free();
    } catch (e5) {
      console.warn(`[dotlottie-web] Error freeing wasm core during destroy:`, e5);
    }
    this._eventManager.dispatch({ type: `destroy` }), this._eventManager.removeAllEventListeners(), this._cleanupStateMachineListeners();
  }
  freeze() {
    this._animationFrameId !== null && (this._stopAnimationLoop(), this._isFrozen = true, this._eventManager.dispatch({ type: `freeze` }));
  }
  unfreeze() {
    this._isFrozen && (this._isFrozen = false, this._eventManager.dispatch({ type: `unfreeze` }), this._startAnimationLoop());
  }
  _syncCanvasSize() {
    if (!(s && this._canvas instanceof HTMLCanvasElement)) return;
    let e4 = this._renderConfig.devicePixelRatio || window.devicePixelRatio || 1, { height: t2, width: n2 } = this._canvas.getBoundingClientRect();
    t2 !== 0 && n2 !== 0 && (this._canvas.width = n2 * e4, this._canvas.height = t2 * e4);
  }
  resize() {
    this._dotLottieCore && this.isLoaded && this._canvas && (this._syncCanvasSize(), this._setupTarget(this._canvas.width, this._canvas.height) && (this._dotLottieCore.render(), this._draw()));
  }
  setCanvas(e4) {
    if (e4 && this._canvas !== e4 && (this._canvas && this._cleanupCanvas(), this._canvas = e4, this._initializeCanvas(), this._pendingLoad)) {
      let e5 = this._pendingLoad;
      this._pendingLoad = null, e5.data ? this._loadFromData(e5.data) : e5.src && this._loadFromSrc(e5.src, e5.dataPromise);
    }
  }
  setTransform(e4) {
    if (!this._dotLottieCore) return false;
    let t2 = this._dotLottieCore.set_transform(new Float32Array(e4));
    return t2 && this._dotLottieCore.render() && this._draw(), t2;
  }
  getTransform() {
    if (!this._dotLottieCore) return;
    let e4 = this._dotLottieCore.get_transform();
    return Array.from(e4);
  }
  setSegment(e4, t2) {
    this._dotLottieCore !== null && (this._segment = [e4, t2], this._dotLottieCore.set_segment(e4, t2));
  }
  resetSegment() {
    this._dotLottieCore !== null && (this._segment = null, this._dotLottieCore.clear_segment());
  }
  setMode(e4) {
    this._dotLottieCore !== null && this._dotLottieCore.set_mode(G(e4));
  }
  setRenderConfig(e4) {
    let { devicePixelRatio: t2, freezeOnOffscreen: n2, quality: r2, ...i2 } = e4, a2 = this._renderConfig.freezeOnOffscreen ?? true;
    this._renderConfig = { ...this._renderConfig, ...i2, devicePixelRatio: t2 || L(), freezeOnOffscreen: n2 ?? this._renderConfig.freezeOnOffscreen ?? true, ...r2 !== void 0 && { quality: r2 } }, r2 !== void 0 && this._dotLottieCore && this._dotLottieCore.set_quality(r2), s && this._canvas instanceof HTMLCanvasElement && (this._renderConfig.autoResize ? I.observe(this._canvas, this) : I.unobserve(this._canvas), this._renderConfig.freezeOnOffscreen ? (F.observe(this._canvas, this), R(this._canvas) || this.freeze()) : (F.unobserve(this._canvas), a2 && this._isFrozen && this.unfreeze()));
  }
  loadAnimation(e4) {
    this._dotLottieCore !== null && this._dotLottieCore.animation_id() !== e4 && this._canvas && (this._syncCanvasSize(), this._setupTarget(this._canvas.width, this._canvas.height), this._dotLottieCore.load_animation_from_id(e4) ? (this._renderConfig.quality !== void 0 && this._dotLottieCore.set_quality(this._renderConfig.quality), this._drainPlayerEvents(), this._dotLottieCore.render(), this._draw()) : this._dispatchError(`Failed to load animation with id: ${e4}`));
  }
  setMarker(e4) {
    this._dotLottieCore !== null && (this.isLoaded ? this.markers().some((t2) => t2.name === e4) ? (this._marker = e4, this._dotLottieCore.set_marker(e4)) : (this._marker = ``, this._segment = null, this._dotLottieCore.clear_marker(), this._dotLottieCore.clear_segment()) : this._marker = e4);
  }
  markers() {
    let e4 = this._dotLottieCore?.markers();
    return e4 && Array.isArray(e4) ? e4 : [];
  }
  setTheme(e4) {
    if (this._dotLottieCore === null) return false;
    let t2 = this._dotLottieCore.set_theme(e4);
    return t2 && (this._dotLottieCore.render(), this._draw()), t2;
  }
  resetTheme() {
    if (this._dotLottieCore === null) return false;
    let e4 = this._dotLottieCore.reset_theme();
    return e4 && (this._dotLottieCore.render(), this._draw()), e4;
  }
  setThemeData(e4) {
    if (this._dotLottieCore === null) return false;
    let t2 = typeof e4 == `string` ? e4 : JSON.stringify(e4), n2 = this._dotLottieCore.set_theme_data(t2);
    return n2 && (this._dotLottieCore.render(), this._draw()), n2;
  }
  setSlots(e4) {
    this._dotLottieCore !== null && this._dotLottieCore.set_slots_str(JSON.stringify(e4)) && (this._dotLottieCore.render(), this._draw());
  }
  _isKeyframeArray(e4) {
    return Array.isArray(e4) && e4.length > 0 && typeof e4[0] == `object` && e4[0] !== null && `t` in e4[0] && `s` in e4[0];
  }
  getSlotIds() {
    if (!this._dotLottieCore) return [];
    let e4 = this._dotLottieCore.get_slot_ids();
    return Array.isArray(e4) ? e4 : [];
  }
  getSlotType(e4) {
    if (!this._dotLottieCore) return;
    let t2 = this._dotLottieCore.get_slot_type(e4);
    if (t2) return t2;
  }
  getSlot(e4) {
    if (!this._dotLottieCore) return;
    let t2 = this._dotLottieCore.get_slot_str(e4);
    if (t2) try {
      return JSON.parse(t2);
    } catch {
      return;
    }
  }
  getSlots() {
    if (!this._dotLottieCore) return {};
    try {
      return JSON.parse(this._dotLottieCore.get_slots_str());
    } catch {
      return {};
    }
  }
  setColorSlot(e4, t2) {
    if (this._dotLottieCore === null) return false;
    let n2 = this._isKeyframeArray(t2), r2 = JSON.stringify({ a: +!!n2, k: t2 }), i2 = this._dotLottieCore.set_slot_str(e4, r2);
    return this._dotLottieCore.render(), this._draw(), i2;
  }
  setScalarSlot(e4, t2) {
    if (this._dotLottieCore === null) return false;
    let n2 = JSON.stringify({ a: typeof t2 == `number` ? 0 : 1, k: t2 }), r2 = this._dotLottieCore.set_slot_str(e4, n2);
    return this._dotLottieCore.render(), this._draw(), r2;
  }
  setVectorSlot(e4, t2) {
    if (this._dotLottieCore === null) return false;
    let n2 = this._isKeyframeArray(t2), r2 = JSON.stringify({ a: +!!n2, k: t2 }), i2 = this._dotLottieCore.set_slot_str(e4, r2);
    return this._dotLottieCore.render(), this._draw(), i2;
  }
  setGradientSlot(e4, t2, n2) {
    if (this._dotLottieCore === null) return false;
    let r2 = this._isKeyframeArray(t2), i2 = JSON.stringify({ k: { a: +!!r2, k: t2 }, p: n2 }), a2 = this._dotLottieCore.set_slot_str(e4, i2);
    return this._dotLottieCore.render(), this._draw(), a2;
  }
  setBezierPathSlot(e4, t2) {
    if (this._dotLottieCore === null) return false;
    let n2 = (e5) => {
      let t3 = e5.v.map(() => [0, 0]);
      return { i: e5.i ?? t3, o: e5.o ?? t3, v: e5.v, c: e5.c ?? false };
    }, r2 = JSON.stringify(Array.isArray(t2) ? { a: 1, k: t2.map((e5) => ({ ...e5, s: [n2(e5.s)] })) } : { a: 0, k: n2(t2) }), i2 = this._dotLottieCore.set_slot_str(e4, r2);
    return this._dotLottieCore.render(), this._draw(), i2;
  }
  setTextSlot(e4, t2) {
    if (this._dotLottieCore === null) return false;
    let n2 = this._dotLottieCore.get_slot_str(e4), r2 = t2;
    if (n2) {
      let e5 = JSON.parse(n2);
      if (e5 && `k` in e5 && Array.isArray(e5.k)) {
        let n3 = e5.k[0];
        `s` in n3 && typeof n3.s == `object` && (r2 = { ...n3.s, ...t2 });
      }
    }
    let i2 = JSON.stringify({ a: 0, k: [{ t: 0, s: r2 }] }), a2 = this._dotLottieCore.set_slot_str(e4, i2);
    return this._dotLottieCore.render(), this._draw(), a2;
  }
  async setImageSlot(e4, t2) {
    if (this._dotLottieCore === null) return false;
    let n2 = this._loadGeneration, r2 = await B(t2);
    if (this._dotLottieCore === null || n2 !== this._loadGeneration) return false;
    let i2 = this._dotLottieCore.set_image_slot(e4, r2);
    return this._dotLottieCore.render(), this._draw(), i2;
  }
  resetSlot(e4) {
    if (this._dotLottieCore === null) return false;
    let t2 = this._dotLottieCore.reset_slot(e4);
    return this._dotLottieCore.render(), this._draw(), t2;
  }
  clearSlot(e4) {
    if (this._dotLottieCore === null) return false;
    let t2 = this._dotLottieCore.clear_slot(e4);
    return this._dotLottieCore.render(), this._draw(), t2;
  }
  resetSlots() {
    if (this._dotLottieCore === null) return false;
    let e4 = this._dotLottieCore.reset_slots();
    return this._dotLottieCore.render(), this._draw(), e4;
  }
  clearSlots() {
    if (this._dotLottieCore === null) return false;
    let e4 = this._dotLottieCore.clear_slots();
    return this._dotLottieCore.render(), this._draw(), e4;
  }
  setLayout(e4) {
    this._dotLottieCore !== null && this._dotLottieCore.set_layout(e4.fit ?? `contain`, e4.align?.[0] ?? 0.5, e4.align?.[1] ?? 0.5);
  }
  setViewport(e4, t2, n2, r2) {
    return this._dotLottieCore !== null && this._dotLottieCore.set_viewport(e4, t2, n2, r2);
  }
  static setWasmUrl(e4) {
    W().setWasmUrl(e4);
  }
  static preload() {
    return W().load();
  }
  static async registerFont(e4, t2) {
    try {
      await W().load();
      let n2;
      if (typeof t2 == `string`) {
        let e5 = await fetch(t2);
        if (!e5.ok) return console.error(`Failed to fetch font from URL: ${t2}. Status: ${e5.status}`), false;
        n2 = new Uint8Array(await e5.arrayBuffer());
      } else n2 = t2 instanceof Uint8Array ? t2 : new Uint8Array(t2);
      let r2 = p(e4, n2);
      return r2 || console.error(`Failed to register font "${e4}". Font data may be invalid.`), r2;
    } catch (t3) {
      return console.error(`Error registering font "${e4}":`, t3), false;
    }
  }
  animationSize() {
    let e4 = this._dotLottieCore?.animation_size();
    return { width: e4?.[0] ?? 0, height: e4?.[1] ?? 0 };
  }
  stateMachineLoad(e4) {
    return this._dotLottieCore ? this._dotLottieCore.state_machine_load_from_id(e4) : false;
  }
  stateMachineLoadData(e4) {
    return this._dotLottieCore ? this._dotLottieCore.state_machine_load(e4) : false;
  }
  stateMachineSetConfig(e4) {
    this._stateMachineConfig = e4;
  }
  stateMachineStart() {
    if (this._dotLottieCore === null) return false;
    let e4 = this._dotLottieCore.sm_start(this._stateMachineConfig?.openUrlPolicy?.requireUserInteraction ?? true, this._stateMachineConfig?.openUrlPolicy?.whitelist ?? []);
    return this._drainSmEvents(), e4 && (this._isStateMachineRunning = true, this._setupStateMachineListeners(), this._startAnimationLoop()), e4;
  }
  stateMachineStop() {
    if (!this._dotLottieCore) return false;
    let e4 = this._dotLottieCore.sm_stop();
    return this._drainSmEvents(), e4 && (this._isStateMachineRunning = false, this._cleanupStateMachineListeners(), this._dotLottieCore.status() !== f.Playing && this._stopAnimationLoop()), e4;
  }
  stateMachineGetStatus() {
    return this._dotLottieCore?.sm_status() ?? ``;
  }
  stateMachineGetCurrentState() {
    return this._dotLottieCore?.sm_current_state() ?? ``;
  }
  stateMachineGetActiveId() {
    return this._dotLottieCore?.state_machine_id() ?? ``;
  }
  stateMachineOverrideState(e4, t2 = false) {
    return this._dotLottieCore?.sm_override_current_state(e4, t2) ?? false;
  }
  stateMachineSetSeed(e4) {
    return this._dotLottieCore?.sm_set_seed(BigInt(Math.trunc(e4))) ?? false;
  }
  stateMachineGet(e4) {
    return this._dotLottieCore?.get_state_machine(e4) ?? ``;
  }
  stateMachineGetListeners() {
    if (!this._dotLottieCore) return [];
    let e4 = this._dotLottieCore.sm_framework_setup();
    return Array.isArray(e4) ? e4 : [];
  }
  stateMachineSetBooleanInput(e4, t2) {
    return this._dotLottieCore?.sm_set_boolean_input(e4, t2) ?? false;
  }
  stateMachineSetNumericInput(e4, t2) {
    return this._dotLottieCore?.sm_set_numeric_input(e4, t2) ?? false;
  }
  stateMachineSetStringInput(e4, t2) {
    return this._dotLottieCore?.sm_set_string_input(e4, t2) ?? false;
  }
  stateMachineGetBooleanInput(e4) {
    return this._dotLottieCore?.sm_get_boolean_input(e4) ?? void 0;
  }
  stateMachineGetNumericInput(e4) {
    return this._dotLottieCore?.sm_get_numeric_input(e4) ?? void 0;
  }
  stateMachineGetStringInput(e4) {
    return this._dotLottieCore?.sm_get_string_input(e4) ?? void 0;
  }
  stateMachineGetInputs() {
    if (!this._dotLottieCore) return [];
    let e4 = this._dotLottieCore.sm_get_inputs();
    return Array.isArray(e4) ? e4 : [];
  }
  stateMachineResetInput(e4) {
    this._dotLottieCore?.sm_reset_input(e4);
  }
  stateMachineFireEvent(e4) {
    this._dotLottieCore?.sm_fire(e4);
  }
  stateMachinePostClickEvent(e4, t2) {
    this._dotLottieCore?.sm_post_click(e4, t2);
  }
  stateMachinePostPointerUpEvent(e4, t2) {
    this._dotLottieCore?.sm_post_pointer_up(e4, t2);
  }
  stateMachinePostPointerDownEvent(e4, t2) {
    this._dotLottieCore?.sm_post_pointer_down(e4, t2);
  }
  stateMachinePostPointerMoveEvent(e4, t2) {
    this._dotLottieCore?.sm_post_pointer_move(e4, t2);
  }
  stateMachinePostPointerEnterEvent(e4, t2) {
    this._dotLottieCore?.sm_post_pointer_enter(e4, t2);
  }
  stateMachinePostPointerExitEvent(e4, t2) {
    this._dotLottieCore?.sm_post_pointer_exit(e4, t2);
  }
  _onClick(e4) {
    let t2 = z(e4);
    t2 && this.stateMachinePostClickEvent(t2.x, t2.y);
  }
  _onPointerUp(e4) {
    let t2 = z(e4);
    t2 && this.stateMachinePostPointerUpEvent(t2.x, t2.y);
  }
  _onPointerDown(e4) {
    let t2 = z(e4);
    t2 && this.stateMachinePostPointerDownEvent(t2.x, t2.y);
  }
  _onPointerMove(e4) {
    let t2 = z(e4);
    t2 && this.stateMachinePostPointerMoveEvent(t2.x, t2.y);
  }
  _onPointerEnter(e4) {
    let t2 = z(e4);
    t2 && this.stateMachinePostPointerEnterEvent(t2.x, t2.y);
  }
  _onPointerLeave(e4) {
    let t2 = z(e4);
    t2 && this.stateMachinePostPointerExitEvent(t2.x, t2.y);
  }
  _setupStateMachineListeners() {
    if (s && this._canvas instanceof HTMLCanvasElement && this._dotLottieCore !== null && this.isLoaded) {
      let e4 = this.stateMachineGetListeners();
      this._cleanupStateMachineListeners(), e4.includes(`Click`) && (this._boundOnClick = this._onClick.bind(this), this._canvas.addEventListener(`click`, this._boundOnClick)), e4.includes(`PointerUp`) && (this._boundOnPointerUp = this._onPointerUp.bind(this), this._canvas.addEventListener(`pointerup`, this._boundOnPointerUp)), e4.includes(`PointerDown`) && (this._boundOnPointerDown = this._onPointerDown.bind(this), this._canvas.addEventListener(`pointerdown`, this._boundOnPointerDown)), e4.includes(`PointerMove`) && (this._boundOnPointerMove = this._onPointerMove.bind(this), this._canvas.addEventListener(`pointermove`, this._boundOnPointerMove)), e4.includes(`PointerEnter`) && (this._boundOnPointerEnter = this._onPointerEnter.bind(this), this._canvas.addEventListener(`pointerenter`, this._boundOnPointerEnter)), e4.includes(`PointerExit`) && (this._boundOnPointerLeave = this._onPointerLeave.bind(this), this._canvas.addEventListener(`pointerleave`, this._boundOnPointerLeave));
    }
  }
  _cleanupStateMachineListeners() {
    s && this._canvas instanceof HTMLCanvasElement && (this._boundOnClick && (this._canvas.removeEventListener(`click`, this._boundOnClick), this._boundOnClick = null), this._boundOnPointerUp && (this._canvas.removeEventListener(`pointerup`, this._boundOnPointerUp), this._boundOnPointerUp = null), this._boundOnPointerDown && (this._canvas.removeEventListener(`pointerdown`, this._boundOnPointerDown), this._boundOnPointerDown = null), this._boundOnPointerMove && (this._canvas.removeEventListener(`pointermove`, this._boundOnPointerMove), this._boundOnPointerMove = null), this._boundOnPointerEnter && (this._canvas.removeEventListener(`pointerenter`, this._boundOnPointerEnter), this._boundOnPointerEnter = null), this._boundOnPointerLeave && (this._canvas.removeEventListener(`pointerleave`, this._boundOnPointerLeave), this._boundOnPointerLeave = null));
  }
};

// <stdin>
_e.setWasmUrl("/runtime/dotlottie-player.wasm");
new _e({ canvas: document.querySelector("canvas"), src: "/fixtures/hamster.lottie", autoplay: true, loop: true });
