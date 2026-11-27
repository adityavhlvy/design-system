/**
 * Freeze page scroll under an overlay. `overflow: hidden` alone does not stop
 * iOS Safari, so the body is pinned with `position: fixed` at the current
 * offset. Previous inline styles are restored, and so is the scroll position.
 */
export function lockScroll() {
    const { body } = document;
    const y = window.scrollY;
    const prev = { overflow: body.style.overflow, position: body.style.position, top: body.style.top, width: body.style.width };
    body.style.overflow = "hidden";
    body.style.position = "fixed";
    body.style.top = `-${y}px`;
    body.style.width = "100%";
    return () => {
        Object.assign(body.style, prev);
        window.scrollTo(0, y);
    };
}
