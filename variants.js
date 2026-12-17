export const fadeIn = (direction, delay) => {
  return {
    // Exit must be fast with NO delay: AnimatePresence mode='wait' blocks the
    // next page from mounting until every exiting element has finished, so a
    // slow/delayed exit is felt as navigation lag on every nav click.
    hidden: {
      y: direction === 'up' ? 80 : direction === 'down' ? -80 : 0,
      opacity: 0,
      x: direction === 'left' ? 80 : direction === 'right' ? -80 : 0,
      transition: {
        type: 'tween',
        duration: 0.25,
        delay: 0,
        ease: [0.25, 0.6, 0.3, 0.8],
      },
    },
    show: {
      y: 0,
      x: 0,
      opacity: 1,
      transition: {
        type: 'tween',
        duration: 0.55,
        // Halve the stagger delays callers pass (0.2/0.4/0.6 -> 0.1/0.2/0.3)
        // so content starts appearing right after the click, not ~0.6s later.
        delay: delay * 0.5,
        ease: [0.25, 0.25, 0.25, 0.75],
      },
    },
  };
};
