const revealItems = document.querySelectorAll(".reveal");
const progressBar = document.querySelector(".scroll-progress__bar");
const parallaxCard = document.querySelector("[data-parallax]");

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  },
  {
    threshold: 0.16,
    rootMargin: "0px 0px -8% 0px",
  }
);

revealItems.forEach((item) => revealObserver.observe(item));

const updateProgress = () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
};

const updatePointerGlow = (event) => {
  document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
  document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);

  if (!parallaxCard) {
    return;
  }

  const bounds = parallaxCard.getBoundingClientRect();
  const offsetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 10;
  const offsetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 10;

  if (
    event.clientX >= bounds.left &&
    event.clientX <= bounds.right &&
    event.clientY >= bounds.top &&
    event.clientY <= bounds.bottom
  ) {
    parallaxCard.style.transform = `rotateX(${-offsetY}deg) rotateY(${offsetX}deg)`;
  }
};

const resetParallax = () => {
  if (parallaxCard) {
    parallaxCard.style.transform = "";
  }
};

updateProgress();

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("mousemove", updatePointerGlow);
window.addEventListener("mouseleave", resetParallax);

if (parallaxCard) {
  parallaxCard.addEventListener("mouseleave", resetParallax);
}
