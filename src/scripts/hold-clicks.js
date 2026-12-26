// When a press changes what is under the pointer, or moves focus to a link, the second half of a double press
// would act on what is there now. holdClicks() makes the page ignore presses for a moment.
let until = 0;
addEventListener('click', e => {
  if (e.timeStamp < until) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);
export function holdClicks() { until = performance.now() + 400; }
