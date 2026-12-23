"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import type { ProjectImage } from "@/data/olafenwa";

interface SlideshowProps {
  images: ProjectImage[];
  title: string;
  preview?: boolean;
}

interface PagerProps {
  index: number;
  count: number;
  onSelect: (index: number) => void;
}

function Pager({ index, count, onSelect }: PagerProps) {
  return (
    <>
      {[-1, 1].map((direction) => (
        <button
          key={direction}
          type="button"
          aria-label={direction < 0 ? "Previous screenshot" : "Next screenshot"}
          onClick={() => onSelect(index + direction)}
          className={`absolute top-1/2 z-10 flex size-8 -translate-y-1/2 items-center justify-center rounded-full bg-[var(--color-ink)] text-white opacity-60 transition-opacity duration-200 before:absolute before:-inset-1.5 hover:opacity-100 focus-visible:opacity-100 ${direction < 0 ? "left-3" : "right-3"}`}
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
          >
            <path
              d={direction < 0 ? "M10 3L5 8l5 5" : "M6 3l5 5-5 5"}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      ))}
      <div className="absolute bottom-3 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
        {Array.from({ length: count }, (_, position) => (
          <button
            key={position}
            type="button"
            onClick={() => onSelect(position)}
            aria-label={`Go to screenshot ${position + 1}`}
            aria-current={position === index ? "true" : undefined}
            className={`relative size-1.5 rounded-full shadow-sm shadow-black/40 transition-colors duration-200 before:absolute before:-inset-x-[3px] before:-inset-y-2 ${
              position === index
                ? "bg-[var(--color-accent)]"
                : "bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </div>
      <span className="sr-only" aria-live="polite" aria-atomic="true">
        Screenshot {index + 1} of {count}
      </span>
    </>
  );
}

export function Slideshow({ images, title, preview = false }: SlideshowProps) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const [zoomed, setZoomed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const zoomCenter = useRef({ x: 0.5, y: 0.5 });
  const dragged = useRef(false);
  const current = images[index];
  const cover = preview ? images[0] : current;
  useLayoutEffect(() => {
    const area = viewport.current;
    if (!zoomed || !area) return;
    area.scrollLeft =
      area.scrollWidth * zoomCenter.current.x - area.clientWidth / 2;
    area.scrollTop =
      area.scrollHeight * zoomCenter.current.y - area.clientHeight / 2;
  }, [zoomed]);

  if (!current || !cover) return null;

  const select = (target: number) => {
    setZoomed(false);
    setIndex((target + images.length) % images.length);
  };
  const pager = images.length > 1 && (
    <Pager index={index} count={images.length} onSelect={select} />
  );

  return (
    <div role="group" aria-label={`${title} screenshots`}>
      <div className="relative overflow-hidden rounded-lg border border-[var(--color-line)] bg-[var(--color-card)] focus-within:ring-2 focus-within:ring-[var(--color-accent)]">
        <motion.button
          type="button"
          aria-label={`Enlarge ${title} screenshot`}
          aria-haspopup="dialog"
          onPointerDown={() => {
            dragged.current = false;
          }}
          onDragStart={() => {
            dragged.current = true;
          }}
          drag={preview || images.length < 2 ? false : "x"}
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.2}
          dragMomentum={false}
          onDragEnd={(_, info) => {
            if (
              Math.abs(info.offset.x) > 50 ||
              Math.abs(info.velocity.x) > 400
            ) {
              select(index + (info.offset.x < 0 ? 1 : -1));
            }
          }}
          onClick={(event) => {
            if (dragged.current && event.detail > 0) return;
            setOpen(true);
            dialog.current?.showModal();
          }}
          className={
            preview
              ? "group block aspect-video w-full enabled:cursor-zoom-in"
              : "group block w-full touch-pan-y enabled:cursor-zoom-in"
          }
          style={
            preview
              ? undefined
              : {
                  aspectRatio: Math.min(
                    ...images.map((image) => image.width / image.height),
                  ),
                }
          }
        >
          <Image
            src={cover.src}
            alt={cover.alt}
            width={cover.width}
            height={cover.height}
            draggable={false}
            sizes={
              preview
                ? "(max-width: 639px) 92vw, 338px"
                : "(max-width: 760px) 93vw, 704px"
            }
            className={
              preview
                ? "h-full w-full object-cover object-left-top"
                : "h-full w-full object-contain"
            }
          />
          <span className="absolute right-2.5 bottom-2.5 flex size-8 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white group-hover:bg-[var(--color-accent)]">
            <svg
              aria-hidden="true"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 4h6v6m0-6-6 6M10 20H4v-6m0 6 6-6" />
            </svg>
          </span>
        </motion.button>
        {!preview && pager}
      </div>

      <dialog
        ref={dialog}
        aria-label={`${title} screenshot viewer`}
        className="fixed inset-0 m-auto h-[96dvh] max-h-none w-[96vw] max-w-none overflow-hidden bg-[#161616] text-white backdrop:bg-[#161616]"
        onClose={() => {
          setOpen(false);
          setZoomed(false);
          if (preview) setIndex(0);
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(event) => {
          if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
          event.preventDefault();
          select(index + (event.key === "ArrowRight" ? 1 : -1));
        }}
      >
        <div className="flex h-full flex-col gap-2">
          <div className="flex items-center gap-2 pl-2">
            <span className="mr-auto truncate font-medium">{title}</span>
            <button
              type="button"
              aria-label="Close screenshot viewer"
              className="order-last size-11 shrink-0 rounded-full text-2xl hover:bg-white/10"
              onClick={() => dialog.current?.close()}
            >
              ×
            </button>
            <button
              type="button"
              className="min-h-11 shrink-0 rounded-full px-3 font-mono text-[13px] hover:bg-white/10"
              onClick={() => {
                zoomCenter.current = { x: 0.5, y: 0.5 };
                setZoomed(!zoomed);
              }}
            >
              {zoomed ? "Fit to screen" : "Zoom in"}
            </button>
          </div>
          <div className="relative flex min-h-0 flex-1">
            <div
              ref={viewport}
              className="flex min-h-0 flex-1 overflow-auto overscroll-contain [container-type:size]"
              onClick={(event) => {
                if (event.target === event.currentTarget)
                  dialog.current?.close();
              }}
            >
              {open && (
                <button
                  type="button"
                  aria-label={zoomed ? "Zoom out" : "Enlarge image further"}
                  onClick={(event) => {
                    const bounds = event.currentTarget.getBoundingClientRect();
                    zoomCenter.current =
                      event.detail === 0
                        ? { x: 0.5, y: 0.5 }
                        : {
                            x: (event.clientX - bounds.left) / bounds.width,
                            y: (event.clientY - bounds.top) / bounds.height,
                          };
                    setZoomed(!zoomed);
                  }}
                  className={
                    zoomed
                      ? "m-auto shrink-0 enabled:cursor-zoom-out"
                      : "m-auto max-h-full max-w-full enabled:cursor-zoom-in"
                  }
                  style={
                    zoomed
                      ? { width: `max(155%, ${current.width}px)` }
                      : {
                          aspectRatio: current.width / current.height,
                          width: "100%",
                          maxWidth: `calc(100cqh * ${current.width / current.height})`,
                        }
                  }
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    width={current.width}
                    height={current.height}
                    unoptimized
                    draggable={false}
                    className="h-auto w-full"
                  />
                </button>
              )}
            </div>
            {pager}
          </div>
          <p
            className="mx-auto max-w-[64ch] text-center text-[14px] leading-relaxed text-white/80"
            aria-live="polite"
          >
            {current.alt}
          </p>
        </div>
      </dialog>
    </div>
  );
}
