const preview = document.querySelector("#type-input");
const slider = document.querySelector("#type-size");
const size = document.querySelector("#size-value");
const alignment = document.querySelector("#type-align");
const filters = [...document.querySelectorAll("[data-glyph-set]")];
const list = document.querySelector("#glyph-list");
const count = document.querySelector("#glyph-count");
const characters = [...thesettGlyphs];
const sets = {
  letters: characters.filter(character => /^[A-Za-z]$/.test(character)),
  symbols: characters.filter(character => /^[0-9\p{P}\p{S}]$/u.test(character)),
  all: characters,
};

function updateSize() {
  const pixels = `${slider.value}px`;
  preview.style.setProperty("--preview-size", pixels);
  size.value = `${slider.value} px`;
}

function updateAlignment() {
  preview.style.setProperty("--preview-align", alignment.value);
}

const editorStyle = getComputedStyle(preview);
const editorWidth = preview.clientWidth - parseFloat(editorStyle.paddingLeft) - parseFloat(editorStyle.paddingRight);
slider.value = Math.min(108, Math.max(40, Math.round(editorWidth * 0.085)));
updateSize();
slider.addEventListener("input", updateSize);
if (alignment) {
  updateAlignment();
  alignment.addEventListener("change", updateAlignment);
}

function showGlyphs(filter) {
  const glyphs = sets[filter.dataset.glyphSet];
  const tiles = glyphs.map(character => {
    const tile = document.createElement("li");
    const example = document.createElement("span");
    const code = document.createElement("span");
    example.className = "glyph-character";
    example.textContent = /^\p{M}$/u.test(character) ? `◌${character}` : character;
    code.className = "glyph-code";
    code.textContent = `U+${character.codePointAt(0).toString(16).toUpperCase().padStart(4, "0")}`;
    tile.append(example, code);
    return tile;
  });
  list.replaceChildren(...tiles);
  count.textContent = `${glyphs.length.toLocaleString("ko-KR")}자`;
  for (const button of filters) button.setAttribute("aria-pressed", String(button === filter));
}

for (const filter of filters) filter.addEventListener("click", () => showGlyphs(filter));
showGlyphs(filters[0]);
