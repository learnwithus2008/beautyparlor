export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeUpVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: EDITORIAL_EASE },
  },
};

export const softRevealVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.75, ease: EDITORIAL_EASE },
  },
};

export const viewportOnce = { once: true, amount: 'some' as const };
