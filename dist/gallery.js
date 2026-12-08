const photos = [
  { file: "wildflowers", label: "들꽃" },
  { file: "zebras", label: "얼룩말" },
  { file: "ripples", label: "물결" },
  { file: "acacia", label: "아카시아" },
  { file: "birches", label: "자작나무 숲" },
  { file: "lioness", label: "암사자" },
  { file: "grasses", label: "바람에 흔들리는 풀" },
  { file: "hills", label: "안개 낀 언덕" },
  { file: "wisteria", label: "등나무 꽃" },
  { file: "elephants", label: "코끼리" },
  { file: "oak", label: "참나무" },
  { file: "swan", label: "백조" },
];

const panels = [...document.querySelectorAll(".photo")];
const status = document.querySelector("#status");
const autoButton = document.querySelector("#auto");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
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

async function showPhotos(next, autoSignal) {
  updating = true;
  const changes = next.flatMap((photo, index) =>
    photo === displayed[index] ? [] : [{ photo, index }],
  );

  try {
    const images = await Promise.all(changes.map(({ photo }) => loadPhoto(photo)));
    if (autoSignal && (autoSignal.aborted || document.hidden)) return;

    changes.forEach(({ photo, index }, changeIndex) => {
      const panel = panels[index];
      const previous = panel.lastElementChild;
      const image = images[changeIndex];
      panel.append(image);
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
  let index = Math.floor(Math.random() * panels.length);
  const advance = () => {
    if (document.hidden || updating) return;
    changePanel(index, controller.signal);
    const offset = 1 + Math.floor(Math.random() * (panels.length - 1));
    index = (index + offset) % panels.length;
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
