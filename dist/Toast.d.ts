/**
 * One transient confirmation for the whole app, bottom left so it never sits
 * over the primary action. Rendered only when `message` is set; the caller
 * owns the timer.
 */
export declare function Toast({ message, className }: {
    message: string | null;
    className?: string;
}): import("react").JSX.Element;
