"use client";

import { IconCaretUpFilled, IconX } from "@tabler/icons-react";
import gsap from "gsap";
import { useEffect, useRef } from "react";

export default function HamburgerMenu({ onClose }) {
  const panelRef = useRef(null);
  const openTlRef = useRef(null);

  useEffect(() => {
    const panel = panelRef.current;
    if (!panel) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray("[data-menu-item]");
      const closeButton = panel.querySelector("[data-menu-close]");

      openTlRef.current = gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(panel, { xPercent: 100, duration: 0.55, ease: "power4.out" })
        .from(
          items,
          { autoAlpha: 0, x: 20, duration: 0.4, stagger: 0.08 },
          0.24,
        )
        .from(closeButton, { autoAlpha: 0, duration: 0.25 }, 0.2);
    }, panelRef);

    return () => {
      ctx.revert();
      openTlRef.current = null;
    };
  }, []);

  // Tutup dengan membalik timeline masuk; panel baru dilepas setelah selesai.
  const handleClose = () => {
    const tl = openTlRef.current;
    if (!tl) {
      onClose();
      return;
    }

    tl.timeScale(1.6).eventCallback("onReverseComplete", onClose).reverse();
  };

  return (
    <div
      ref={panelRef}
      className="fixed z-55 top-0 right-0 h-fit w-full max-w-[300px] bg-[var(--primaryColor)] text-[var(--background)] px-6 pt-8 pb-5 md:px-10 md:pt-10"
    >
      <button
        data-menu-close
        type="button"
        onClick={handleClose}
        aria-label="Close menu"
        className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center"
      >
        <IconX size={28} />
      </button>
      <nav className="flex flex-col ">
        {["Home", "Products", "Projects", "Contact"].map((item) => (
          <div key={item} data-menu-item className="flex items-center my-3">
            <IconCaretUpFilled size={14} />
            {item}
          </div>
        ))}
      </nav>
    </div>
  );
}
