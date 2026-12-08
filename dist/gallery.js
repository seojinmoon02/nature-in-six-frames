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
    factKo: "물결은 에너지를 멀리 전하지만, 물 위의 잎은 그 자리에서 오르내리기도 해요.",
    factEn: "Waves can carry energy far while a floating leaf bobs in place.",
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
    file: "oak", label: "참나무",
    factKo: "어치가 땅에 숨겨둔 도토리 중 일부는 그 자리에서 싹을 틔워요.",
    factEn: "Some of the acorns that jays bury sprout right where they’re hidden.",
  },
  {
    file: "swan", label: "백조",
    factKo: "백조의 깃털 사이에 갇힌 공기는 찬물 위에서도 체온을 지켜줘요.",
    factEn: "Air trapped between a swan’s feathers helps keep it warm on cold water.",
  },
];

const panels = [...document.querySelectorAll(".photo")];
const status = document.querySelector("#status");
const autoButton = document.querySelector("#auto");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const supportsHover = matchMedia("(hover: hover)");
const autoInterval = 2500;
let displayed = photos.slice(0, panels.length);
let updating = false;
let autoMode = null;

function choosePhoto(excluded) {
  const options = photos.filter(photo => !excluded.includes(photo));
  return options[Math.floor(Math.random() * options.length)];
}

function loadPhoto(photo) {
  const image = new Image();
  image.alt = "";
  image.src = `./images/${photo.file}.webp`;
  return image.decode().then(() => image);
}

function isReading(panel) {
  return panel.matches(":focus-visible") || (supportsHover.matches && panel.matches(":hover"));
}

function writeFact(fact, photo) {
  fact.firstElementChild.textContent = photo.factKo;
  fact.lastElementChild.textContent = photo.factEn;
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
  panel.addEventListener("click", () => changePanel(index));
});

autoButton.addEventListener("click", () => {
  if (autoMode) {
    autoMode.controller.abort();
    clearInterval(autoMode.timer);
    autoMode = null;
    autoButton.setAttribute("aria-pressed", "false");
    return;
  }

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
