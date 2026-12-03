/**
 * One transient confirmation for the whole app, bottom left so it never sits
 * over the primary action. Rendered only when `message` is set; the caller
 * owns the timer. It mounts into <body>, because a clipped or transformed
 * ancestor would trap it under the fixed header.
 */
export declare function Toast({ message, className }: {
    message: string | null;
    className?: string;
}): import("react").JSX.Element;
