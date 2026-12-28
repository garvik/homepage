import { startTransition } from "react";

const idleFallbackMilliseconds = 200;

async function waitForPageIdle(signal: AbortSignal) {
    const { promise, resolve } = Promise.withResolvers<null>();

    function requestIdle() {
        if ("requestIdleCallback" in globalThis) {
            globalThis.requestIdleCallback(() => {
                resolve(null);
            });
        } else {
            setTimeout(resolve, idleFallbackMilliseconds, null);
        }
    }

    if (document.readyState === "complete") {
        requestIdle();
    } else {
        globalThis.addEventListener("load", requestIdle, { once: true, signal });
    }

    await promise;
}

async function loadSwitch(container: HTMLElement, signal: AbortSignal) {
    try {
        await waitForPageIdle(signal);
        const { mountSwitch } = await import("../switch/mount-switch");

        if (!signal.aborted) {
            signal.addEventListener("abort", mountSwitch(container));
        }
    } catch (error) {
        reportError(error);
    }
}

function attachSwitch(container: HTMLDivElement) {
    const removal = new AbortController();

    startTransition(async () => {
        await loadSwitch(container, removal.signal);
    });

    return () => {
        removal.abort();
    };
}

export function ExplodingSwitch() {
    return (
        <div
            ref={attachSwitch}
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -right-17.5 -z-10 w-70 overflow-hidden opacity-40 *:absolute *:transition-opacity *:duration-1000 sm:-right-10 sm:w-90 *:starting:opacity-0"
        />
    );
}
