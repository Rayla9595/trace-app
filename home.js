// Plays the sample video of the shown language, muted and looping. With Reduce Motion on, it stays on its first
// frame (the poster), and stops if the setting comes on while it plays.
(function () {
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  function sync() {
    var videos = document.querySelectorAll("video[data-loop]");
    for (var i = 0; i < videos.length; i++) {
      var v = videos[i];
      if (v.offsetParent !== null && !reduce.matches) {
        var played = v.play();
        if (played && played.catch) played.catch(function () {});
      } else {
        v.pause();
      }
    }
  }
  document.addEventListener("DOMContentLoaded", sync);
  if (reduce.addEventListener) reduce.addEventListener("change", sync);
})();
