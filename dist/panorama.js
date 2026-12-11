const natureScene = document.querySelector(".nature-scene");
const natureTiles = [...natureScene.querySelectorAll(".nature-tiles img")];
const natureBlend = natureScene.querySelector(".nature-blend");
const grassland = natureScene.querySelector(".nature-panorama");
const natureReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function blendNatureTiles() {
  const { width, height } = natureScene.getBoundingClientRect();
  const density = Math.min(window.devicePixelRatio || 1, 2);
  natureBlend.width = Math.max(1, Math.round(width * density));
  natureBlend.height = Math.max(1, Math.round(height * density));

  const output = natureBlend.getContext("2d");
  const tile = document.createElement("canvas");
  tile.height = natureBlend.height;
  const layer = tile.getContext("2d");
  if (!output || !layer) throw new Error("Panorama canvas unavailable");
  output.fillStyle = "#000";
  output.fillRect(0, 0, natureBlend.width, natureBlend.height);

  const tileWidth = natureBlend.width / natureTiles.length;
  const overlap = tileWidth * 0.24;

  natureTiles.forEach((image, index) => {
    const left = Math.round(index === 0 ? 0 : index * tileWidth - overlap);
    const right = Math.round(index === natureTiles.length - 1 ? natureBlend.width : (index + 1) * tileWidth + overlap);
    tile.width = right - left;
    layer.imageSmoothingQuality = "high";
    const scale = Math.max(tile.width / image.naturalWidth, tile.height / image.naturalHeight);
    const scaledWidth = image.naturalWidth * scale;
    const scaledHeight = image.naturalHeight * scale;
    layer.drawImage(image, (tile.width - scaledWidth) / 2, (tile.height - scaledHeight) / 2, scaledWidth, scaledHeight);

    if (index > 0) {
      // Feather the incoming photo over the preceding photo at each seam.
      const overlapEnd = Math.round(index * tileWidth + overlap) - left - 1;
      const feather = layer.createLinearGradient(0, 0, Math.max(1, overlapEnd), 0);
      feather.addColorStop(0, "transparent");
      feather.addColorStop(1, "#000");
      layer.globalCompositeOperation = "destination-in";
      layer.fillStyle = feather;
      layer.fillRect(0, 0, tile.width, tile.height);
    }
    output.drawImage(tile, left, 0);
  });
}

function setNaturePhase(phase) {
  natureScene.dataset.phase = phase;
}

function natureDuration(name) {
  return parseFloat(getComputedStyle(natureScene).getPropertyValue(name)) || 0;
}

function waitForNature(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

async function playNatureSequence() {
  const grasslandReady = grassland.decode().then(() => true, () => false);
  try {
    await Promise.all(natureTiles.map(image => image.decode()));
    setNaturePhase("revealing");
    const revealTime = natureDuration("--reveal-duration") + natureDuration("--reveal-step") * (natureTiles.length - 1);
    await waitForNature(revealTime + 280);

    setNaturePhase("framing");
    await waitForNature(natureDuration("--frame-duration") + 130);

    blendNatureTiles();
    setNaturePhase("merging");
    await waitForNature(natureDuration("--merge-duration") + 50);
    if (await grasslandReady) {
      setNaturePhase("dissolving");
      const transitions = typeof grassland.getAnimations === "function" ? grassland.getAnimations() : [];
      if (transitions.length) {
        await Promise.allSettled(transitions.map(transition => transition.finished));
      } else {
        await waitForNature(natureDuration("--dissolve-duration") + 100);
      }
      setNaturePhase("panorama");
    }
  } catch {
    setNaturePhase(await grasslandReady ? "panorama" : "framing");
  }
}

if (!natureReducedMotion.matches && "IntersectionObserver" in window && typeof grassland.decode === "function") {
  natureTiles.forEach((image, index) => image.style.setProperty("--reveal-order", index));
  const threshold = 0.32;
  setNaturePhase("waiting");
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.intersectionRatio >= threshold)) return;
    observer.disconnect();
    if (natureReducedMotion.matches) setNaturePhase("panorama");
    else playNatureSequence();
  }, { threshold });
  observer.observe(natureScene);
} else {
  setNaturePhase("panorama");
}
