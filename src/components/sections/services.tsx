"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Tabs } from "@base-ui/react/tabs";
import { PauseIcon, PlayIcon } from "lucide-react";
import { motion, MotionConfig, useInView, useReducedMotion } from "motion/react";
import { cn } from "cn";

import { services } from "@/content/services";
import { useMediaQuery } from "@/hooks/use-media-query";
import { easeOut } from "@/lib/motion";

const ADVANCE_MS = 4000;

function panelEnter(hasChanged: boolean, reduceMotion: boolean | null) {
  if (!hasChanged) return false;
  if (reduceMotion) return { opacity: 0 };
  return { opacity: 0, transform: "translateY(8px)", filter: "blur(4px)" };
}

export function Services() {
  const [active, setActive] = useState(services[0].id);
  const [hasChanged, setHasChanged] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { amount: 0.35 });
  const isDesktop = useMediaQuery("(min-width: 64rem)");
  const reduceMotion = useReducedMotion();

  const autoplay = !reduceMotion;
  const running = autoplay && inView && !hovered && !keyboardFocus && !userPaused;

  function select(id: string) {
    setActive(id);
    setHasChanged(true);
  }

  function advance() {
    const index = services.findIndex((service) => service.id === active);
    select(services[(index + 1) % services.length].id);
  }

  useEffect(() => {
    const list = listRef.current;
    const tab = list?.querySelector<HTMLElement>("[data-active]");
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - 20, behavior: reduceMotion ? "auto" : "smooth" });
  }, [active, reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="soins"
      className="bg-mist-soft py-24 md:py-32"
      onPointerEnter={(event) => event.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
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
            onValueChange={select}
            orientation={isDesktop ? "vertical" : "horizontal"}
            onFocus={(event) => setKeyboardFocus(event.target.matches(":focus-visible"))}
            onBlur={() => setKeyboardFocus(false)}
            className="mt-12 grid gap-8 lg:grid-cols-[18rem_1fr] lg:gap-14"
          >
            <Tabs.List
              ref={listRef}
              aria-label="Nos soins"
              className="relative -mx-5 flex snap-x scroll-px-5 gap-1 overflow-x-auto px-5 pb-2 [scrollbar-width:none] max-lg:mask-r-from-85% lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
            >
              {services.map((service) => {
                const isActive = active === service.id;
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
                        onAnimationEnd={advance}
                        className="animate-progress absolute inset-x-4 bottom-1.5 h-0.5 origin-left rounded-full bg-sky/70 lg:inset-x-5"
                        style={{ animationDuration: `${ADVANCE_MS}ms`, animationPlayState: running ? "running" : "paused" }}
                      />
                    )}
                  </Tabs.Tab>
                );
              })}
            </Tabs.List>

            <div className="flex flex-col gap-8">
              <div aria-hidden className="relative aspect-[16/10] overflow-hidden rounded-3xl bg-mist">
                {services.map((service) => (
                  <Image
                    key={service.id}
                    src={service.image}
                    alt=""
                    placeholder="blur"
                    sizes="(min-width: 1024px) 48rem, 100vw"
                    data-active={active === service.id || undefined}
                    className={cn(
                      "absolute inset-0 size-full scale-[1.04] object-cover opacity-0 transition-[opacity,scale] duration-[500ms,900ms] ease-out-strong",
                      "data-active:scale-100 data-active:opacity-100 motion-reduce:scale-100",
                    )}
                  />
                ))}
              </div>

              {services.map((service) => (
                <Tabs.Panel key={service.id} value={service.id} className="outline-none lg:min-h-52">
                  <motion.div
                    initial={panelEnter(hasChanged, reduceMotion)}
                    animate={{ opacity: 1, transform: "translateY(0px)", filter: "blur(0px)" }}
                    transition={{ duration: 0.3, ease: easeOut }}
                  >
                    <h3 className="text-3xl font-normal">{service.name}</h3>
                    <p className="mt-4 max-w-2xl text-slate-ink">{service.description}</p>
                  </motion.div>
                </Tabs.Panel>
              ))}
            </div>
          </Tabs.Root>
        </MotionConfig>
      </div>
    </section>
  );
}
