"use client";

import { useState, type FocusEvent } from "react";

/**
 * Tracks focus and "has content" state for a floating-label input,
 * so the label can float above the value when either is true.
 */
export function useFloatingLabel(initialValue = "") {
  const [value, setValue] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);

  const isFloating = isFocused || value.length > 0;

  const onFocus = () => setIsFocused(true);
  const onBlur = (_event: FocusEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setIsFocused(false);

  return { value, setValue, isFloating, onFocus, onBlur };
}
