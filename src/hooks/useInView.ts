import { useEffect, useRef, useState } from 'react';

interface UseInViewOptions {
  /** Trigger only once when entering the viewport. Default: true */
  once?: boolean;
  /** Fraction of element visibility (0–1) needed to trigger. Default: 0.1 */
  amount?: number;
  /** Margin around the root. Default: "0px" */
  rootMargin?: string;
}

/**
 * Lightweight IntersectionObserver-based replacement for `motion.useInView`.
 * Returns [ref, inView] where `ref` should be attached to the target element.
 */
export function useInView<T extends HTMLElement = HTMLDivElement>(
  options: UseInViewOptions = {}
): [React.RefObject<T>, boolean] {
  const { once = true, amount = 0.1, rootMargin = '0px' } = options;
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            if (once) observer.unobserve(entry.target);
          } else if (!once) {
            setInView(false);
          }
        });
      },
      { threshold: amount, rootMargin }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [once, amount, rootMargin]);

  return [ref, inView];
}
