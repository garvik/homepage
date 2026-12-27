export const partNames = ["top", "stem", "jacket", "spring", "contacts"] as const;

export type PartName = (typeof partNames)[number];
export type Lifts = Record<PartName, number>;

export const loopSeconds = 10;

export const explodedLifts: Lifts = { top: 38.4, stem: 26.4, jacket: 20, spring: 11.2, contacts: 7.2 };

const staggerSeconds = 0.12;
const opening = { start: 1.8, duration: 1.8 };
const closing = { start: 6.8, duration: 1.5 };

function easeInOut(progress: number) {
    const clamped = Math.min(1, Math.max(0, progress));

    return clamped < 0.5 ? 4 * clamped ** 3 : 1 - (-2 * clamped + 2) ** 3 / 2;
}

function progressThrough({ start, duration }: typeof opening, time: number) {
    return easeInOut((time - start) / duration);
}

export function liftsAt(seconds: number): Lifts {
    const time = seconds % loopSeconds;

    function liftOf(name: PartName) {
        const place = partNames.indexOf(name);
        const opened = progressThrough(opening, time - place * staggerSeconds);
        const closed = progressThrough(closing, time - (partNames.length - 1 - place) * staggerSeconds);

        return explodedLifts[name] * opened * (1 - closed);
    }

    return {
        top: liftOf("top"),
        stem: liftOf("stem"),
        jacket: liftOf("jacket"),
        spring: liftOf("spring"),
        contacts: liftOf("contacts"),
    };
}

export function explodedShare(lifts: Lifts) {
    return partNames.reduce((sum, name) => sum + lifts[name] / explodedLifts[name], 0) / partNames.length;
}
