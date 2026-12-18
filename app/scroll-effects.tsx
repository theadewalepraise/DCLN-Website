"use client";

import { useEffect } from "react";

export default function ScrollEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) return;

    root.dataset.motionReady = "true";
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    for (const element of reveals) {
      const group = element.closest<HTMLElement>("[data-stagger]");
      if (group) {
        const siblings = Array.from(group.querySelectorAll<HTMLElement>("[data-reveal]"));
        element.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(element), 6) * 150}ms`);
      }
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.16, rootMargin: "0px 0px -7% 0px" });
    reveals.forEach((element) => observer.observe(element));

    const parallaxItems = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const scrollStories = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-story]"));
    let frame = 0;
    const updateScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const scrollable = document.documentElement.scrollHeight - window.innerHeight;
        const progress = scrollable > 0 ? Math.min(100, Math.max(0, window.scrollY / scrollable * 100)) : 0;
        root.style.setProperty("--scroll-progress", `${progress}%`);
        for (const section of scrollStories) {
          const stage = section.querySelector<HTMLElement>(".name-sticky");
          if (!stage) continue;
          const headerHeight = document.querySelector<HTMLElement>(".site-header")?.offsetHeight ?? 0;
          const travel = Math.max(1, section.offsetHeight - stage.offsetHeight);
          const distance = Math.min(travel, Math.max(0, headerHeight - section.getBoundingClientRect().top));
          const steps = Number(section.dataset.storySteps || 4);
          const activeStep = Math.min(steps - 1, Math.floor((distance / travel) * steps));
          if (section.dataset.activeStep !== String(activeStep)) {
            section.dataset.activeStep = String(activeStep);
            section.querySelectorAll<HTMLElement>(".name-panel").forEach((panel) => panel.classList.toggle("is-active", Number(panel.dataset.step) === activeStep));
            section.querySelectorAll<HTMLElement>(".name-progress > span").forEach((dot, index) => dot.classList.toggle("is-active", index === activeStep));
          }
        }
        for (const element of parallaxItems) {
          const speed = element.dataset.parallax === "fast" ? 0.12 : element.dataset.parallax === "reverse" ? -0.1 : 0.065;
          const center = element.getBoundingClientRect().top + element.offsetHeight / 2;
          const offset = Math.round((window.innerHeight / 2 - center) * speed);
          if (element.dataset.parallax === "background") element.style.backgroundPosition = `center ${offset}px`;
          else element.style.setProperty("--parallax-offset", `${offset}px`);
        }
      });
    };
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll, { passive: true });
    const onMotionChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        root.removeAttribute("data-motion-ready");
        reveals.forEach((element) => element.classList.add("is-visible"));
        parallaxItems.forEach((element) => element.style.removeProperty("--parallax-offset"));
      }
    };
    reducedMotion.addEventListener("change", onMotionChange);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateScroll);
      window.removeEventListener("resize", updateScroll);
      reducedMotion.removeEventListener("change", onMotionChange);
      root.removeAttribute("data-motion-ready");
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
