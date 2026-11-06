"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { SITE_ASSETS } from "@/lib/assets";
import { getLenis } from "./SmoothScroll";

const LOADING_IMAGES = [
  "/images/loading/1.jpg",
  "/images/loading/2.jpg",
  "/images/loading/3.jpg",
];

const PRELOAD_SOURCES = [...LOADING_IMAGES, ...SITE_ASSETS];

const MIN_DURATION = 400;
const MAX_WAIT = 15000;
const IMAGE_HOLD = 0.2;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const loadImage = (src) =>
  new Promise((resolve) => {
    const img = new Image();
    img.onload = async () => {
      try {
        await img.decode();
      } catch {
        // decoded lazily, bytes are cached already
      }
      resolve();
    };
    img.onerror = resolve;
    img.src = src;
  });

const preloadImages = (sources) => Promise.all(sources.map(loadImage));

const waitForWindowLoad = () =>
  document.readyState === "complete"
    ? Promise.resolve()
    : new Promise((resolve) =>
        window.addEventListener("load", resolve, { once: true }),
      );

export default function Loading({ onReveal, onHidden }) {
  const rootRef = useRef(null);
  const frameRef = useRef(null);
  const imageRefs = useRef([]);

  useEffect(() => {
    const root = rootRef.current;
    const frame = frameRef.current;
    const images = imageRefs.current.filter(Boolean);
    if (!root || !frame || images.length === 0) return;

    const lenis = getLenis();
    lenis?.stop();
    window.scrollTo(0, 0);

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let cycle;
    let exit;
    let cancelled = false;

    gsap.set(images, { autoAlpha: 0 });

    if (reduced) {
      gsap.set(images[0], { autoAlpha: 1 });
    } else {
      cycle = gsap.timeline({ repeat: -1 });

      images.forEach((image) => {
        cycle
          .set(images, { autoAlpha: 0 })
          .set(image, { autoAlpha: 1 })
          .to({}, { duration: IMAGE_HOLD });
      });
    }

    const reveal = () => {
      if (cancelled) return;
      onReveal?.();
    };

    const finish = () => {
      if (cancelled) return;
      onHidden?.();
    };

    const startExit = () => {
      if (cancelled) return;

      if (reduced) {
        exit = gsap
          .timeline({ onComplete: finish })
          .call(reveal)
          .to(root, { autoAlpha: 0, duration: 0.4, ease: "power2.inOut" });

        return;
      }

      exit = gsap
        .timeline({ onComplete: finish })
        .to(
          frame,
          { autoAlpha: 0, scale: 0.94, duration: 0.35, ease: "power3.in" },
          0,
        )
        .call(reveal, null, 0.2)
        .to(root, { autoAlpha: 0, duration: 0.45, ease: "power2.inOut" }, 0.25);
    };

    const ready = Promise.all([
      preloadImages(PRELOAD_SOURCES),
      document.fonts?.ready ?? Promise.resolve(),
      waitForWindowLoad(),
      wait(MIN_DURATION),
    ]);

    // never trap the page behind a hanging request
    Promise.race([ready, wait(MAX_WAIT)]).then(startExit);

    return () => {
      cancelled = true;
      cycle?.kill();
      exit?.kill();
      lenis?.start();
    };
  }, [onReveal, onHidden]);

  return (
    <div
      ref={rootRef}
      data-loader
      role="status"
      aria-label="Loading"
      className="fixed inset-0 z-[100] w-full h-dvh bg-[var(--background)] flex justify-center items-center"
    >
      <div ref={frameRef} className="relative w-[260px] h-[130px] sm:w-[300px] sm:h-[150px]">
        {LOADING_IMAGES.map((src, index) => (
          <img
            key={src}
            ref={(element) => {
              imageRefs.current[index] = element;
            }}
            src={src}
            alt=""
            className="absolute inset-0 w-full h-full object-cover object-bottom opacity-0"
          />
        ))}

        <div className="absolute top-[50%] left-[50%] -translate-y-[50%] -translate-x-[50%] bg-[var(--primaryColor)] p-4 px-10">
          <span className="font-brand text-white text-xl">Tach.</span>
        </div>
      </div>
    </div>
  );
}
