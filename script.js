const collageStack = document.getElementById("collage-stack");
const progressFill = document.getElementById("progress-fill");
const progressValue = document.getElementById("progress-value");
const progressTrack = document.querySelector(".progress-track");
const IMAGE_STEP_DELAY = 720;

const imageSources = [
  "./immagini/fff.png",
  "./immagini/fg.png",
  "./immagini/gdv.png",
  "./immagini/ggg.png",
  "./immagini/hjhj.png",
  "./immagini/hnhfb.png",
  "./immagini/jtrfhfr.png",
  "./immagini/kk.png"
];

const positions = [
  { x: -22, y: -20, r: -18, z: 1 },
  { x: 14, y: -24, r: 12, z: 2 },
  { x: 24, y: 2, r: 5, z: 3 },
  { x: -8, y: -6, r: -6, z: 4 },
  { x: -30, y: 8, r: 16, z: 5 },
  { x: 8, y: 22, r: -10, z: 6 },
  { x: -18, y: 24, r: 8, z: 7 },
  { x: 22, y: -2, r: -14, z: 8 }
];

function createCollageImage(src, index) {
  const image = document.createElement("img");
  const position = positions[index % positions.length];

  image.src = src;
  image.alt = "";
  image.className = "collage-image";
  image.style.left = `${50 + position.x}%`;
  image.style.top = `${50 + position.y}%`;
  image.style.transform = `translate(-50%, -50%) rotate(${position.r}deg) scale(0.9)`;
  image.style.zIndex = String(position.z);

  collageStack.appendChild(image);
  return image;
}

function updateProgress(currentStep, totalSteps) {
  const percentage = Math.round((currentStep / totalSteps) * 100);
  progressFill.style.width = `${percentage}%`;
  progressValue.textContent = `${percentage}%`;
  progressTrack.setAttribute("aria-valuenow", String(percentage));
}

async function preloadImage(source) {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = resolve;
    image.onerror = resolve;
    image.src = source;
  });
}

async function runLoadingSequence() {
  const total = imageSources.length;
  const images = [];

  for (let index = 0; index < total; index += 1) {
    const source = imageSources[index];
    await preloadImage(source);

    const element = createCollageImage(source, index);
    requestAnimationFrame(() => {
      element.classList.add("is-visible");
      const position = positions[index % positions.length];
      element.style.transform = `translate(-50%, -50%) rotate(${position.r}deg) scale(1)`;
    });

    images.push(element);
    updateProgress(index + 1, total);

    await new Promise((resolve) => setTimeout(resolve, IMAGE_STEP_DELAY));
  }
}

runLoadingSequence();
