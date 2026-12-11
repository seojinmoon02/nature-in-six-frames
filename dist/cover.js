const coverMenu = document.querySelector(".cover-menu");

coverMenu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    coverMenu.open = false;
  });
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && coverMenu.open) {
    coverMenu.open = false;
    coverMenu.querySelector("summary").focus();
  }
});

document.addEventListener("click", event => {
  if (coverMenu.open && !coverMenu.contains(event.target)) coverMenu.open = false;
});

const intro = document.querySelector(".hero-intro-marquee");
if (intro) {
  const track = intro.querySelector(".hero-intro-track");
  const motionToggle = intro.querySelector(".hero-intro-motion");
  const repeat = track.firstElementChild.cloneNode(true);
  repeat.setAttribute("aria-hidden", "true");
  track.appendChild(repeat);
  intro.classList.add("is-moving");
  motionToggle.hidden = false;

  motionToggle.addEventListener("click", () => {
    const paused = intro.classList.toggle("is-paused");
    motionToggle.setAttribute("aria-pressed", String(paused));
  });
}
