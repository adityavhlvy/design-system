import { useEffect, useRef, useState } from "react";
/**
 * Copies text and reports `copied` or `failed` for two seconds. The reset is
 * on a timeout, so a second call restarts the window instead of stacking.
 */
export function useCopy() {
    const [state, setState] = useState("idle");
    const timer = useRef(undefined);
    useEffect(() => () => window.clearTimeout(timer.current), []);
    const copy = async (text) => {
        try {
            await navigator.clipboard.writeText(text);
            setState("copied");
        }
        catch {
            setState("failed");
        }
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setState("idle"), 2000);
    };
    return { state, copy };
}
