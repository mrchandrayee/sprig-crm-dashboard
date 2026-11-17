function playTimeline(delay: number) {
  gsap.fromTo(tlEl, { y: 24, opacity: 0 }, {
    y: 0, opacity: 1, duration: 0.6,
    ease: 'power3.out', delay,
  });
  gsap.fromTo($$('.dtl__bar', tlEl), { scaleX: 0 }, {
    scaleX: 1, duration: 0.8, ease: 'power3.out',
    transformOrigin: '0% 50%',
    stagger: { each: 0.03, amount: 0.7 },
    delay: delay + 0.2,
  });
  gsap.fromTo($$('.dtl__today', tlEl), { scaleY: 0 }, {
    scaleY: 1, duration: 0.7, ease: 'power3.inOut',
    transformOrigin: '50% 0%', delay: delay + 0.3,
  });
}
