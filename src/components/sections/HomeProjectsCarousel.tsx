"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { PortableText } from "@portabletext/react";
import type { Project } from "@/lib/sanity/types";
import { usePointerFine } from "@/lib/hooks/usePointerFine";
import Button from "@/components/ui/Button";

const ptBlock = {
  block: { normal: ({ children }: { children?: React.ReactNode }) => <p>{children}</p> },
};

const FALLBACK_PROGETTI_DESCRIPTION = `It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters, as opposed to using 'Content here, content here', making it look like readable English. Many desktop publishing packages and web page editors now use…`;

const PLACEHOLDERS = [
  { id: "p1", img: "/assets/home-project-1.jpg", label: "Marina One Residence, Marina Way – SG", typology: "Residential" },
  { id: "p2", img: "/assets/home-project-2.jpg", label: "Marina One Residence, Marina Way – SG", typology: "Residential" },
  { id: "p3", img: "/assets/home-slide-1.jpg",   label: "Marina One Residence, Marina Way – SG", typology: "Residential" },
  { id: "p4", img: "/assets/home-slide-2.jpg",   label: "Marina One Residence, Marina Way – SG", typology: "Residential" },
];

const EDGE_ZONE = 140;

interface Props { projects: Project[]; progettiDescription?: unknown; }

