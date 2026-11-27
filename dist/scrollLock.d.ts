/**
 * Freeze page scroll under an overlay. `overflow: hidden` alone does not stop
 * iOS Safari, so the body is pinned with `position: fixed` at the current
 * offset. Previous inline styles are restored, and so is the scroll position.
 */
export declare function lockScroll(): () => void;
