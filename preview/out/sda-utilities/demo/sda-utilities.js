// ../quarantine/low_depth/02_scroll_transitions__bramus__sda-utilities/src/track-progress.js
var trackProgress = (animation, cb, precision = 5) => {
  let currentProgress = null;
  const updateProgress = () => {
    if (animation && animation.currentTime !== null) {
      let newProgress = "overallProgress" in animation ? animation.overallProgress : animation.effect.getComputedTiming().progress;
      if (animation.playState === "finished") newProgress = 1;
      newProgress = Math.max(0, Math.min(1, newProgress)).toFixed(precision);
      if (newProgress !== currentProgress) {
        currentProgress = newProgress;
        cb(currentProgress);
      }
    }
  };
  if (animation.timeline instanceof ScrollTimeline) {
    const $scroller = animation.timeline.source == document.documentElement ? document : animation.timeline.source;
    updateProgress();
    $scroller.addEventListener("scroll", updateProgress);
  } else {
    const rafUpdateProgress = () => {
      updateProgress();
      requestAnimationFrame(rafUpdateProgress);
    };
    requestAnimationFrame(rafUpdateProgress);
  }
};
var track_progress_default = trackProgress;

// ../quarantine/low_depth/02_scroll_transitions__bramus__sda-utilities/src/run-once.js
var runOnce = ($el, animationName = null) => {
  const animations = $el.getAnimations();
  const shouldAnimationBeStopped = (animation, animationName2 = null) => {
    if (!(animation.timeline instanceof ScrollTimeline)) return false;
    if (animationName2 === null) {
      return true;
    }
    return animation.animationName === animationName2;
  };
  $el.addEventListener("animationend", (e) => {
    if (e.elapsedTime == 0) return;
    const animation = animations.find((a) => a.animationName == e.animationName);
    if (shouldAnimationBeStopped(animation, animationName)) {
      if (!["forwards", "both"].includes(animation.effect.getComputedTiming().fill)) {
        console.warn(`The fillMode for the animation \u201C${animationName}\u201D is not set to \`forwards\`. This can cause a glitch when removing the animation.`);
      }
      animation.commitStyles();
      animation.cancel();
    }
  });
};
var run_once_default = runOnce;
export {
  run_once_default as runOnce,
  track_progress_default as trackProgress
};
