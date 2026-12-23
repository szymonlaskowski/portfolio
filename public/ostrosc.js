const MOUSE_FOLLOW_SPEED = 0.14;
const TOUCH_FOLLOW_SPEED = 0.35;

const root = document.documentElement;
const hero = document.querySelector(".hero");
const heroName = hero.querySelector(".sharp");
const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouchScreen = matchMedia("(hover: none)").matches;

const lens = { x: innerWidth * 0.38, y: heroName.offsetHeight * 0.48 };
const lensTarget = { ...lens };
let isLensMoving = false;

if (isTouchScreen) {
  followFinger();
  sharpenGravesOnScroll();
} else {
  followMouse();
  showProjectNamesOnHover();
}

function followMouse() {
  hero.addEventListener("pointermove", aimLens);
}

function followFinger() {
  if (!prefersReducedMotion) {
    addEventListener("scroll", aimLensByScroll, { passive: true });
  }
  heroName.addEventListener("pointerdown", (event) => {
    removeEventListener("scroll", aimLensByScroll);
    aimLens(event);
  });
  heroName.addEventListener("pointermove", aimLens);
}

function showProjectNamesOnHover() {
  fitProjectNames();
  document.fonts.ready.then(fitProjectNames);
  addEventListener("resize", fitProjectNames);
}

function fitProjectNames() {
  for (const name of document.querySelectorAll(".swap span")) {
    name.style.fontSize = "100px";
    const sizeFittingWidth = (94 * innerWidth) / name.getBoundingClientRect().width;
    const sizeFittingHeight = innerHeight * 0.62;
    name.style.fontSize = `${Math.min(sizeFittingWidth, sizeFittingHeight)}px`;
  }
}

function aimLens(event) {
  const heroBox = hero.getBoundingClientRect();
  pointLensAt(event.clientX - heroBox.left, event.clientY - heroBox.top);
}

function aimLensByScroll() {
  const scrolledPastName = Math.min(Math.max(scrollY / heroName.offsetHeight, 0), 1);
  const x = innerWidth * (0.38 + scrolledPastName);
  const y = heroName.offsetHeight * (0.48 + 0.14 * scrolledPastName);
  pointLensAt(x, y);
}

function pointLensAt(x, y) {
  lensTarget.x = x;
  lensTarget.y = y;
  if (!isLensMoving) {
    isLensMoving = true;
    requestAnimationFrame(moveLens);
  }
}

function moveLens() {
  const speed = followSpeed();
  lens.x += (lensTarget.x - lens.x) * speed;
  lens.y += (lensTarget.y - lens.y) * speed;
  root.style.setProperty("--x", `${lens.x}px`);
  root.style.setProperty("--y", `${lens.y}px`);

  const distanceLeft = Math.hypot(lensTarget.x - lens.x, lensTarget.y - lens.y);
  isLensMoving = distanceLeft >= 0.5;
  if (isLensMoving) {
    requestAnimationFrame(moveLens);
  }
}

function followSpeed() {
  if (prefersReducedMotion) {
    return 1;
  }
  return isTouchScreen ? TOUCH_FOLLOW_SPEED : MOUSE_FOLLOW_SPEED;
}

function sharpenGravesOnScroll() {
  const middleOfScreen = { rootMargin: "-40% 0px -40% 0px" };
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      entry.target.classList.toggle("near", entry.isIntersecting);
    }
  }, middleOfScreen);
  for (const grave of document.querySelectorAll(".dead")) {
    observer.observe(grave);
  }
}
