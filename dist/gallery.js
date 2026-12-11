const photos = [
  {
    file: "wildflowers", label: "들꽃",
    factKo: "어떤 꽃은 벌이 볼 수 있는 자외선 무늬로 꿀이 있는 곳을 알려줘요.",
    factEn: "Some flowers have ultraviolet patterns that guide bees to nectar.",
  },
  {
    file: "zebras", label: "얼룩말",
    factKo: "얼룩말의 줄무늬에는 피를 빠는 파리의 착륙을 방해하는 효과가 있어요.",
    factEn: "A zebra’s stripes make it harder for biting flies to land.",
  },
  {
    file: "ripples", label: "물결",
    factKo: "물결이 햇빛을 굴절시키고 한곳에 모으면, 물속에 움직이는 밝은 줄무늬가 생겨요.",
    factEn: "Ripples bend and focus sunlight into moving bands of light.",
  },
  {
    file: "acacia", label: "아카시아",
    factKo: "어떤 아카시아는 개미에게 가시 속 집을 내주고, 개미는 잎을 먹으러 오는 동물을 쫓아요.",
    factEn: "Some acacias shelter ants in hollow thorns. In return, the ants drive off leaf eaters.",
  },
  {
    file: "birches", label: "자작나무 숲",
    factKo: "자작나무의 껍질이 하얀 건 그 안에 든 베툴린이라는 물질 덕분이에요.",
    factEn: "A compound called betulin gives birch bark its white color.",
  },
  {
    file: "lioness", label: "암사자",
    factKo: "암사자들은 함께 사냥할 때 서로 다른 방향에서 먹잇감에 접근하기도 해요.",
    factEn: "When lionesses hunt together, they may approach their prey from different sides.",
  },
  {
    file: "grasses", label: "바람에 흔들리는 풀",
    factKo: "벼과 풀의 꽃가루는 벌 대신 바람을 타고 다른 꽃으로 이동해요.",
    factEn: "Grasses rely on the wind to carry pollen from flower to flower.",
  },
  {
    file: "hills", label: "안개 낀 언덕",
    factKo: "맑은 밤에는 차가운 공기가 골짜기에 모여, 언덕보다 낮은 곳부터 안개가 차기도 해요.",
    factEn: "On clear nights, cold air pools in valleys, where fog can form first.",
  },
  {
    file: "wisteria", label: "등나무 꽃",
    factKo: "등나무는 줄기를 기둥에 감으며 자라요. 종류에 따라 감기는 방향도 달라요.",
    factEn: "Wisteria climbs by twining around supports. Different species can twine in opposite directions.",
  },
  {
    file: "elephants", label: "코끼리",
    factKo: "코끼리는 사람 귀로 듣기 어려운 아주 낮은 소리로 멀리 있는 무리와 소통해요.",
    factEn: "Elephants use rumbles too low for humans to hear to communicate over long distances.",
  },
  {
    file: "old-tree", label: "고목",
    factKo: "오래된 나무의 빈 구멍은 새나 박쥐가 쉴 수 있는 공간이 돼요.",
    factEn: "Hollows in old trees offer shelter to birds and bats.",
  },
  {
    file: "hippos", label: "하마",
    factKo: "하마의 눈과 콧구멍은 머리 위쪽에 있어 몸을 물에 담근 채로 보고 숨 쉴 수 있어요.",
    factEn: "A hippo’s high-set eyes and nostrils let it see and breathe while mostly underwater.",
  },
  {
    file: "grazing-cattle", label: "풀을 뜯는 소",
    factKo: "소는 풀을 한번 삼켰다가 입으로 다시 올려 더 잘게 씹어요.",
    factEn: "Cattle bring swallowed grass back up to chew it more thoroughly.",
  },
  {
    file: "meadow-flowers", label: "초원의 꽃",
    factKo: "데이지처럼 보이는 꽃 중에는 작은 꽃 수십 개가 모여 한 송이처럼 보이는 것도 있어요.",
    factEn: "Some daisy-like flowers are clusters of tiny florets that look like one bloom.",
  },
  {
    file: "cattle", label: "소 떼",
    factKo: "소의 눈은 머리 양쪽에 있어 고개를 돌리지 않고도 넓은 범위를 볼 수 있어요.",
    factEn: "Eyes on the sides of their heads give cattle a wide field of view.",
  },
  {
    file: "antelope", label: "영양",
    factKo: "영양의 뿔은 뼈를 감싼 케라틴으로 이루어져 있어요. 손톱을 만드는 물질과 같아요.",
    factEn: "Antelope horns have a bony core sheathed in keratin, the same material as fingernails.",
  },
  {
    file: "grass-horizon", label: "지평선의 풀",
    factKo: "많은 풀은 밑동에서 새 잎이 자라서, 끝이 뜯겨도 다시 길어질 수 있어요.",
    factEn: "Many grasses grow from the base, so they can regrow after being grazed.",
  },
  {
    file: "lion", label: "사자",
    factKo: "수사자의 갈기 색은 저마다 달라요. 나이가 들면서 더 짙어지기도 해요.",
    factEn: "Male lions vary in mane color, and their manes can darken with age.",
  },
  {
    file: "wool", label: "복슬복슬한 털",
    factKo: "곱슬곱슬한 털은 사이사이에 공기를 가둬 몸의 열이 빠져나가는 속도를 늦춰요.",
    factEn: "Crimped fleece traps air, slowing the loss of body heat.",
  },
  {
    file: "cloud-light", label: "구름 사이의 빛",
    factKo: "구름 속 작은 물방울은 빛을 여러 방향으로 흩뜨려 빛이 번지는 것처럼 보여요.",
    factEn: "Tiny droplets scatter light in many directions, giving clouds a soft glow.",
  },
];

