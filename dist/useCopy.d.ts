export type CopyState = "idle" | "copied" | "failed";
/**
 * Copies text and reports `copied` or `failed` for two seconds. The reset is
 * on a timeout, so a second call restarts the window instead of stacking.
 */
export declare function useCopy(): {
    state: CopyState;
    copy: (text: string) => Promise<void>;
};
