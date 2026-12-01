import { AnimatePresence, motion } from "framer-motion";
import clsx from "clsx";
import { ease } from "./motion";

/**
 * One transient confirmation for the whole app, bottom left so it never sits
 * over the primary action. Rendered only when `message` is set; the caller
 * owns the timer.
 */
export function Toast({ message, className }: { message: string | null; className?: string }) {
  return (
    <div aria-live="polite" className={clsx("pointer-events-none fixed bottom-6 left-5 z-50 md:left-10", className)}>
      <AnimatePresence>
        {message && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.25, ease }}
            className="border border-line bg-ink px-4 py-2.5 text-sm text-paper shadow-float"
          >
            {message}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
