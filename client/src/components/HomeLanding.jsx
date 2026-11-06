"use client";

import {
  IconCaretUpFilled,
  IconChevronDownRight,
  IconMenu2,
  IconSquareAsteriskFilled,
} from "@tabler/icons-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import React, { useEffect, useRef, useState } from "react";
import HamburgerMenu from "./HamburgerMenu";
import { getLenis } from "./SmoothScroll";

const NAV_ITEMS = ["Home", "Products", "Projects", "Contact"];

const roof_series = ["HV", "Jeko", "WAV"];

const roof_color = ["bg-blue-200", "bg-grey-200", "bg-white"];

const SCROLL_THRESHOLD = 80;

const MORPH_SCROLL_DISTANCE = 0.6;

const MOVE_END = 0.6;

const HEADER_OFFSET = 88;

const WORK_TITLE_RISE = 80;

const horizontalTravel = (track) => {
  const styles = window.getComputedStyle(track.closest("[data-work]"));
  const padding =
    (parseFloat(styles.paddingLeft) || 0) +
    (parseFloat(styles.paddingRight) || 0);

  return Math.max(0, track.scrollWidth + padding - window.innerWidth);
};

export default function HomeLanding() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroTitleRef = useRef(null);
  const heroCopyRef = useRef(null);
  const heroCtaRef = useRef(null);
  const brandTextRef = useRef(null);
  const brandFillRef = useRef(null);
  const navRef = useRef(null);
  const navItemsRef = useRef(null);
  const hamburgerRef = useRef(null);
  const navModeTlRef = useRef(null);
  const seriesSectionRef = useRef(null);
  const seriesLeftRef = useRef(null);
  const seriesRightRef = useRef(null);
  const workSectionRef = useRef(null);
  const workTrackRef = useRef(null);
  const workTitleRef = useRef(null);
  const contactSectionRef = useRef(null);
  const contactBgRef = useRef(null);
  const contactContentRef = useRef(null);
  const cursorPreviewRef = useRef(null);
  const cursorPreviewImageRef = useRef(null);

  const reducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  useEffect(() => {
    const onScroll = () => {
      const scrolled = window.scrollY > SCROLL_THRESHOLD;
      setIsScrolled(scrolled);

      if (!scrolled) setIsMenuOpen(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (!lenis) return;

    if (isMenuOpen) lenis.stop();
    else lenis.start();

    return () => lenis.start();
  }, [isMenuOpen]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);

    if (reducedMotion()) return;

    const splits = [];

    const ctx = gsap.context(() => {
      gsap.utils.toArray("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 24,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power3.out",
          delay: parseFloat(el.dataset.reveal) || 0,
          scrollTrigger: {
            trigger: el,
            start: "top bottom-=10%",
            once: true,
          },
        });
      });

      gsap.utils.toArray("[data-split]").forEach((el) => {
        const split = SplitText.create(el, { type: "chars", mask: "chars" });
        splits.push(split);

        gsap.from(split.chars, {
          yPercent: 110,
          duration: 0.9,
          ease: "power4.out",
          stagger: 0.03,
          scrollTrigger: {
            trigger: el,
            start: "top bottom-=10%",
            once: true,
          },
        });
      });
    });

    return () => {
      splits.forEach((split) => split.revert());
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const section = seriesSectionRef.current;
    const left = seriesLeftRef.current;
    const right = seriesRightRef.current;
    if (!section || !left || !right) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 1024px)", () => {
      const travelToRightBottom = () => {
        const leftRect = left.getBoundingClientRect();
        const rightRect = right.getBoundingClientRect();

        return Math.max(
          0,
          rightRect.bottom - leftRect.top + HEADER_OFFSET - window.innerHeight,
        );
      };

      ScrollTrigger.create({
        trigger: left,
        start: () => `top top+=${HEADER_OFFSET}`,
        end: () => `+=${travelToRightBottom()}`,
        pin: left,
        pinSpacing: false,
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    const frame = requestAnimationFrame(refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      cancelAnimationFrame(frame);
      mm.revert();
    };
  }, []);

  useEffect(() => {
    const section = workSectionRef.current;
    const track = workTrackRef.current;
    const title = workTitleRef.current;
    if (!section || !track || !title) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        title,
        { y: 0, xPercent: -50 },
        {
          y: WORK_TITLE_RISE,
          xPercent: -50,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "top top",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.to(track, {
        x: () => -horizontalTravel(track),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${horizontalTravel(track)}`,
          pin: section,
          pinSpacing: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
    });

    const refresh = () => ScrollTrigger.refresh();
    const frame = requestAnimationFrame(refresh);
    document.fonts?.ready.then(refresh);

    return () => {
      cancelAnimationFrame(frame);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    const section = contactSectionRef.current;
    const bg = contactBgRef.current;
    const content = contactContentRef.current;
    if (!section || !bg || !content || reducedMotion()) return;

    const ctx = gsap.context(() => {
      const shared = {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
        invalidateOnRefresh: true,
      };

      gsap.fromTo(
        bg,
        { yPercent: -8 },
        { yPercent: 8, ease: "none", scrollTrigger: shared },
      );

      gsap.fromTo(
        content,
        { y: 24 },
        { y: -24, ease: "none", scrollTrigger: shared },
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const navItems = navItemsRef.current
      ? Array.from(navItemsRef.current.children)
      : [];
    const button = hamburgerRef.current;
    if (!navItems.length || !button) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      const tl = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.inOut" },
      });

      tl.to(
        navItems,
        {
          autoAlpha: 0,
          y: -10,
          duration: 0.3,
          stagger: { each: 0.05, from: "end" },
        },
        0,
      ).fromTo(
        button,
        { autoAlpha: 0, scale: 0.5 },
        { autoAlpha: 1, scale: 1, duration: 0.35, ease: "back.out(2)" },
        0.24,
      );

      if (window.scrollY > SCROLL_THRESHOLD) tl.progress(1);

      navModeTlRef.current = tl;

      return () => {
        tl.kill();
        navModeTlRef.current = null;
      };
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const tl = navModeTlRef.current;
    if (!tl) return;

    if (isScrolled) tl.play();
    else tl.reverse();
  }, [isScrolled]);

  useEffect(() => {
    if (reducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches)
      return;

    const preview = cursorPreviewRef.current;
    const previewImage = cursorPreviewImageRef.current;
    const thumbs = Array.from(document.querySelectorAll("[data-series-thumb]"));
    if (!preview || !previewImage || !thumbs.length) return;

    const FOLLOW = 0.18;
    const pointer = { x: 0, y: 0 };
    const position = { x: 0, y: 0 };
    let isVisible = false;
    let activeThumb = null;

    gsap.set(preview, {
      xPercent: -50,
      yPercent: -50,
      scale: 0.94,
      autoAlpha: 0,
    });

    const followPointer = () => {
      if (!isVisible) return;

      position.x += (pointer.x - position.x) * FOLLOW;
      position.y += (pointer.y - position.y) * FOLLOW;
      gsap.set(preview, { x: position.x, y: position.y });
    };

    gsap.ticker.add(followPointer);

    const show = (event, thumb) => {
      const src = thumb.dataset.seriesThumb;
      if (src && previewImage.getAttribute("src") !== src)
        previewImage.src = src;

      activeThumb = thumb;
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      position.x = event.clientX;
      position.y = event.clientY;
      isVisible = true;

      gsap.set(preview, { x: position.x, y: position.y });
      gsap.to(preview, {
        autoAlpha: 1,
        scale: 1,
        duration: 0.28,
        ease: "power3.out",
        overwrite: true,
      });
    };

    const move = (event) => {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
    };

    const hide = () => {
      isVisible = false;
      activeThumb = null;
      gsap.to(preview, {
        autoAlpha: 0,
        scale: 0.94,
        duration: 0.22,
        ease: "power2.in",
        overwrite: true,
      });
    };

    const onScroll = () => {
      if (!isVisible || !activeThumb) return;

      const rect = activeThumb.getBoundingClientRect();
      const isInside =
        pointer.x >= rect.left &&
        pointer.x <= rect.right &&
        pointer.y >= rect.top &&
        pointer.y <= rect.bottom;

      if (!isInside) hide();
    };

    const unbind = thumbs.map((thumb) => {
      const onEnter = (event) => show(event, thumb);

      thumb.addEventListener("pointerenter", onEnter);
      thumb.addEventListener("pointermove", move);
      thumb.addEventListener("pointerleave", hide);

      return () => {
        thumb.removeEventListener("pointerenter", onEnter);
        thumb.removeEventListener("pointermove", move);
        thumb.removeEventListener("pointerleave", hide);
      };
    });

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      unbind.forEach((remove) => remove());
      window.removeEventListener("scroll", onScroll);
      gsap.ticker.remove(followPointer);
      gsap.killTweensOf(preview);
      gsap.set(preview, { autoAlpha: 0, clearProps: "transform" });
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger, SplitText);

    const title = heroTitleRef.current;
    if (!title || reducedMotion()) return;

    let split;

    const ctx = gsap.context(() => {
      split = SplitText.create(title, { type: "chars", mask: "chars" });

      gsap.from(split.chars, {
        yPercent: 110,
        duration: 1,
        ease: "power4.out",
        stagger: 0.08,
        delay: 0.15,
      });

      const introTargets = [heroCopyRef.current, heroCtaRef.current].filter(
        Boolean,
      );

      gsap.from(introTargets, {
        y: 28,
        autoAlpha: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.12,
        delay: 0.55,
      });
    });

    return () => {
      split?.revert();
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const title = heroTitleRef.current;
      const brandText = brandTextRef.current;
      const brandFill = brandFillRef.current;
      if (!title || !brandText || !brandFill) return;

      gsap.set(title, { transformOrigin: "top left" });

      let morph;
      let isCancelled = false;

      const build = () => {
        morph?.scrollTrigger?.kill();
        morph?.kill();
        gsap.set(title, { x: 0, y: 0, scale: 1, opacity: 1 });
        gsap.set(brandFill, { width: "0%" });

        const titleBox = title.getBoundingClientRect();
        const brandTextBox = brandText.getBoundingClientRect();

        const distance = Math.round(titleBox.height * MORPH_SCROLL_DISTANCE);
        const landingScroll = distance * MOVE_END;

        const scale =
          parseFloat(window.getComputedStyle(brandText).fontSize) /
          parseFloat(window.getComputedStyle(title).fontSize);
        const scaledTitleHeight = titleBox.height * scale;

        const landingY =
          brandTextBox.top +
          brandTextBox.height / 2 -
          scaledTitleHeight / 2 -
          (titleBox.top + window.scrollY);

        morph = gsap
          .timeline({
            scrollTrigger: { start: 0, end: distance, scrub: true },
            defaults: { ease: "none" },
          })
          .to(
            title,
            {
              x: brandTextBox.left - (titleBox.left + window.scrollX),
              y: landingY + landingScroll,
              scale,
              duration: MOVE_END,
            },
            0,
          )
          .to(
            title,
            { y: landingY + distance, duration: 1 - MOVE_END },
            MOVE_END,
          )
          .to(brandFill, { width: "100%", duration: 1 - MOVE_END }, MOVE_END)
          .to(title, { opacity: 0, duration: 0.02 }, 0.98);
      };

      build();

      document.fonts?.ready.then(() => {
        if (!isCancelled) build();
      });

      let resizeFrame;
      const onResize = () => {
        cancelAnimationFrame(resizeFrame);
        resizeFrame = requestAnimationFrame(build);
      };

      window.addEventListener("resize", onResize);

      return () => {
        isCancelled = true;
        window.removeEventListener("resize", onResize);
        cancelAnimationFrame(resizeFrame);
      };
    });

    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full min-h-screen">
      {/* HEADER */}
      <header className="fixed inset-x-0 top-0 z-50 w-full">
        <div className="flex min-h-11 items-center justify-between gap-5 px-4 py-3 md:px-10 md:py-4">
          <div className="relative px-2 md:px-4">
            <span
              ref={brandTextRef}
              className="invisible inline-block font-brand text-3xl"
            >
              Tach.
            </span>

            <div
              ref={brandFillRef}
              className="absolute inset-y-0 left-0 w-0 overflow-hidden bg-[var(--primaryColor)]"
            >
              <span className="block w-max px-2 font-brand text-3xl whitespace-nowrap text-white md:px-4">
                Tach.
              </span>
            </div>
          </div>

          <nav ref={navRef} className="relative flex min-h-11 items-center">
            <div
              ref={navItemsRef}
              className="hidden items-center gap-5 md:flex"
            >
              {NAV_ITEMS.map((item) => (
                <div
                  key={item}
                  className="flex items-center uppercase font-medium text-sm"
                >
                  <IconCaretUpFilled
                    size={14}
                    className="text-[var(--primaryColor)]"
                  />
                  {item}
                </div>
              ))}
            </div>

            <button
              ref={hamburgerRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={isMenuOpen}
              className="absolute inset-y-0 right-0 flex w-11 items-center justify-center bg-[var(--primaryColor)] text-[var(--background)] md:invisible"
            >
              <IconMenu2 size={22} />
            </button>
          </nav>
        </div>
      </header>

      {isMenuOpen && <HamburgerMenu onClose={() => setIsMenuOpen(false)} />}

      {/* SECTION HERO */}
      <div className="relative w-full min-h-screen bg-[url('/images/bg-hero.jpg')] bg-cover bg-center bg-no-repeat m-0 p-5 pt-24 md:p-10">
        <h1
          ref={heroTitleRef}
          className="relative z-[60] pointer-events-none text-[var(--primaryColor)] font-brand text-[84px] sm:text-[110px] md:text-[130px] lg:text-[150px]"
        >
          Tach.
        </h1>

        <div className="flex justify-between gap-6">
          <p
            ref={heroCopyRef}
            className="w-full max-w-[220px] text-sm -mt-6 md:-mt-8"
          >
            We deliver high-quality uPVC roofing systems engineered to meet
            modern construction demands, combining superior material innovation,
            functional design, and dependable performance to create comfortable,
            durable, and sustainable spaces.
          </p>

          <p></p>
        </div>

        <div
          ref={heroCtaRef}
          className="absolute bottom-4 right-4 py-3 px-5 uppercase tracking-wider text-xs bg-[var(--primaryColor)] text-white md:bottom-5 md:right-5 md:px-6"
        >
          See Collection
          <IconChevronDownRight
            className="absolute bottom-0 right-0"
            size={18}
          />
        </div>
      </div>

      <div className="border-t-2 border-[var(--textColor)] mt-0.5"></div>

      {/* SECTION SERIES */}
      <div
        data-series
        ref={seriesSectionRef}
        className="w-full grid grid-cols-1 lg:grid-cols-2 px-5 pt-14 pb-20 md:px-10 md:pt-20 md:pb-30 items-start"
      >
        <div data-series-left ref={seriesLeftRef} className="w-full self-start">
          <div className="w-full  mt-2 mb-5">
            <span
              data-reveal
              className="text-sm font-medium flex gap-2 items-center"
            >
              <div className="w-3 h-3 flex justify-center items-center bg-[var(--primaryColor)] text-white"></div>
              Every wave have good quality —
            </span>
          </div>

          <h3
            data-split
            className="text-6xl sm:text-7xl md:text-8xl xl:text-9xl text-[var(--primaryColor)] font-black tracking-tighter -ml-1 md:-ml-2"
          >
            Our Series
          </h3>
          <div
            data-reveal="0.1"
            className="w-fit bg-black py-2 px-4 text-gray-100 text-xs"
          >
            Engineered for Strength, Designed for Excellence.
          </div>

          <div className="w-full flex flex-col gap-3 items-start mt-4 sm:flex-row sm:items-end">
            <img
              src="/images/hv-series.jpg"
              alt=""
              className="w-[45%] sm:w-[40%]"
            />
            <p data-reveal="0.15" className="text-sm">
              Combining a distinctive roofing profile with modern engineering,
              HV Series delivers a refined roofing solution designed to
              complement contemporary architecture while providing dependable
              performance and lasting quality.
            </p>
          </div>
        </div>

        <div
          data-series-right
          ref={seriesRightRef}
          className="flex flex-col mt-10 lg:mt-20"
        >
          {roof_series.map((series) => {
            return (
              <div
                key={series}
                className="border-b last:border-0 py-8 my-4 md:py-10 md:my-5"
                data-reveal
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:gap-2">
                  <div className="shrink-0">
                    <img
                      data-series-thumb={`/images/products/${series.toLowerCase()}-blue.png`}
                      src={`/images/products/${series.toLowerCase()}-blue.png`}
                      alt=""
                      className="w-32 sm:w-40 lg:w-48"
                    />
                  </div>
                  <div className="w-full ">
                    <h4 className="font-bold text-lg tracking-tighter md:text-xl">
                      {series} Series
                    </h4>
                    <p className="text-xs">
                      {series === "HV"
                        ? "Engineered for Strength, Designed for Excellence."
                        : series === "Jeko"
                          ? "Versatility Meets Modern Roofing Innovation."
                          : "A New Wave of Modern Roofing Design."}
                    </p>
                    <div className="flex items-center gap-2">
                      {roof_color?.map((color, i) => {
                        return (
                          <div
                            key={i}
                            className="w-6 h-6 border border-black rounded-full p-0.5 flex items-center justify-center"
                          >
                            <div
                              className={`w-full h-full rounded-full ${color}`}
                            ></div>
                          </div>
                        );
                      })}
                    </div>
                    <div className="w-full grid grid-cols-1 gap-1 sm:grid-cols-2 text-sm my-2">
                      <div className="w-full">
                        Type
                        <span className="font-bold ml-3">Doff</span>
                      </div>
                      <div className="w-full">
                        Width
                        <span className="font-bold ml-3">6m . 10m</span>
                      </div>
                      <div className="w-full">
                        Height
                        <span className="font-bold ml-3">3kg/m</span>
                      </div>
                      <div className="w-full">
                        Material
                        <span className="font-bold ml-3">Heavy Duty uPVC</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full flex justify-start my-4 md:justify-end md:my-5">
                  <p className="w-full text-left text-sm sm:w-2/3 md:w-1/2 md:text-right">
                    {series === "HV"
                      ? "Combining a distinctive roofing profile with modern engineering, HV Series delivers a refined roofing solution designed to complement contemporary architecture while providing dependable performance and lasting quality."
                      : series === "Jeko"
                        ? "Designed for versatility and functionality, Jeko Series brings together a sleek roofing profile and practical design, making it an ideal choice for various architectural applications that demand both aesthetics and reliability."
                        : "Featuring a distinctive wave-inspired profile, WAV Series introduces a contemporary roofing aesthetic that balances visual appeal with functional performance, bringing a fresh perspective to modern building design."}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* SECTION WORK */}
      <div
        data-work
        ref={workSectionRef}
        className="relative flex w-full h-[100dvh] flex-col justify-center bg-[var(--primaryColor)] px-5 pt-20 mt-14 md:px-10 md:mt-20"
      >
        <h2
          ref={workTitleRef}
          className="absolute -top-16 left-1/2 whitespace-nowrap text-[70px] leading-none text-[var(--background)] font-black tracking-tighter sm:text-[90px] md:-top-24 md:text-[120px] lg:-top-35 lg:text-[150px]"
        >
          Our Work
        </h2>

        <div className="overflow-x-clip translate-y-18">
          <div
            ref={workTrackRef}
            className="flex w-max items-center gap-16 pb-10 md:gap-24 lg:gap-40"
          >
            {[...Array(5)].map((_, i) => {
              return (
                <div
                  key={i}
                  className="relative w-[78vw] flex flex-col gap-2 md:w-[560px] md:flex-row md:items-end lg:w-[800px]"
                >
                  <img
                    src={`/images/works/work-${i + 1}.jpg`}
                    alt=""
                    className="w-full grayscale hover:grayscale-0 md:w-[420px] lg:w-[500px]"
                  />
                  <h3 className="text-5xl text-black font-black tracking-tighter md:absolute md:bottom-0 md:left-0 md:text-7xl lg:text-8xl">
                    Tach.
                  </h3>
                  <p
                    data-reveal={i * 0.08}
                    className="text-xs text-white md:text-sm"
                  >
                    Lorem ipsum dolor sit, amet consectetur adipisicing elit.
                    Et, sit excepturi quam voluptas veritatis repudiandae labore
                    vel eos sint tenetur!
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* SECTION CONTACT */}
      <div
        ref={contactSectionRef}
        className="relative w-full overflow-hidden bg-[var(--primaryColor)]"
      >
        <div
          ref={contactBgRef}
          className="absolute inset-0 z-0 scale-125 bg-[url('/images/bg-contact.jpg')] bg-cover bg-bottom bg-no-repeat"
        >
          <div className="absolute inset-0 bg-black/50" />
        </div>

        <div className="relative z-10 mx-4 py-10 bg-[var(--background)] sm:mx-8 md:mx-20 md:py-20 lg:mx-40">
          <div ref={contactContentRef}>
            <h2
              data-split
              className="text-3xl text-center font-black tracking-tighter text-[var(--primaryColor)] sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl"
            >
              Interested in our products?
            </h2>

            <h3
              data-split
              className="text-2xl text-center font-black tracking-tighter text-black sm:text-3xl md:text-4xl lg:text-5xl"
            >
              Let's make a call
            </h3>

            <div className="flex flex-col items-center justify-center py-8 md:py-10">
              <p
                data-reveal="0.1"
                className="w-full max-w-[400px] text-sm text-center"
              >
                Have a roofing project in mind? Let's make it happen. Contact
                our team for product inquiries, expert assistance, and tailored
                uPVC roofing solutions designed to meet your needs.
              </p>

              <div
                data-reveal="0.2"
                className="relative h-fit my-5 py-3 px-6 uppercase tracking-wider text-xs bg-[var(--primaryColor)] text-white"
              >
                Contact Us
                <IconChevronDownRight
                  className="absolute bottom-0 right-0"
                  size={18}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SECTION FOOTER */}
      <div className="px-4 pt-12 bg-[var(--primaryColor)] md:px-10 md:pt-20">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12 lg:gap-50">
          <div>
            <h4 data-reveal className="text-white font-brand text-4xl">
              Tach.
            </h4>
            <p data-reveal="0.05" className="text-xs text-white py-2">
              High-quality uPVC roofing systems engineered to meet modern
              construction demands, combining superior material innovation,
              functional design
            </p>
          </div>
          <div className="text-white">
            <h5 data-reveal="0.1" className="font-bold text-xl pb-4">
              Sitemap
            </h5>
            <div data-reveal="0.15" className="flex flex-col gap-1 text-sm">
              <div>About</div>
              <div>Products</div>
              <div>Contacts</div>
              <div>Projects</div>
            </div>
          </div>
          <div className="text-white">
            <h5 data-reveal="0.1" className="font-bold text-xl pb-4">
              Where we are
            </h5>
            <p data-reveal="0.15" className="text-sm">
              33 Brandons Way <br />
              Gorham, <br />
              MA <br />
              04038
              <br />
              United States
            </p>
          </div>
        </div>

        <hr className="mt-8 md:mt-10" />
        <div
          data-reveal
          className="flex flex-col gap-2 items-start text-white text-xs sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="">&copy; 2026 Tach Roofing</p>
          <p>
            an art from{" "}
            <a
              href="https://nornetics.com"
              target="_blank"
              className="-my-3.5 inline-block py-3.5 underline-offset-4 hover:underline"
            >
              nornetics
            </a>
          </p>
        </div>

        <div className="w-full h-[110px] relative text-center overflow-hidden md:h-[200px]">
          <div className="absolute -bottom-[0.7em] left-[50%] -translate-x-[50%] font-brand text-white font-black text-[200px] sm:text-[280px] md:text-[380px] lg:text-[500px]">
            Tach.
          </div>
        </div>
      </div>

      <div
        ref={cursorPreviewRef}
        data-cursor-preview
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] w-[360px] opacity-0"
      >
        <img
          ref={cursorPreviewImageRef}
          src="/images/products/HV-blue.png"
          alt=""
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
