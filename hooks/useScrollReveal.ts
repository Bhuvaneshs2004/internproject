"use client";

import { useRef } from "react";
import { useInView, type UseInViewOptions } from "framer-motion";

type UseScrollRevealOptions = {
  once?: boolean;
  margin?: UseInViewOptions["margin"];
  amount?: UseInViewOptions["amount"];
};

/**
 * Returns a ref to attach to an element and a boolean that flips to
 * true once the element enters the viewport. Centralizes the viewport
 * thresholds so every section reveals at a consistent point in scroll.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
) {
  const { once = true, margin = "-80px", amount = 0.2 } = options;
  const ref = useRef<T>(null);
  const isInView = useInView(ref, { once, margin, amount });

  return { ref, isInView };
}
