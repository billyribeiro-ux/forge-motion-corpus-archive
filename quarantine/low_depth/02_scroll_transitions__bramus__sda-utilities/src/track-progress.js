const trackProgress = (animation, cb, precision = 5) => {
	let currentProgress = null;

	const updateProgress = () => {
		if (animation && animation.currentTime !== null) {
			let newProgress = ("overallProgress" in animation) ? animation.overallProgress : animation.effect.getComputedTiming().progress;

			// Finished = 100% of the animation
			if (animation.playState === 'finished') newProgress = 1;

			// Clamp between 0% and 100% and round to precision
			newProgress = Math.max(0.0, Math.min(1.0, newProgress)).toFixed(precision);

			if (newProgress !== currentProgress) {
				currentProgress = newProgress;
				cb(currentProgress);
			}
		}
	};

	if (animation.timeline instanceof ScrollTimeline) {
		const $scroller = animation.timeline.source == document.documentElement ? document : animation.timeline.source;
		updateProgress();
		$scroller.addEventListener('scroll', updateProgress);
	} else {
		const rafUpdateProgress = () => {
			updateProgress();
			requestAnimationFrame(rafUpdateProgress);
		};
		requestAnimationFrame(rafUpdateProgress);
	}
};

export default trackProgress;
