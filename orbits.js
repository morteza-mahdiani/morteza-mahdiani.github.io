const orbits = document.querySelector(".orbits");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let started = false;

function updateMotion() {
  if (reducedMotion.matches) {
    orbits.pauseAnimations();
    orbits.setCurrentTime(0);
    orbits.classList.remove("is-animated");
    return;
  }

  if (!started) {
    for (const motion of orbits.querySelectorAll("animateMotion, animateTransform, animate")) {
      motion.beginElement();
    }
    started = true;
  }

  orbits.classList.add("is-animated");
  orbits.unpauseAnimations();
}

if (orbits && typeof orbits.pauseAnimations === "function" &&
    typeof orbits.querySelector("animateMotion")?.beginElement === "function") {
  reducedMotion.addEventListener("change", updateMotion);
  updateMotion();
}
