import { useRef, type MouseEvent, type PointerEvent } from "react";

const MIN_DISTANCE = 40;
/** How long after a swipe the click it produces may still be swallowed. */
const SWALLOW_MS = 400;

/**
 * Horizontal touch swipe: a move of more than 40 px that is larger than the vertical one calls `onSwipe(±1)`
 * (+1 = towards the next item). Mouse input, extra fingers and gestures starting on a video (its controls)
 * are ignored. `onClickCapture` swallows the click that ends a swipe, so it doesn't open the lightbox.
 */
export function useSwipe(onSwipe: (delta: number) => void) {
  const start = useRef<{ x: number; y: number; id: number } | null>(null);
  const swipedAt = useRef(0);

  return {
    onPointerDown(event: PointerEvent) {
      swipedAt.current = 0;
      if (start.current) return; // another finger: keep the first pointer's gesture
      const ignored = event.pointerType === "mouse" || (event.target as Element).tagName === "VIDEO";
      start.current = ignored ? null : { x: event.clientX, y: event.clientY, id: event.pointerId };
    },
    onPointerUp(event: PointerEvent) {
      const from = start.current;
      if (!from || from.id !== event.pointerId) return;
      start.current = null;
      const dx = event.clientX - from.x;
      const dy = event.clientY - from.y;
      if (Math.abs(dx) > MIN_DISTANCE && Math.abs(dx) > Math.abs(dy)) {
        swipedAt.current = Date.now();
        onSwipe(dx < 0 ? 1 : -1);
      }
    },
    onPointerCancel(event: PointerEvent) {
      if (start.current?.id === event.pointerId) start.current = null;
    },
    onClickCapture(event: MouseEvent) {
      const recent = Date.now() - swipedAt.current < SWALLOW_MS;
      swipedAt.current = 0;
      if (recent) {
        event.stopPropagation();
        event.preventDefault();
      }
    },
  };
}
