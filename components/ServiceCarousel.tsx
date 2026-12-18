"use client";
import { services } from "@/app/services";
import React, { ReactNode, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bolt,
  ChevronLeft,
  ChevronRight,
  MoveRight,
  Pause,
  PlayIcon,
} from "lucide-react";

const servicesWrap = "mx-auto w-full max-w-[1280px] px-5 sm:px-8 lg:px-12";
const primary =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-lg bg-amber px-5 py-2.5 text-sm font-bold text-[#171109] transition hover:bg-[#ffd489]";
const secondary =
  "inline-flex min-h-12 items-center justify-center gap-3 rounded-lg border border-white/25 bg-[#181818]/70 px-5 py-2.5 text-sm font-semibold transition hover:border-amber hover:text-amber";
const iconButton =
  "grid size-11 shrink-0 place-items-center rounded-lg border border-white/18 bg-[#171717] text-white transition hover:border-amber hover:text-amber";

const SLIDE_MS = 3200; // time each slide stays (also the progress line duration)
const IDLE_MS = 2000; // how long to wait after the last touch before auto-moving

// FIX 3: these live OUTSIDE the main component so React doesn't remount them
// on every re-render (which happened on every drag frame).
function Eyebrow({
  number,
  children,
}: {
  number: string;
  children: ReactNode;
}) {
  return (
    <p className="flex items-center gap-3 text-sm font-bold tracking-[.16em] text-amber uppercase">
      <span className="font-mono text-sm tracking-normal">{number}</span>
      <span className="h-px w-6 bg-amber/65" />
      {children}
    </p>
  );
}

function ServiceLinks({ items }: { items: typeof services }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.slug}>
          <Link
            href={`/services/${item.slug}`}
            className="flex min-h-12 items-center justify-between gap-3 rounded-lg border border-white/12 bg-[#181818] px-4 py-2.5 text-sm font-semibold transition hover:border-amber hover:text-amber"
          >
            {item.name}
            <span className="text-amber">
              <MoveRight size={"16"} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ServiceCarousel({ directory = false }: { directory?: boolean }) {
  const [position, setPosition] = useState(0);
  const [offset, setOffset] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [playing, setPlaying] = useState(true); // manual pause/play button
  const [idle, setIdle] = useState(true); // true when nobody touched it for 2s
  const idleTimer = useRef<number | null>(null);
  const drag = useRef<{ start: number; id: number; moved: boolean } | null>(
    null,
  );
  // FIX 1: remembers that a drag just ended, so the click that follows
  // the finger lifting doesn't trigger choose() and spin the ring again.
  const justDragged = useRef(false);

  const count = services.length;
  // degrees between two neighbouring cards (360 / number of services)
  const step = count > 0 ? 360 / count : 0;
  // keep the same card spacing as the original 6-card ring, whatever the count is.
  // original radius * k  ->  cards never overlap and never drift apart.
  const geometryCount = Math.max(count, 3);
  const k = Math.tan(Math.PI / 6) / Math.tan(Math.PI / geometryCount);

  const selected = count > 0 ? ((position % count) + count) % count : 0;
  const current = services[selected];
  const running = playing && idle && !dragging && !hovered && count > 1;

  // call this on any user interaction: pauses auto-move, resumes after 2s of no touching
  function interact() {
    setIdle(false);
    if (idleTimer.current) window.clearTimeout(idleTimer.current);
    idleTimer.current = window.setTimeout(() => setIdle(true), IDLE_MS);
  }

  // jump to a card by the shortest way round the ring
  function choose(index: number) {
    if (justDragged.current) return; // ignore the click that follows a drag
    interact();
    let delta = (((index - selected) % count) + count) % count;
    if (delta > count / 2) delta -= count;
    setPosition(position + delta);
  }

  // auto-advance: one timer per slide, restarts whenever the position changes
  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(
      () => setPosition((value) => value + 1),
      SLIDE_MS,
    );
    return () => window.clearTimeout(timer);
  }, [running, position]);

  // clean up the idle timer on unmount
  useEffect(() => {
    return () => {
      if (idleTimer.current) window.clearTimeout(idleTimer.current);
    };
  }, []);

  if (count === 0) return null;

  return (
    <section
      id="services"
      className="border-b border-white/10 bg-[#101010] py-14 sm:py-[68px] lg:py-24"
    >
      <style>{`@keyframes service-progress{from{transform:scaleX(0)}to{transform:scaleX(1)}}`}</style>
      <div className={servicesWrap}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow number="01">
              {directory ? "Service showcase" : "What we do"}
            </Eyebrow>
            <h2 className="mt-3 font-display text-[clamp(2.3rem,5vw,4.75rem)] leading-[1.02] font-bold tracking-[-.065em]">
              {directory ? "Find the right service" : "Explore our services"}
              <span className="text-amber">.</span>
            </h2>
            <p className="mt-3 max-w-lg text-base leading-relaxed text-muted">
              {directory
                ? "Rotate the carousel to preview a service, or jump to any service below."
                : "From quick fixes to complete upgrades, find the right service for your space."}
            </p>
          </div>
          <div
            className="flex items-center gap-2"
            aria-label="Service carousel controls"
          >
            <span className="mr-2 font-mono text-sm text-muted">
              <span className="text-amber">
                {String(selected + 1).padStart(2, "0")}
              </span>{" "}
              / {count}
            </span>
            <button
              type="button"
              className={iconButton}
              aria-label="Previous service"
              onClick={() => {
                interact();
                setPosition(position - 1);
              }}
            >
              <ChevronLeft className="stroke-1" size={"18px"} />
            </button>
            <button
              type="button"
              className={iconButton}
              aria-label="Next service"
              onClick={() => {
                interact();
                setPosition(position + 1);
              }}
            >
              <ChevronRight className="stroke-1" size={"18px"} />
            </button>
          </div>
        </div>

        {/* FIX 4: translateZ(0) gives Safari its own compositing layer so
            preserve-3d inside overflow-hidden doesn't flicker */}
        <div className="relative mt-7 overflow-hidden rounded-xl border border-white/12 bg-[#151311] [transform:translateZ(0)] lg:mt-9">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_55%,#533719_0%,#211a13_35%,#131210_72%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#efac4620_1px,transparent_1px),linear-gradient(to_bottom,#efac4620_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
          />
          <div className="absolute top-3 right-3 z-10 sm:top-4 sm:right-4">
            <button
              type="button"
              className={iconButton}
              aria-label={
                playing ? "Pause automatic rotation" : "Play automatic rotation"
              }
              onClick={() => {
                setPlaying(!playing);
                setIdle(true);
              }}
            >
              {playing ? <Pause size={17} /> : <PlayIcon size={17} />}
            </button>
          </div>
          <div
            role="group"
            aria-roledescription="carousel"
            aria-label="Electrical services"
            className="relative flex h-[304px] touch-pan-y select-none items-center justify-center [perspective:950px] [--radius:155px] sm:h-[365px] sm:[--radius:258px] lg:h-[440px] lg:[perspective:1400px] lg:[--radius:330px] xl:h-[480px] xl:[--radius:380px]"
            onKeyDown={(event) => {
              if (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
                return;
              event.preventDefault();
              interact();
              setPosition(
                (value) => value + (event.key === "ArrowRight" ? 1 : -1),
              );
            }}
            onPointerDown={(event) => {
              interact();
              if (event.button === 0 && event.isPrimary)
                drag.current = {
                  start: event.clientX,
                  id: event.pointerId,
                  moved: false,
                };
            }}
            onPointerMove={(event) => {
              const active = drag.current;
              if (!active || active.id !== event.pointerId) return;
              const distance = event.clientX - active.start;
              if (!active.moved && Math.abs(distance) > 8) {
                active.moved = true;
                event.currentTarget.setPointerCapture(event.pointerId);
                setDragging(true);
              }
              if (active.moved) setOffset(distance * 0.42);
            }}
            onPointerUp={(event) => {
              interact();
              const active = drag.current;
              if (!active || active.id !== event.pointerId) return;
              if (active.moved) {
                // FIX 1: swallow the click that fires right after a drag
                justDragged.current = true;
                window.setTimeout(() => {
                  justDragged.current = false;
                }, 0);

                const distance = event.clientX - active.start;
                if (Math.abs(distance) > 24)
                  setPosition(
                    (value) =>
                      value -
                      Math.sign(distance) *
                        Math.max(
                          1,
                          Math.round((Math.abs(distance) * 0.42) / step),
                        ),
                  );
              }
              drag.current = null;
              setDragging(false);
              setOffset(0);
            }}
            onPointerCancel={() => {
              interact();
              drag.current = null;
              setDragging(false);
              setOffset(0);
            }}
          >
            {/* FIX 4: will-change hints the browser to keep this layer on the GPU */}
            <div
              className={`relative h-[150px] w-[148px] [transform-style:preserve-3d] [will-change:transform] sm:h-[180px] sm:w-[224px] lg:h-[250px] lg:w-[310px] xl:h-[360px] xl:w-[352px] ${dragging ? "cursor-grabbing" : "motion-safe:transition-transform motion-safe:duration-500"}`}
              style={{
                transform: `translateZ(calc(var(--radius) * ${-k})) rotateY(${position * -step + offset}deg)`,
              }}
            >
              {services.map((service, index) => {
                const isSelected = selected === index;
                return (
                  <button
                    // FIX 2: only a real mouse should set "hovered". On phones
                    // a tap fires mouseenter but never mouseleave, which froze
                    // auto-rotation and left the card stuck floating.
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setHovered(true);
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === "mouse") setHovered(false);
                    }}
                    key={service.slug ?? service.name}
                    type="button"
                    aria-label={`${service.name}${isSelected ? ", selected" : ""}`}
                    aria-pressed={isSelected}
                    onClick={() => choose(index)}
                    className={`group absolute inset-0 isolate rounded-2xl border bg-[#1d1610] text-left outline outline-1 outline-offset-1 transition-[translate,box-shadow,border-color] duration-500 [backface-visibility:hidden] [@media(hover:hover)]:hover:[translate:0_-10px] [@media(hover:hover)]:hover:border-amber [@media(hover:hover)]:hover:shadow-[0_0_0_1px_#efac4660,0_18px_50px_-10px_#fdb75675] ${
                      dragging ? "cursor-grabbing" : "cursor-grab"
                    } ${
                      isSelected
                        ? "border-amber outline-amber/40 shadow-[0_0_0_1px_#efac4660,0_18px_50px_-10px_#fdb75675]"
                        : "border-white/15 outline-white/10 shadow-[0_10px_30px_-12px_#000]"
                    }`}
                    style={{
                      transform: `rotateY(${index * step}deg) translateZ(calc(var(--radius) * ${k}))`,
                    }}
                    tabIndex={isSelected ? 0 : -1}
                  >
                    {/* invisible strip under the card so hover doesn't flicker when it floats up */}
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-full h-4"
                    />

                    {/* clipped inner layer so the glow and outline on the button stay visible */}
                    <span className="absolute inset-0 isolate overflow-hidden rounded-2xl">
                      {/* fallback if the image fails to load */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 -z-30 bg-[radial-gradient(circle_at_30%_20%,#5a3d1c,#1d1610_70%)]"
                      />

                      <img
                        aria-hidden="true"
                        alt=""
                        src={service.image}
                        draggable={false}
                        onError={(event) => {
                          event.currentTarget.hidden = true;
                        }}
                        className={`absolute inset-0 -z-20 size-full object-cover transition-all duration-700 [@media(hover:hover)]:group-hover:brightness-[.75] ${
                          isSelected
                            ? "scale-105 brightness-100 saturate-110"
                            : "scale-100 brightness-[.6] saturate-75"
                        }`}
                      />

                      {/* readable bottom gradient + soft top vignette */}
                      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/35 to-transparent" />
                      <span className="absolute inset-x-0 top-0 -z-10 h-1/3 bg-gradient-to-b from-black/45 to-transparent" />

                      {/* inner highlight ring */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-[3px] rounded-[13px] border border-white/10"
                      />

                      {/* number chip (glass) */}
                      <span className="absolute top-2.5 left-2.5 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-2.5 py-1 font-mono text-[11px] leading-none text-amber backdrop-blur-md sm:top-3 sm:left-3 sm:text-xs">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      {/* arrow chip, only on the active card */}
                      <span
                        aria-hidden="true"
                        className={`absolute top-2.5 right-2.5 grid size-7 place-items-center rounded-full bg-amber text-[#171109] transition-all duration-500 sm:top-3 sm:right-3 sm:size-8 ${
                          isSelected
                            ? "scale-100 opacity-100"
                            : "scale-75 opacity-0"
                        }`}
                      >
                        <Bolt size={14} />
                      </span>

                      {/* title block */}
                      <span className="absolute inset-x-3 bottom-3 flex flex-col gap-1.5 sm:inset-x-4 sm:bottom-4 lg:inset-x-5 lg:bottom-5">
                        <span className="hidden text-[11px] font-semibold tracking-[.14em] text-amber/90 uppercase sm:block">
                          {service.type}
                        </span>
                        <span className="font-display text-sm leading-[1.1] font-bold tracking-tight text-white drop-shadow-[0_2px_8px_rgba(0,0,0,.6)] sm:text-lg lg:text-xl xl:text-2xl">
                          {service.name}
                        </span>
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-1 border-t border-white/10 bg-[#151310] px-3 sm:px-5">
            <p className="my-2 text-sm text-muted">Drag to rotate</p>
            <div className="flex flex-wrap" aria-label="Jump to a service">
              {services.map((service, index) => (
                <button
                  key={service.slug ?? service.name}
                  type="button"
                  aria-label={`Show ${service.name}`}
                  aria-pressed={index === selected}
                  onClick={() => choose(index)}
                  className="hidden sm:grid min-h-11 min-w-11 place-items-center rounded-md"
                >
                  <span
                    className={`h-1.5  rounded-full ${index === selected ? "w-5 bg-amber" : "w-1.5 bg-[#969089]"}`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* loading line: fills while waiting for the next slide */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[3px] bg-white/5 transition-opacity duration-300 ${
              running ? "opacity-100" : "opacity-0"
            }`}
          >
            <span
              key={position}
              className="block h-full origin-left bg-amber shadow-[0_0_10px_#fdb75699]"
              style={{
                animation: `service-progress ${SLIDE_MS}ms linear forwards`,
                animationPlayState: running ? "running" : "paused",
              }}
            />
          </div>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/12 bg-[#181818] p-5 sm:p-6 lg:p-8">
          <div aria-live={playing ? "off" : "polite"}>
            <p className="text-sm font-medium text-amber">{current.type}</p>
            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight lg:text-3xl">
              {current.name}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-muted lg:text-base">
              {current.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href={`/services/${current.slug}`} className={primary}>
                View service details
                <MoveRight size={"16px"} />
              </Link>
              <Link
                href={`/contact?service=${current.slug}`}
                className={secondary}
              >
                Contact about this service
              </Link>
            </div>
          </div>
        </div>
        {directory ? (
          <>
            <h3 className="mt-8 mb-3 font-display text-xl font-bold tracking-tight">
              All services
            </h3>
            <ServiceLinks items={services} />
          </>
        ) : (
          <Link href="/services" className={`${secondary} mt-6`}>
            Browse all services
            <MoveRight size={"16px"} />
          </Link>
        )}
      </div>
    </section>
  );
}

export default ServiceCarousel;
