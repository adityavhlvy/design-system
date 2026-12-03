import { useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

/** Nothing ever changes after mount, so the subscription is a no-op. */
const subscribe = () => () => {};

/**
 * Renders into <body> instead of the current subtree. Overlays need this: a
 * transformed or clipped ancestor creates a stacking context, which would trap
 * a modal under the fixed header no matter what z-index it carries.
 *
 * The server and the first client render both get `null`, so hydration matches;
 * React re-renders into the portal the moment the store is read on the client.
 */
export function Portal({ children }: { children: ReactNode }) {
  const host = useSyncExternalStore(
    subscribe,
    () => document.body,
    () => null,
  );
  return host ? createPortal(children, host) : null;
}
