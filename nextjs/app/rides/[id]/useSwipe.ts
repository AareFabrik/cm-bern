import { useRef, type MouseEvent, type PointerEvent } from "react";

const MIN_DISTANCE = 40;

/**
 * Horizontal touch swipe: a move of more than 40 px that is larger than the vertical one calls `onSwipe(±1)`
 * (+1 = towards the next item). Mouse input is ignored. `onClickCapture` swallows the click that ends a swipe,
 * so it doesn't open the lightbox, while plain taps and video controls work as before.
 */
export function useSwipe(onSwipe: (delta: number) => void) {
  const start = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);

  return {
    onPointerDown(event: PointerEvent) {
      swiped.current = false;
      start.current = event.pointerType === "mouse" ? null : { x: event.clientX, y: event.clientY };
    },
    onPointerUp(event: PointerEvent) {
      const from = start.current;
      start.current = null;
      if (!from) return;
      const dx = event.clientX - from.x;
      const dy = event.clientY - from.y;
      if (Math.abs(dx) > MIN_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
        swiped.current = true;
        onSwipe(dx < 0 ? 1 : -1);
      }
    },
    onPointerCancel() {
      start.current = null;
    },
    onClickCapture(event: MouseEvent) {
      if (swiped.current) {
        swiped.current = false;
        event.stopPropagation();
        event.preventDefault();
      }
    },
  };
}
