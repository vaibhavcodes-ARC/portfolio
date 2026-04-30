"use client";

import { useCallback, useEffect, useMemo, useRef, useState, memo } from "react";
import { gsap } from "gsap";
import "./TargetCursor.css";

type TargetCursorProps = {
  targetSelector?: string;
  spinDuration?: number;
  hideDefaultCursor?: boolean;
  hoverDuration?: number;
  parallaxOn?: boolean;
};

type CornerPosition = {
  x: number;
  y: number;
};

function TargetCursor({
  targetSelector = ".cursor-target, a, button, [role='button']",
  spinDuration = 2.4,
  hideDefaultCursor = true,
  hoverDuration = 0.18,
  parallaxOn = true,
}: TargetCursorProps) {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cornersRef = useRef<NodeListOf<HTMLDivElement> | null>(null);
  const spinTl = useRef<gsap.core.Timeline | null>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  const isActiveRef = useRef(false);
  const targetCornerPositionsRef = useRef<CornerPosition[] | null>(null);
  const tickerFnRef = useRef<(() => void) | null>(null);
  const activeStrengthRef = useRef({ current: 0 });
  const quickXRef = useRef<((value: number) => void) | null>(null);
  const quickYRef = useRef<((value: number) => void) | null>(null);
  const mouseFrameRef = useRef<number | null>(null);
  const lastMouseRef = useRef({ x: 0, y: 0 });

  const [isVisible, setIsVisible] = useState(false);

  const constants = useMemo(
    () => ({
      borderWidth: 3,
      cornerSize: 12,
    }),
    []
  );

  const moveCursor = useCallback((x: number, y: number) => {
    quickXRef.current?.(x);
    quickYRef.current?.(y);
  }, []);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor) return;

    // Cache corner elements
    cornersRef.current = cursor.querySelectorAll(".target-cursor-corner");

    // Only hide default cursor if custom cursor is actually visible (meaning they are using a mouse)
    if (isVisible && hideDefaultCursor) {
      document.body.classList.add("hide-default-cursor");
    } else {
      document.body.classList.remove("hide-default-cursor");
    }

    if (!cursor) return;

    const activeStrength = activeStrengthRef.current;

    let activeTarget: Element | null = null;
    let currentLeaveHandler: (() => void) | null = null;
    let resumeTimeout: ReturnType<typeof setTimeout> | null = null;

    const cleanupTarget = (target: Element) => {
      if (currentLeaveHandler) {
        target.removeEventListener("mouseleave", currentLeaveHandler);
      }
      currentLeaveHandler = null;
    };

    // Initialize cursor position (GSAP handles centering with xPercent/yPercent)
    gsap.set(cursor, {
      xPercent: -50,
      yPercent: -50,
      x: 0,
      y: 0,
      opacity: 0,
    });
    // Fade in cursor on load
    gsap.to(cursor, { opacity: 1, duration: 0.4, delay: 0.1 });

    quickXRef.current = gsap.quickSetter(cursor, "x", "px") as (value: number) => void;
    quickYRef.current = gsap.quickSetter(cursor, "y", "px") as (value: number) => void;

    const createSpinTimeline = () => {
      spinTl.current?.kill();
      spinTl.current = gsap.timeline({ repeat: -1 }).to(cursor, {
        rotation: "+=360",
        duration: spinDuration,
        ease: "none",
      });
    };

    createSpinTimeline();

    const tickerFn = () => {
      if (!targetCornerPositionsRef.current || !cursorRef.current || !cornersRef.current) return;

      const strength = activeStrength.current;
      if (strength === 0) return;

      const cursorX = Number(gsap.getProperty(cursorRef.current, "x"));
      const cursorY = Number(gsap.getProperty(cursorRef.current, "y"));

      Array.from(cornersRef.current).forEach((corner, i) => {
        const currentX = Number(gsap.getProperty(corner, "x"));
        const currentY = Number(gsap.getProperty(corner, "y"));
        const targetX = targetCornerPositionsRef.current![i].x - cursorX;
        const targetY = targetCornerPositionsRef.current![i].y - cursorY;
        const finalX = currentX + (targetX - currentX) * strength;
        const finalY = currentY + (targetY - currentY) * strength;
        gsap.set(corner, {
          x: finalX,
          y: finalY,
        });
      });
    };

    tickerFnRef.current = tickerFn;

    const moveHandler = (event: PointerEvent) => {
      if (event.pointerType === "touch") {
        if (isVisible) setIsVisible(false);
        return;
      }
      
      if (!isVisible) {
        setIsVisible(true);
      }
      
      lastMouseRef.current = { x: event.clientX, y: event.clientY };
      
      if (mouseFrameRef.current !== null) return;

      mouseFrameRef.current = requestAnimationFrame(() => {
        mouseFrameRef.current = null;
        moveCursor(lastMouseRef.current.x, lastMouseRef.current.y);
      });
    };
    
    window.addEventListener("pointermove", moveHandler, { passive: true });

    const scrollHandler = () => {
      if (!activeTarget || !cursorRef.current) return;
      const mouseX = Number(gsap.getProperty(cursorRef.current, "x"));
      const mouseY = Number(gsap.getProperty(cursorRef.current, "y"));
      const elementUnderMouse = document.elementFromPoint(mouseX, mouseY);
      const isStillOverTarget =
        elementUnderMouse && (elementUnderMouse === activeTarget || elementUnderMouse.closest(targetSelector) === activeTarget);
      if (!isStillOverTarget) {
        currentLeaveHandler?.();
      }
    };
    window.addEventListener("scroll", scrollHandler, { passive: true });

    const mouseDownHandler = () => {
      if (!dotRef.current) return;
      gsap.to(dotRef.current, { scale: 0.7, duration: 0.22, overwrite: "auto" });
      gsap.to(cursorRef.current, { scale: 0.9, duration: 0.18, overwrite: "auto" });
    };

    const mouseUpHandler = () => {
      if (!dotRef.current) return;
      gsap.to(dotRef.current, { scale: 1, duration: 0.24, overwrite: "auto" });
      gsap.to(cursorRef.current, { scale: 1, duration: 0.18, overwrite: "auto" });
    };

    window.addEventListener("mousedown", mouseDownHandler);
    window.addEventListener("mouseup", mouseUpHandler);

    const enterHandler = (event: MouseEvent) => {
      const directTarget = event.target;
      if (!(directTarget instanceof Element)) return;

      let current: Element | null = directTarget;
      let target: Element | null = null;
      while (current && current !== document.body) {
        if (current.matches(targetSelector)) {
          target = current;
          break;
        }
        current = current.parentElement;
      }

      if (!target || !cursorRef.current || !cornersRef.current || activeTarget === target) return;
      if (activeTarget) cleanupTarget(activeTarget);
      if (resumeTimeout) {
        clearTimeout(resumeTimeout);
        resumeTimeout = null;
      }

      activeTarget = target;
      const corners = Array.from(cornersRef.current);
      corners.forEach((corner) => gsap.killTweensOf(corner));

      gsap.killTweensOf(cursorRef.current, "rotation");
      spinTl.current?.pause();
      gsap.set(cursorRef.current, { rotation: 0 });

      const rect = target.getBoundingClientRect();
      const { borderWidth, cornerSize } = constants;
      const cursorX = Number(gsap.getProperty(cursorRef.current, "x"));
      const cursorY = Number(gsap.getProperty(cursorRef.current, "y"));

      targetCornerPositionsRef.current = [
        { x: rect.left - borderWidth, y: rect.top - borderWidth },
        { x: rect.right + borderWidth - cornerSize, y: rect.top - borderWidth },
        { x: rect.right + borderWidth - cornerSize, y: rect.bottom + borderWidth - cornerSize },
        { x: rect.left - borderWidth, y: rect.bottom + borderWidth - cornerSize },
      ];

      isActiveRef.current = true;
      if (tickerFnRef.current) gsap.ticker.add(tickerFnRef.current);

      gsap.to(activeStrength, {
        current: 1,
        duration: hoverDuration,
        ease: "power2.out",
      });

      corners.forEach((corner, i) => {
        gsap.to(corner, {
          x: targetCornerPositionsRef.current![i].x - cursorX,
          y: targetCornerPositionsRef.current![i].y - cursorY,
          duration: 0.18,
          ease: "power2.out",
          overwrite: "auto",
        });
      });

      const leaveHandler = () => {
        if (tickerFnRef.current) gsap.ticker.remove(tickerFnRef.current);

        isActiveRef.current = false;
        targetCornerPositionsRef.current = null;
        gsap.set(activeStrength, { current: 0, overwrite: true });
        activeTarget = null;

        if (cornersRef.current) {
          const resetPositions = [
            { x: -cornerSize * 1.5, y: -cornerSize * 1.5 },
            { x: cornerSize * 0.5, y: -cornerSize * 1.5 },
            { x: cornerSize * 0.5, y: cornerSize * 0.5 },
            { x: -cornerSize * 1.5, y: cornerSize * 0.5 },
          ];
          const tl = gsap.timeline();
          Array.from(cornersRef.current).forEach((corner, index) => {
            tl.to(corner, { ...resetPositions[index], duration: 0.28, ease: "power3.out" }, 0);
          });
        }

        resumeTimeout = setTimeout(() => {
          if (!activeTarget && cursorRef.current) createSpinTimeline();
          resumeTimeout = null;
        }, 50);

        cleanupTarget(target);
      };

      currentLeaveHandler = leaveHandler;
      target.addEventListener("mouseleave", leaveHandler);
    };

    window.addEventListener("mouseover", enterHandler, { passive: true });

    return () => {
      if (tickerFnRef.current) gsap.ticker.remove(tickerFnRef.current);
      if (mouseFrameRef.current !== null) cancelAnimationFrame(mouseFrameRef.current);
      window.removeEventListener("pointermove", moveHandler);
      window.removeEventListener("mouseover", enterHandler);
      window.removeEventListener("scroll", scrollHandler);
      window.removeEventListener("mousedown", mouseDownHandler);
      window.removeEventListener("mouseup", mouseUpHandler);
      if (activeTarget) cleanupTarget(activeTarget);
      if (resumeTimeout) clearTimeout(resumeTimeout);
      spinTl.current?.kill();
      document.body.classList.remove("hide-default-cursor");
    };
  }, [targetSelector, spinDuration, moveCursor, constants, hideDefaultCursor, isVisible, hoverDuration, parallaxOn]);

  useEffect(() => {
    if (!cursorRef.current) return;
    spinTl.current?.kill();
    spinTl.current = gsap.timeline({ repeat: -1 }).to(cursorRef.current, {
      rotation: "+=360",
      duration: spinDuration,
      ease: "none",
    });
  }, [spinDuration]);

  return (
    <div ref={cursorRef} className={`target-cursor-wrapper ${isVisible ? "is-visible" : ""}`}>
      <div ref={dotRef} className="target-cursor-dot" />
      <div className="target-cursor-corner corner-tl" />
      <div className="target-cursor-corner corner-tr" />
      <div className="target-cursor-corner corner-br" />
      <div className="target-cursor-corner corner-bl" />
    </div>
  );
}

export default memo(TargetCursor);
