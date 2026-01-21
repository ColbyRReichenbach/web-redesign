import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);
}

/**
 * Initializes staggered reveals for elements with the .luxury-reveal class.
 */
export const initLuxuryReveals = () => {
    const sections = document.querySelectorAll(".luxury-reveal");

    sections.forEach((section) => {
        const items = section.querySelectorAll(".stagger-item");
        if (items.length === 0) return;

        gsap.fromTo(
            items,
            {
                y: 30,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 1.2,
                ease: "power3.out",
                stagger: 0.15,
                scrollTrigger: {
                    trigger: section,
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                }
            }
        );
    });
};

/**
 * Initializes subtle parallax effects for background elements.
 */
export const initParallax = () => {
    gsap.utils.toArray<HTMLElement>(".parallax-bg").forEach((bg) => {
        gsap.to(bg, {
            yPercent: 15,
            ease: "none",
            scrollTrigger: {
                trigger: bg,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            },
        });
    });
};

/**
 * Handles page transition fade out
 */
export const triggerPageExit = () => {
    const overlay = document.getElementById('gl-transition-overlay');
    if (overlay) {
        overlay.classList.add('gl-overlay-active');
    }
};
