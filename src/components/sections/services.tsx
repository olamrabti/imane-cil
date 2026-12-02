"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Tabs } from "@base-ui/react/tabs";
import { PauseIcon, PlayIcon } from "lucide-react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import { cn } from "cn";

import { services } from "@/content/services";
import { useMediaQuery } from "@/hooks/use-media-query";

const ADVANCE_MS = 4000;

export function Services() {
  const [{ activeIndex, prevIndex }, setSlide] = useState({ activeIndex: 0, prevIndex: 0 });
  const [hasChanged, setHasChanged] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const remainingRef = useRef(ADVANCE_MS);

  const isDesktop = useMediaQuery("(min-width: 64rem)");
  const reduceMotion = useReducedMotion();

  const active = services[activeIndex].id;
  const autoplay = !reduceMotion;
  const running = autoplay && inView && pageVisible && !hovered && !keyboardFocus && !userPaused;

  const selectIndex = useCallback((nextIndex: number) => {
    remainingRef.current = ADVANCE_MS;
    setSlide((current) =>
      current.activeIndex === nextIndex
        ? current
        : { activeIndex: nextIndex, prevIndex: current.activeIndex },
    );
    setHasChanged(true);
  }, []);

  const selectById = useCallback(
    (id: string) => {
      const index = services.findIndex((service) => service.id === id);
      if (index !== -1) selectIndex(index);
    },
    [selectIndex],
  );

  // Track section visibility reliably with a low threshold so tall mobile viewports always trigger.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.1 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  // Pause autoplay when the browser tab is hidden.
  useEffect(() => {
    const onVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Deterministic JS timer with pause/resume preservation — independent of CSS animation events.
  useEffect(() => {
    if (!running) return;
    const startedAt = Date.now();
    const delay = Math.max(50, remainingRef.current);

    const timer = window.setTimeout(() => {
      remainingRef.current = ADVANCE_MS;
      setSlide((current) => ({
        activeIndex: (current.activeIndex + 1) % services.length,
        prevIndex: current.activeIndex,
      }));
      setHasChanged(true);
    }, delay);

    return () => {
      window.clearTimeout(timer);
      const elapsed = Date.now() - startedAt;
      if (elapsed < delay) {
        remainingRef.current = Math.max(50, delay - elapsed);
      }
    };
  }, [running, activeIndex]);

  // Keep the active chip scrolled into view on mobile without jerking when already visible.
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>("[data-active]");
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    const tabLeft = tab.offsetLeft;
    const tabRight = tabLeft + tab.offsetWidth;
    const viewLeft = list.scrollLeft + 20;
    const viewRight = list.scrollLeft + list.clientWidth - 20;
    if (tabLeft < viewLeft || tabRight > viewRight) {
      list.scrollTo({ left: Math.max(0, tabLeft - 20), behavior: reduceMotion ? "auto" : "smooth" });
    }
  }, [activeIndex, reduceMotion]);

  return (
    <section ref={sectionRef} id="soins" className="bg-mist-soft py-20 md:py-24">
      <div className="container-page">
        <div className="flex items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl font-normal sm:text-5xl">Nos soins</h2>
            <p className="mt-5 text-lg text-slate-ink">
              Des approches complémentaires, choisies et combinées selon votre bilan.
            </p>
          </div>
          {autoplay && (
            <button
              type="button"
              onClick={() => setUserPaused((paused) => !paused)}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-white text-brand transition-[background-color,scale] duration-150 ease-out-strong hover:bg-mist active:scale-[0.95] focus-visible:ring-3 focus-visible:ring-ring/60 focus-visible:outline-none"
            >
              {userPaused ? <PlayIcon aria-hidden className="size-4" /> : <PauseIcon aria-hidden className="size-4" />}
              <span className="sr-only">
                {userPaused ? "Reprendre le défilement des soins" : "Mettre en pause le défilement des soins"}
              </span>
            </button>
          )}
        </div>

        <MotionConfig reducedMotion="user" transition={{ type: "spring", duration: 0.45, bounce: 0.12 }}>
          <Tabs.Root
            value={active}
            onValueChange={selectById}
            orientation={isDesktop ? "vertical" : "horizontal"}
            onFocus={(event) => {
              if (event.target.matches(":focus-visible")) setKeyboardFocus(true);
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false);
            }}
            className="mt-10 grid gap-8 lg:grid-cols-[17.5rem_1fr] lg:items-start lg:gap-12"
          >
            <Tabs.List
              ref={listRef}
              aria-label="Nos soins"
              onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
              onPointerLeave={() => setHovered(false)}
              className="relative -mx-5 flex snap-x scroll-px-5 gap-1 overflow-x-auto px-5 pb-2 [scrollbar-width:none] max-lg:mask-r-from-85% lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {services.map((service, index) => {
                const isActive = index === activeIndex;
                return (
                  <Tabs.Tab
                    key={service.id}
                    value={service.id}
                    className="group relative shrink-0 snap-start overflow-hidden rounded-xl px-4 py-3 text-start outline-none focus-visible:ring-3 focus-visible:ring-ring/60 lg:px-5 lg:py-3.5"
                  >
                    {isActive && (
                      <motion.span
                        layoutId="service-indicator"
                        className="absolute inset-0 rounded-xl bg-white shadow-[0_1px_2px_rgb(26_33_99/0.06),0_6px_20px_rgb(26_33_99/0.06)]"
                      />
                    )}
                    <span className="relative block text-[0.9375rem] font-medium whitespace-nowrap text-slate-ink transition-colors duration-150 group-hover:text-brand-deep group-data-active:text-brand">
                      {service.name}
                    </span>
                    {isActive && autoplay && (
                      <span
                        key={service.id}
                        aria-hidden
                        className="service-progress absolute inset-x-4 bottom-1.5 h-0.5 origin-left rounded-full bg-sky/70 lg:inset-x-5"
                        style={{
                          animationDuration: `${ADVANCE_MS}ms`,
                          animationPlayState: running ? "running" : "paused",
                        }}
                      />
                    )}
                  </Tabs.Tab>
                );
              })}
            </Tabs.List>

            <div className="relative flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-3xl bg-brand-deep pt-44 sm:min-h-[29rem] sm:pt-52 lg:min-h-[31rem]">
              <div aria-hidden className="pointer-events-none absolute inset-0">
                {services.map((service, index) => {
                  const isActive = index === activeIndex;
                  const isPrev = index === prevIndex && !isActive;
                  return (
                    <div
                      key={service.id}
                      className={cn(
                        "absolute inset-0 transition-[opacity,transform] duration-500 ease-out-strong will-change-[opacity,transform] motion-reduce:transition-opacity",
                        isActive && "z-[2] scale-100 opacity-100",
                        isPrev && "z-[1] scale-100 opacity-100",
                        !isActive && !isPrev && "z-0 scale-[1.03] opacity-0 motion-reduce:scale-100",
                      )}
                    >
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        loading="eager"
                        placeholder="blur"
                        sizes="(min-width: 1024px) 52rem, 100vw"
                        className="size-full object-cover"
                      />
                    </div>
                  );
                })}
                <div className="absolute inset-0 z-[3] bg-linear-to-t from-brand-deep/95 via-brand-deep/60 via-45% to-brand-deep/5" />
              </div>

              {services.map((service) => (
                <Tabs.Panel key={service.id} value={service.id} className="relative z-10 p-6 outline-none sm:p-8 lg:p-10">
                  <div className={cn(hasChanged && "service-copy-enter")}>
                    <h3 className="text-2xl font-normal text-white sm:text-3xl">{service.name}</h3>
                    <p className="mt-3 max-w-[60ch] text-[0.9375rem] leading-relaxed text-white/88 sm:text-base">
                      {service.description}
                    </p>
                  </div>
                </Tabs.Panel>
              ))}
            </div>
          </Tabs.Root>
        </MotionConfig>
      </div>
    </section>
  );
}