export default function HomeProjectsCarousel({ projects, progettiDescription }: Props) {
  const isPointerFine = usePointerFine();
  const [idx, setIdx]             = useState(0);
  const [stepPx, setStepPx]       = useState(0);
  const [isMobile, setIsMobile]   = useState(false);

  const viewportRef  = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // swipe da tocco (solo mobile)
  const [dragDx, setDragDx]   = useState(0);
  const [dragging, setDragging] = useState(false);
  const dragStartX = useRef<number | null>(null);
  const dragMoved  = useRef(false);

  const useSanity = projects.length > 0;
  const total     = useSanity ? projects.length : PLACEHOLDERS.length;

  // su mobile mostra 1 card alla volta, su desktop 2
  const maxIdx  = Math.max(0, isMobile ? total - 1 : total - 2);
  // clamp derivato (niente setState in effect): se maxIdx si riduce
  // dopo un resize, l'indice effettivo resta in range
  const shownIdx = Math.min(idx, maxIdx);
  const canPrev = shownIdx > 0;
  const canNext = shownIdx < maxIdx;

  const prev = () => setIdx(Math.max(0, shownIdx - 1));
  const next = () => setIdx(Math.min(maxIdx, shownIdx + 1));

  // rileva pointer fine

  // step responsivo
  useEffect(() => {
    const update = () => {
      if (!viewportRef.current) return;
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      const w = viewportRef.current.offsetWidth;
      // mobile: 1 card (full width) + gap 14px | desktop: metà + gap 14px
      setStepPx(mobile ? w + 14 : (w + 14) / 2);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);


  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const wanted = x < EDGE_ZONE && canPrev ? "prev" : x > rect.width - EDGE_ZONE && canNext ? "next" : null;
    // scrivi solo se cambia — evita di floodare il MutationObserver del
    // cursore ad ogni mousemove (vedi stesso fix in GallerySlider)
    if (containerRef.current.getAttribute("cursor-type") === wanted) return;
    if (wanted) containerRef.current.setAttribute("cursor-type", wanted);
    else        containerRef.current.removeAttribute("cursor-type");
  };

  const handleMouseLeave = () => {
    containerRef.current?.removeAttribute("cursor-type");
  };

  // swipe su mobile: segue il dito, poi scatta alla card successiva/precedente
  const onSwipeStart = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isPointerFine || e.pointerType !== "touch") return;
    dragStartX.current = e.clientX;
    dragMoved.current = false;
    setDragging(true);
  };

  const onSwipeMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    if (Math.abs(dx) > 8) dragMoved.current = true;
    // resistenza ai bordi: se non c'è altra card, il movimento è smorzato
    const damped = (dx < 0 && !canNext) || (dx > 0 && !canPrev) ? dx * 0.3 : dx;
    setDragDx(damped);
  };

  const onSwipeEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    setDragging(false);
    setDragDx(0);
    const threshold = 50;
    if (dx < -threshold && canNext) next();
    else if (dx > threshold && canPrev) prev();
  };

  const onSwipeCancel = () => {
    dragStartX.current = null;
    setDragging(false);
    setDragDx(0);
  };

  return (
    <section className="relative">
      <div className="w-full h-[48px] bg-white shadow-[0px_6px_8px_0px_rgba(0,0,0,0.1)]" />

      <div className="px-[15px] md:px-[32px] pt-8 pb-16">
        <p className="text-base leading-normal text-black text-center mb-6">Progetti</p>
        <div className="text-base md:text-2xl font-medium leading-[1.2] text-primary mb-10">
          {progettiDescription
            ? <PortableText value={progettiDescription as Parameters<typeof PortableText>[0]["value"]} components={ptBlock} />
            : <p>{FALLBACK_PROGETTI_DESCRIPTION}</p>}
        </div>

        <div
          ref={containerRef}
          className="relative mb-10"
          onMouseMove={isPointerFine ? handleMouseMove : undefined}
          onMouseLeave={isPointerFine ? handleMouseLeave : undefined}
        >
          {/* Overlay trasparenti sui bordi: intercettano il click prima che
              arrivi alle Link delle card, così vicino al bordo si scrolla
              invece di aprire il progetto. */}
          {isPointerFine && (
            <>
              <button
                aria-label="Progetto precedente"
                onClick={prev}
                className="absolute inset-y-0 left-0 z-10"
                style={{ width: EDGE_ZONE, cursor: "none", pointerEvents: canPrev ? "auto" : "none" }}
              />
              <button
                aria-label="Progetto successivo"
                onClick={next}
                className="absolute inset-y-0 right-0 z-10"
                style={{ width: EDGE_ZONE, cursor: "none", pointerEvents: canNext ? "auto" : "none" }}
              />
            </>
          )}

          {/* Frecce mobili fisse (non scrollano con le card) */}
          {!isPointerFine && (
            <>
              <button
                onClick={(e) => { e.preventDefault(); prev(); }}
                className="absolute left-[5px] top-1/2 -translate-y-1/2 z-20 size-[48px] flex items-center justify-center rounded-full border-2 border-white mix-blend-difference"
                aria-label="Progetto precedente"
                disabled={!canPrev}
                style={{ opacity: canPrev ? 1 : 0.3 }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path fillRule="evenodd" clipRule="evenodd" d="M2.1,12l7.5,6.2L9,19l-9-7.5L9,4l0.6,0.8L2.1,11H24v1C24,12,2.1,12,2.1,12z"/>
                </svg>
              </button>
              <button
                onClick={(e) => { e.preventDefault(); next(); }}
                className="absolute right-[5px] top-1/2 -translate-y-1/2 z-20 size-[48px] flex items-center justify-center rounded-full border-2 border-white mix-blend-difference"
                aria-label="Progetto successivo"
                disabled={!canNext}
                style={{ opacity: canNext ? 1 : 0.3 }}
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
                  <path fillRule="evenodd" clipRule="evenodd" d="M21.9,12l-7.5,6.2L15,19l9-7.5L15,4l-0.6,0.8l7.5,6.2H0v1C0,12,21.9,12,21.9,12z"/>
                </svg>
              </button>
            </>
          )}
          <div
            className="overflow-hidden touch-pan-y"
            ref={viewportRef}
            onPointerDown={isPointerFine ? undefined : onSwipeStart}
            onPointerMove={isPointerFine ? undefined : onSwipeMove}
            onPointerUp={isPointerFine ? undefined : onSwipeEnd}
            onPointerCancel={isPointerFine ? undefined : onSwipeCancel}
          >
            <div
              className={`flex gap-[14px]${dragging ? "" : " transition-transform duration-500 ease-out"}`}
              style={{ transform: `translateX(${dragDx - shownIdx * stepPx}px)` }}
            >
              {useSanity
                ? projects.map((p, idx) => (
                    <div key={p._id} className="w-full md:w-[calc(50%-7px)] shrink-0">
                      <Link
                        href={`/progetti/${p.slug.current}`}
                        className="block group"
                        onClick={(e) => { if (dragMoved.current) { e.preventDefault(); dragMoved.current = false; } }}
                      >
                        {/* immagine senza frecce (frecce sono fisse sul carousel esterno) */}
                        <div className="relative aspect-[16/10] overflow-hidden mb-4">
                          {p.coverImageUrl
                            ? <Image src={p.coverImageUrl} alt={p.title} fill className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" priority={idx < 3} />
                            : <div className="w-full h-full bg-[#d9d9d9]" />}
                        </div>
                        <p className="text-[17.5px] leading-[1.5] text-primary mb-2 truncate group-hover:opacity-70 transition-opacity">
                          {p.title}{p.location ? `, ${p.location}` : ""}
                        </p>
                        <span className="inline-flex items-center border-2 border-[#000] rounded-full px-[10px] py-[3px] text-[11px] text-[#000] leading-[1.4] whitespace-nowrap">
                          {p.typology ?? "Residenziale"}
                        </span>
                      </Link>
                    </div>
                  ))
                : PLACEHOLDERS.map((p, idx) => (
                    <div key={p.id} className="w-full md:w-[calc(50%-7px)] shrink-0">
                      <div className="relative aspect-[16/10] overflow-hidden mb-4">
                        <Image src={p.img} alt="" fill className="object-cover" priority={idx < 3} />
                      </div>
                      <p className="text-[17.5px] leading-[1.5] text-primary mb-2 truncate">{p.label}</p>
                      <span className="inline-flex items-center border-2 border-[#000] rounded-full px-[10px] py-[3px] text-[11px] text-[#000] leading-[1.4] whitespace-nowrap">
                        {p.typology}
                      </span>
                    </div>
                  ))}
            </div>
          </div>
        </div>

        {/* bottone: full-width mobile, centrato desktop */}
        <div className="md:flex md:justify-center">
          <Button
            href="/progetti"
            variant="outlined"
            size="md"
            className="w-full md:w-auto"
          >
            Vai a tutti i progetti
          </Button>
        </div>
      </div>

      <div className="w-full h-[48px] bg-white shadow-[0px_6px_8px_0px_rgba(0,0,0,0.1)]" />
    </section>
  );
}
