// Each clip loads and plays only while it is in view.
const seen = new IntersectionObserver((all) => {
  for (const { target, isIntersecting } of all) {
    if (isIntersecting) target.play().catch(() => { target.controls = true; });
    else target.pause();
  }
}, { rootMargin: "200px" });
document.querySelectorAll("video").forEach((clip) => seen.observe(clip));
