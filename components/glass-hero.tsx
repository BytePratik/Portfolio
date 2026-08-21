"use client";

import { useEffect, useRef } from "react";

const DESKTOP_RADIUS = 235;
const MOBILE_RADIUS = 150;

type Point = { x: number; y: number };

export default function GlassHero() {
  const heroRef = useRef<HTMLElement | null>(null);

  // Pointer + animation state kept entirely in refs so pointer movement
  // and the rAF loop never trigger a React re-render.
  const rawRef = useRef<Point>({ x: -999, y: -999 });
  const smoothedRef = useRef<Point>({ x: -999, y: -999 });
  const currentRadiusRef = useRef<number>(0);
  const targetRadiusRef = useRef<number>(0);
  const trackingRef = useRef<boolean>(false);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const reducedMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const getFactors = () => {
      if (reducedMotionQuery.matches) {
        return { posFactor: 1, radiusFactor: 1 };
      }
      return { posFactor: 0.14, radiusFactor: 0.12 };
    };

    const tick = () => {
      const { posFactor, radiusFactor } = getFactors();
      const raw = rawRef.current;
      const smoothed = smoothedRef.current;

      smoothed.x += (raw.x - smoothed.x) * posFactor;
      smoothed.y += (raw.y - smoothed.y) * posFactor;

      currentRadiusRef.current +=
        (targetRadiusRef.current - currentRadiusRef.current) * radiusFactor;

      el.style.setProperty("--reveal-x", `${smoothed.x}px`);
      el.style.setProperty("--reveal-y", `${smoothed.y}px`);
      el.style.setProperty(
        "--reveal-radius",
        `${Math.max(currentRadiusRef.current, 0)}px`
      );

      frameRef.current = requestAnimationFrame(tick);
    };

    frameRef.current = requestAnimationFrame(tick);

    return () => {
      if (frameRef.current !== null) {
        cancelAnimationFrame(frameRef.current);
      }
    };
  }, []);

  const setPointImmediate = (x: number, y: number) => {
    rawRef.current = { x, y };
    smoothedRef.current = { x, y };
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    setPointImmediate(e.clientX, e.clientY);
    targetRadiusRef.current = DESKTOP_RADIUS;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") {
      rawRef.current = { x: e.clientX, y: e.clientY };
      return;
    }
    if (trackingRef.current) {
      rawRef.current = { x: e.clientX, y: e.clientY };
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    targetRadiusRef.current = 0;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") return;
    trackingRef.current = true;
    // const el = heroRef.current;
    // if (el && "setPointerCapture" in el) {
    //   try {
    //     el.setPointerCapture(e.pointerId);
    //   } catch {
    //     // Pointer capture not supported for this pointer type; safe to ignore.
    //   }
    // }
    setPointImmediate(e.clientX, e.clientY);
    targetRadiusRef.current = MOBILE_RADIUS;
  };

  const endTouch = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === "mouse") return;
    trackingRef.current = false;
    targetRadiusRef.current = 0;
  };

  return (
    <section
      ref={heroRef}
      className="hero"
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onPointerUp={endTouch}
      onPointerCancel={endTouch}
    >
      <div className="portrait-layer portrait-base" aria-hidden="true" />
      <div className="portrait-layer portrait-reveal" aria-hidden="true" />

      <div className="technical-layer" aria-hidden="true">
        <div className="technical-grid" />
        <div className="technical-circle" />
      </div>

      <div className="hero-content">
        <h1 className="headline">
          <span className="headline-line">
            <span>Building</span>
          </span>
          <span className="headline-line">
            <span>Practical</span>
          </span>
          <span className="headline-line">
            <span>Web Experiences.</span>
          </span>
        </h1>

        <div className="hero-bottom-row">
          <div className="hero-intro">
            <p>
              I build practical web experiences using modern frontend, backend,
              and database technologies.
            </p>
            <a
              className="explore-btn"
              href="https://github.com/BytePratik"
              target="_blank"
              rel="noreferrer"
            >
              Explore my work
            </a>
          </div>

          <p className="hero-tagline">
            <span>BUILDING THE</span>
            <span>WEB WITH</span>
            <span>PURPOSE.</span>
          </p>
        </div>
      </div>

      <header className="hero-nav">
        <div className="nav-identity">
          <svg
            className="nav-monogram"
            viewBox="0 0 34 34"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect
              x="0.75"
              y="0.75"
              width="32.5"
              height="32.5"
              rx="9.25"
              stroke="currentColor"
              strokeWidth="1.1"
            />
            <path
              d="M12.5 24V10.4H18.1C19.4 10.4 20.45 10.76 21.25 11.48C22.06 12.19 22.47 13.15 22.47 14.36C22.47 15.57 22.06 16.54 21.25 17.27C20.45 17.99 19.4 18.35 18.1 18.35H14.9V24H12.5ZM14.9 16.28H17.85C18.55 16.28 19.1 16.1 19.5 15.74C19.9 15.37 20.1 14.9 20.1 14.36C20.1 13.82 19.9 13.35 19.5 12.99C19.1 12.63 18.55 12.45 17.85 12.45H14.9V16.28Z"
              fill="currentColor"
            />
          </svg>
          <span className="nav-name">Pratik Singh</span>
        </div>

        <nav className="nav-links" aria-label="Primary">
          <a className="nav-link" href="#about">
            About
          </a>
          <a className="nav-link" href="#work">
            Work
          </a>
          <a className="nav-link" href="#process">
            Process
          </a>
          <a className="nav-link" href="#experiments">
            Experiments
          </a>
        </nav>

        <a
          className="nav-cta"
          href="mailto:singhpratik20814@gmail.com"
          target="_blank"
          rel="noreferrer"
        >
          Let&rsquo;s talk
        </a>
      </header>
    </section>
  );
}
