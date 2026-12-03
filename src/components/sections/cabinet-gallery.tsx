'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import { ChevronLeftIcon, ChevronRightIcon } from 'lucide-react';
import { cn } from 'cn';

import cabinetCarte from '@/assets/photos/cabinet-carte.jpg';
import cabinetDetail from '@/assets/photos/cabinet-detail.jpg';
import cabinetMateriel from '@/assets/photos/cabinet-materiel.jpg';
import cabinetPhilosophie from '@/assets/photos/cabinet-philosophie.jpg';
import cabinetReeducation from '@/assets/photos/cabinet-reeducation.jpg';
import cabinetSalle from '@/assets/photos/cabinet-salle.jpg';
import cabinetVueLarge from '@/assets/photos/cabinet-vue-large.jpg';

type CabinetPhoto = {
  id: string;
  src: StaticImageData;
  alt: string;
  imageClass?: string;
};

const AUTOPLAY_MS = 4500;
const IMAGE_SIZES =
  '(min-width: 1280px) 352px, (min-width: 1024px) 320px, (min-width: 640px) 280px, 68vw';

const photos: readonly CabinetPhoto[] = [
  {
    id: 'vue-large',
    src: cabinetVueLarge,
    alt: 'Vue d’ensemble de la salle de rééducation : espaliers en bois, déambulateur, tapis de marche, vélo stationnaire, ballons de gymnastique et miroir',
    imageClass: 'object-[48%_50%]',
  },
  {
    id: 'carte',
    src: cabinetCarte,
    alt: 'Carte de visite du Centre Imane Lamrabti devant la salle de rééducation',
    imageClass: 'object-[50%_45%]',
  },
  {
    id: 'reeducation',
    src: cabinetReeducation,
    alt: 'Espace d’exercices avec espaliers en bois, tapis de marche, tapis bleus, ballons de gymnastique, coussin d’équilibre et plots',
    imageClass: 'object-[50%_58%]',
  },
  {
    id: 'detail',
    src: cabinetDetail,
    alt: 'Détail de la salle : affiche « Ici on aime soigner, rigoler, discuter », haltères et anneaux de motricité',
    imageClass: 'object-[50%_76%]',
  },
  {
    id: 'materiel',
    src: cabinetMateriel,
    alt: 'Meuble de matériel de rééducation avec ballons, haltères, fauteuil roulant et barres parallèles devant le miroir',
    imageClass: 'object-[50%_55%]',
  },
  {
    id: 'salle',
    src: cabinetSalle,
    alt: 'Postes de rééducation de la salle : espaliers avec sangles, step, déambulateur, tapis de marche, plots de motricité et vélo stationnaire',
    imageClass: 'object-[52%_52%]',
  },
  {
    id: 'philosophie',
    src: cabinetPhilosophie,
    alt: 'Cadre mural « Medicine adds days to life, Physical therapy adds life to days » près d’une horloge en bois',
    imageClass: 'object-[50%_54%]',
  },
];

function easeOutQuint(t: number) {
  return 1 - Math.pow(1 - t, 5);
}

function slideOffset(track: HTMLElement, slide: HTMLElement) {
  const startInset = parseFloat(getComputedStyle(track).paddingInlineStart) || 0;
  return Math.max(0, slide.offsetLeft - track.offsetLeft - startInset);
}

