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
