import { jsx as _jsx } from "react/jsx-runtime";
import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { ease } from "./motion";
import { Portal } from "./Portal";
/**
 * One transient confirmation for the whole app, bottom left so it never sits
 * over the primary action. Rendered only when `message` is set; the caller
 * owns the timer. It mounts into <body>, because a clipped or transformed
 * ancestor would trap it under the fixed header.
 */
export function Toast({ message, className }) {
    return (_jsx(Portal, { children: _jsx("div", { "aria-live": "polite", className: clsx("pointer-events-none fixed bottom-6 left-5 z-top md:left-10", className), children: _jsx(AnimatePresence, { children: message && (_jsx(motion.p, { initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 8 }, transition: { duration: 0.25, ease }, className: "border border-line bg-ink px-4 py-2.5 text-sm text-paper shadow-float", children: message })) }) }) }));
}
