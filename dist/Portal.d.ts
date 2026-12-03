import { type ReactNode } from "react";
/**
 * Renders into <body> instead of the current subtree. Overlays need this: a
 * transformed or clipped ancestor creates a stacking context, which would trap
 * a modal under the fixed header no matter what z-index it carries.
 *
 * The server and the first client render both get `null`, so hydration matches;
 * React re-renders into the portal the moment the store is read on the client.
 */
export declare function Portal({ children }: {
    children: ReactNode;
}): import("react").ReactPortal | null;