const gallery = document.querySelector(".gallery");
const stage = gallery.querySelector(".gallery-stage");
const panels = [...gallery.querySelectorAll(".photo")];
const panoramaReturn = gallery.querySelector(".panorama-return");
const panorama = gallery.querySelector(".gallery-panorama");
const replayButton = document.querySelector("#panorama-replay");
const status = document.querySelector("#status");
const autoButton = document.querySelector("#auto");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const supportsHover = matchMedia("(hover: hover)");
const autoInterval = 2500;
let displayed = photos.slice(0, panels.length);
let updating = false;
let autoMode = null;
let sequence = 0;

function choosePhoto(excluded) {
  const options = photos.filter(photo => !excluded.includes(photo));
  return options[Math.floor(Math.random() * options.length)];
}

function loadPhoto(photo) {
  const image = new Image();
  image.alt = "";
  image.src = `./images/${photo.file}.jpg`;
  return image.decode().then(() => image);
}

function isReading(panel) {
  return panel.matches(":focus-visible") || (supportsHover.matches && panel.matches(":hover"));
}

function writeFact(fact, photo) {
  fact.firstElementChild.textContent = photo.factKo;
  fact.lastElementChild.textContent = photo.factEn;
}

function setGalleryPhase(phase) {
  gallery.dataset.phase = phase;
  for (const panel of panels) panel.disabled = phase !== "photos";
  panoramaReturn.hidden = phase !== "merging" && phase !== "panorama";
  panoramaReturn.disabled = phase !== "panorama";
}

function returnToPhotos() {
  sequence += 1;
  setGalleryPhase("photos");
}

function visibleImages() {
  return panels.map(panel => panel.querySelector(".photo-front").lastElementChild);
}

function paintPanorama(images) {
  const { width, height } = stage.getBoundingClientRect();
  const density = Math.min(window.devicePixelRatio || 1, 2);
  panorama.width = Math.max(1, Math.round(width * density));
  panorama.height = Math.max(1, Math.round(height * density));
  const output = panorama.getContext("2d");
  const tile = document.createElement("canvas");
  tile.height = panorama.height;
  const layer = tile.getContext("2d");
  if (!output || !layer) throw new Error("Panorama canvas unavailable");
  output.fillStyle = "#000";
  output.fillRect(0, 0, panorama.width, panorama.height);

  const tileWidth = panorama.width / images.length;
  const overlap = tileWidth * 0.24;
  images.forEach((image, index) => {
    const left = Math.round(index === 0 ? 0 : index * tileWidth - overlap);
    const right = Math.round(index === images.length - 1 ? panorama.width : (index + 1) * tileWidth + overlap);
    tile.width = right - left;
    layer.imageSmoothingQuality = "high";
    const scale = Math.max(tile.width / image.naturalWidth, tile.height / image.naturalHeight);
    const scaledWidth = image.naturalWidth * scale;
    const scaledHeight = image.naturalHeight * scale;
    const focalX = image.src.endsWith("/hippos.jpg") ? 0.72 : 0.5;
    layer.drawImage(
      image, (tile.width - scaledWidth) * focalX, (tile.height - scaledHeight) / 2, scaledWidth, scaledHeight,
    );

    if (index > 0) {
      // Feather the incoming photo over the preceding one at each seam.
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

function duration(name) {
  return parseFloat(getComputedStyle(gallery).getPropertyValue(name)) || 0;
}

function waitForPhase(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds));
}

function stopAutoMode() {
  if (!autoMode) return;
  autoMode.controller.abort();
  clearInterval(autoMode.timer);
  autoMode = null;
  autoButton.setAttribute("aria-pressed", "false");
}

async function playPanorama() {
  if (updating) return;
  stopAutoMode();
  const run = ++sequence;
  setGalleryPhase("waiting");
  const images = visibleImages();
  try {
    await Promise.all(images.map(image => image.decode()));
    if (run !== sequence) return;

    if (!reducedMotion.matches) {
      setGalleryPhase("revealing");
      const revealTime = duration("--reveal-duration") + duration("--reveal-step") * (panels.length - 1);
      await waitForPhase(revealTime + 300);
      if (run !== sequence) return;
    }

    paintPanorama(images);
    if (!reducedMotion.matches) {
      setGalleryPhase("merging");
      await waitForPhase(duration("--merge-duration"));
      if (run !== sequence) return;
    }
    setGalleryPhase("panorama");
    status.textContent = "사진 여섯 장이 한 장의 파노라마로 이어졌습니다.";
  } catch {
    if (run === sequence) returnToPhotos();
  }
}

async function showPhotos(next, autoSignal) {
  updating = true;
  const changes = next.flatMap((photo, index) =>
    photo === displayed[index] ? [] : [{ photo, index }],
  );

  try {
    const images = await Promise.all(changes.map(({ photo }) => loadPhoto(photo)));
    if (autoSignal && (autoSignal.aborted || document.hidden ||
      changes.some(({ index }) => isReading(panels[index])))) return;

    changes.forEach(({ photo, index }, changeIndex) => {
      const panel = panels[index];
      const front = panel.querySelector(".photo-front");
      const previous = front.lastElementChild;
      const image = images[changeIndex];
      front.append(image);
      writeFact(panel.querySelector(".photo-fact"), photo);
      panel.setAttribute("aria-label", `${photo.label} 사진 바꾸기`);

      if (reducedMotion.matches) {
        previous.remove();
      } else {
        const animation = image.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 340,
          easing: "ease-out",
        });
        animation.finished.then(() => previous.remove(), () => previous.remove());
      }
    });
    displayed = next;
    if (!autoSignal) {
      status.textContent = changes.length === 1
        ? `${changes[0].photo.label} 사진으로 변경되었습니다.`
        : "사진 여섯 장을 모두 바꿨습니다.";
    }
  } catch {
    if (!autoSignal) {
      status.textContent = "사진을 불러오는 중 문제가 발생했습니다. 다시 눌러주세요.";
    }
  } finally {
    updating = false;
  }
}