export function CabinetGallery() {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const offsetsRef = useRef<number[]>(photos.map(() => 0));
  const stopsRef = useRef<number[]>(photos.map((_, index) => index));
  const [stops, setStops] = useState<number[]>(() => photos.map((_, index) => index));
  const rafRef = useRef<number | null>(null);
  const timeoutRef = useRef<number | null>(null);
  const animatingRef = useRef(false);
  const indexRef = useRef(0);
  const dragRef = useRef<{ startX: number; startScroll: number; active: boolean }>({
    startX: 0,
    startScroll: 0,
    active: false,
  });

  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    indexRef.current = activeIndex;
  }, [activeIndex]);

  const stopAnimation = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (timeoutRef.current !== null) {
      window.clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    animatingRef.current = false;
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const first = slideRefs.current[0];
    if (!track || !first) return;

    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);

    offsetsRef.current = slideRefs.current.map((slide) => {
      if (!slide) return 0;
      return Math.min(maxScroll, slideOffset(track, slide));
    });

    const nextStops: number[] = [];
    offsetsRef.current.forEach((offset, index) => {
      const previous = nextStops[nextStops.length - 1];
      if (previous === undefined || Math.abs(offset - offsetsRef.current[previous]) > 1) {
        nextStops.push(index);
      }
    });
    stopsRef.current = nextStops;
    setStops((prev) =>
      prev.length === nextStops.length && prev.every((value, index) => value === nextStops[index])
        ? prev
        : nextStops,
    );

    if (!nextStops.includes(indexRef.current)) {
      const current = track.scrollLeft;
      let closest = nextStops[0] ?? 0;
      let best = Number.POSITIVE_INFINITY;
      for (const index of nextStops) {
        const distance = Math.abs(offsetsRef.current[index] - current);
        if (distance < best) {
          best = distance;
          closest = index;
        }
      }
      if (closest !== indexRef.current) {
        indexRef.current = closest;
        setActiveIndex(closest);
      }
    }
  }, []);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [measure]);

  useEffect(() => () => stopAnimation(), [stopAnimation]);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    const onVisibility = () => setTabVisible(!document.hidden);
    onVisibility();
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries.some((entry) => entry.isIntersecting));
      },
      { threshold: 0.15 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getTargetForIndex = useCallback((index: number) => {
    const track = trackRef.current;
    const slide = slideRefs.current[index];
    if (!track || !slide) return offsetsRef.current[index] ?? 0;
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    return Math.min(maxScroll, slideOffset(track, slide));
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const track = trackRef.current;
      if (!track) return;

      const wrapped = (index + photos.length) % photos.length;
      const target = getTargetForIndex(wrapped);

      setActiveIndex(wrapped);
      indexRef.current = wrapped;
      stopAnimation();

      const start = track.scrollLeft;
      const delta = target - start;
      if (Math.abs(delta) < 1) {
        track.scrollLeft = target;
        return;
      }

      if (reducedMotion) {
        track.scrollLeft = target;
        return;
      }

      const duration = Math.min(560, Math.max(360, 240 + Math.abs(delta) * 0.28));
      const startTime = performance.now();
      animatingRef.current = true;

      const tick = (now: number) => {
        if (!animatingRef.current) return;
        const t = Math.min(1, (now - startTime) / duration);
        track.scrollLeft = start + delta * easeOutQuint(t);
        if (t < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          track.scrollLeft = target;
          rafRef.current = null;
          animatingRef.current = false;
        }
      };

      // Apply the first frame synchronously so a paused rAF still moves at least once.
      track.scrollLeft = start + delta * easeOutQuint(0.16);
      rafRef.current = requestAnimationFrame(tick);

      timeoutRef.current = window.setTimeout(() => {
        if (!animatingRef.current) return;
        stopAnimation();
        track.scrollLeft = target;
      }, duration + 80);
    },
    [getTargetForIndex, reducedMotion, stopAnimation],
  );

  const syncIndexFromScroll = useCallback(() => {
    if (animatingRef.current) return;
    const track = trackRef.current;
    if (!track) return;

    const current = track.scrollLeft;
    let closest = 0;
    let best = Number.POSITIVE_INFINITY;
    stopsRef.current.forEach((index) => {
      const offset = offsetsRef.current[index] ?? 0;
      const distance = Math.abs(offset - current);
      if (distance < best) {
        best = distance;
        closest = index;
      }
    });
    if (closest !== indexRef.current) {
      indexRef.current = closest;
      setActiveIndex(closest);
    }
  }, []);

  const move = useCallback(
    (delta: number) => {
      const list = stopsRef.current;
      if (list.length < 2) return;
      const at = list.indexOf(indexRef.current);
      const from = at === -1 ? 0 : at;
      scrollToIndex(list[(from + delta + list.length) % list.length]);
    },
    [scrollToIndex],
  );

  const autoplayRunning =
    inView && tabVisible && !isPaused && !isDragging && !reducedMotion && stops.length > 1;

  useEffect(() => {
    if (!autoplayRunning) return;
    const id = window.setTimeout(() => {
      move(1);
    }, AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [autoplayRunning, activeIndex, move]);

  function handlePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    stopAnimation();
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragRef.current = {
      startX: event.clientX,
      startScroll: track.scrollLeft,
      active: true,
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    track.scrollLeft = dragRef.current.startScroll - (event.clientX - dragRef.current.startX);
  }

  function endDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    syncIndexFromScroll();
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      move(1);
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      move(-1);
    }
  }

  return (
    <div
      ref={rootRef}
      role="region"
      aria-roledescription="carousel"
      aria-label="Photos du cabinet"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      onKeyDown={handleKeyDown}
      className="container-page mt-8 md:mt-10"
    >
      <div
        ref={trackRef}
        onScroll={syncIndexFromScroll}
        onWheel={stopAnimation}
        onTouchStart={stopAnimation}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        className={cn(
          'flex w-full min-w-0 gap-3.5 overflow-x-auto pb-1 select-none [scrollbar-width:none] sm:gap-4 [&::-webkit-scrollbar]:hidden',
          isDragging ? 'cursor-grabbing' : 'cursor-grab',
        )}
      >
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            ref={(el) => {
              slideRefs.current[index] = el;
            }}
            className="relative aspect-[9/10] w-[68vw] max-w-[17.5rem] shrink-0 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/12 sm:w-[17.5rem] sm:max-w-none sm:rounded-3xl lg:w-[20rem] xl:w-[22rem]"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              loading="eager"
              decoding="sync"
              placeholder="blur"
              draggable={false}
              sizes={IMAGE_SIZES}
              className={cn('pointer-events-none size-full object-cover', photo.imageClass)}
            />
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-4 md:justify-between">
        <div className="flex items-center gap-0.5" role="tablist" aria-label="Choisir une photo">
          {stops.map((index, position) => {
            const photo = photos[index];
            const selected = index === activeIndex;
            return (
              <button
                key={photo.id}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-label={`Photo ${position + 1} sur ${stops.length}`}
                onClick={() => scrollToIndex(index)}
                className="group flex h-11 min-w-8 items-center justify-center px-1.5 focus-visible:outline-none"
              >
                <span
                  className={cn(
                    'block h-1.5 rounded-full transition-[width,background-color] duration-250 ease-out-strong group-focus-visible:ring-2 group-focus-visible:ring-sky group-focus-visible:ring-offset-2 group-focus-visible:ring-offset-brand-deep',
                    selected
                      ? 'w-7 bg-white'
                      : 'w-2 bg-white/30 [@media(hover:hover)_and_(pointer:fine)]:group-hover:bg-white/60',
                  )}
                />
              </button>
            );
          })}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Photo précédente"
            className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-[background-color,transform] duration-150 ease-out-strong active:scale-[0.95] focus-visible:ring-2 focus-visible:ring-sky focus-visible:outline-none [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/15"
          >
            <ChevronLeftIcon aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Photo suivante"
            className="grid size-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-[background-color,transform] duration-150 ease-out-strong active:scale-[0.95] focus-visible:ring-2 focus-visible:ring-sky focus-visible:outline-none [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white/15"
          >
            <ChevronRightIcon aria-hidden className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
