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
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let displayed = photos.slice(0, panels.length);
let updating = false;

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

async function showPhotos(next) {
  updating = true;
  const changes = next.flatMap((photo, index) =>
    photo === displayed[index] ? [] : [{ photo, index }],
  );

  try {
    const images = await Promise.all(changes.map(({ photo }) => loadPhoto(photo)));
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
    status.textContent = changes.length === 1
      ? `${changes[0].photo.label} 사진으로 변경되었습니다.`
      : "사진 여섯 장을 모두 바꿨습니다.";
  } catch {
    status.textContent = "사진을 불러오는 중 문제가 발생했습니다. 다시 눌러주세요.";
  } finally {
    updating = false;
  }
}

panels.forEach((panel, index) => {
  panel.addEventListener("click", () => {
    if (updating) return;
    const next = [...displayed];
    next[index] = choosePhoto(displayed);
    showPhotos(next);
  });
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