function changePanel(index, autoSignal) {
  if (updating) return;
  const next = [...displayed];
  next[index] = choosePhoto(displayed);
  showPhotos(next, autoSignal);
}

panels.forEach((panel, index) => {
  const image = panel.firstElementChild;
  const card = document.createElement("span");
  card.className = "photo-card";
  const front = document.createElement("span");
  front.className = "photo-front";
  const fact = document.createElement("span");
  fact.className = "photo-fact";
  fact.id = `photo-fact-${index + 1}`;
  const korean = document.createElement("span");
  korean.lang = "ko";
  const english = document.createElement("span");
  english.lang = "en";
  fact.append(korean, english);
  writeFact(fact, displayed[index]);
  front.append(image);
  card.append(front, fact);
  panel.append(card);
  panel.setAttribute("aria-describedby", fact.id);
  panel.style.setProperty("--reveal-order", index);
  panel.addEventListener("click", () => changePanel(index));
});

replayButton.hidden = false;
replayButton.addEventListener("click", playPanorama);
panoramaReturn.addEventListener("click", () => {
  returnToPhotos();
  panels[0].focus({ preventScroll: true });
});

if (!reducedMotion.matches && "IntersectionObserver" in window) {
  const threshold = 0.32;
  setGalleryPhase("waiting");
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.intersectionRatio >= threshold)) return;
    observer.disconnect();
    if (sequence === 0) playPanorama();
  }, { threshold });
  observer.observe(stage);
} else {
  setGalleryPhase("photos");
}

if ("ResizeObserver" in window) {
  const observer = new ResizeObserver(() => {
    if (gallery.dataset.phase === "panorama") paintPanorama(visibleImages());
  });
  observer.observe(stage);
}

autoButton.addEventListener("click", () => {
  if (autoMode) {
    stopAutoMode();
    return;
  }

  returnToPhotos();
  const controller = new AbortController();
  let previousPanel;
  const advance = () => {
    if (document.hidden || updating) return;
    const options = panels.filter(panel => panel !== previousPanel && !isReading(panel));
    if (options.length === 0) return;
    previousPanel = options[Math.floor(Math.random() * options.length)];
    changePanel(panels.indexOf(previousPanel), controller.signal);
  };
  autoMode = { controller, timer: setInterval(advance, autoInterval) };
  autoButton.setAttribute("aria-pressed", "true");
  advance();
});

document.querySelector("#shuffle").addEventListener("click", () => {
  if (updating) return;
  returnToPhotos();
  const next = [];
  for (const photo of displayed) {
    next.push(choosePhoto([...next, photo]));
  }
  showPhotos(next);
});

const preload = () => photos.slice(panels.length).forEach(photo => {
  loadPhoto(photo).catch(() => {});
});
if (document.readyState === "complete") preload();
else window.addEventListener("load", preload, { once: true });
