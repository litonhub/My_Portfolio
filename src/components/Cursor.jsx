import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

const Cursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // Mobile device এ custom cursor hide থাকবে
    if (window.innerWidth <= 768) return;

    let mouseX = 0;
    let mouseY = 0;

    let ringX = 0;
    let ringY = 0;

    const moveCursor = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (cursorRef.current) {
        cursorRef.current.style.left = `${mouseX}px`;
        cursorRef.current.style.top = `${mouseY}px`;
      }
    };

    document.addEventListener("mousemove", moveCursor);

    // Smooth ring animation
    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.left = `${ringX}px`;
        ringRef.current.style.top = `${ringY}px`;
      }

      requestAnimationFrame(animateRing);
    };

    animateRing();

    // Hover effect
    const hoverElements = document.querySelectorAll(
      "a, button, .hover-target"
    );

    const addHover = () => {
      ringRef.current?.classList.add("scale-[1.8]");
      ringRef.current?.classList.add("border-violet-500");
    };

    const removeHover = () => {
      ringRef.current?.classList.remove("scale-[1.8]");
      ringRef.current?.classList.remove("border-violet-500");
    };

    hoverElements.forEach((el) => {
      el.addEventListener("mouseenter", addHover);
      el.addEventListener("mouseleave", removeHover);
    });

    return () => {
      document.removeEventListener("mousemove", moveCursor);

      hoverElements.forEach((el) => {
        el.removeEventListener("mouseenter", addHover);
        el.removeEventListener("mouseleave", removeHover);
      });
    };
  }, []);

  return (
    <>
      {/* Dot Cursor */}
      <motion.div
        ref={cursorRef}
        className="hidden md:flex fixed top-0 left-0 w-3 h-3 rounded-full bg-violet-500 pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2"
      />

      {/* Ring Cursor */}
      <motion.div
        ref={ringRef}
        className="hidden md:flex fixed top-0 left-0 w-10 h-10 rounded-full border border-violet-400/70 pointer-events-none z-[9998] -translate-x-1/2 -translate-y-1/2 transition-all duration-300"
      />
    </>
  );
};

export default Cursor;