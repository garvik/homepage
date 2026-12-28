export const partNames = ["top", "stem", "jacket", "spring", "contacts"] as const;

export type PartName = (typeof partNames)[number];
export type Lifts = Record<PartName, number>;

const loopSeconds = 10;

export const explodedLifts: Lifts = { top: 38.4, stem: 26.4, jacket: 20, spring: 11.2, contacts: 7.2 };

const staggerSeconds = 0.12;
const opening = { start: 1.8, duration: 1.8 };
const closing = { start: 6.8, duration: 1.5 };

function easeInOut(progress: number) {
    const clamped = Math.min(1, Math.max(0, progress));

    return clamped < 0.5 ? 4 * clamped ** 3 : 1 - (-2 * clamped + 2) ** 3 / 2;
}

function computeProgress({ start, duration }: typeof opening, time: number) {
    return easeInOut((time - start) / duration);
}

export function computeLifts(seconds: number): Lifts {
    const time = seconds % loopSeconds;

    function computeLift(name: PartName) {
        const place = partNames.indexOf(name);
        const opened = computeProgress(opening, time - place * staggerSeconds);
        const closed = computeProgress(closing, time - (partNames.length - 1 - place) * staggerSeconds);

        return explodedLifts[name] * opened * (1 - closed);
    }

    return {
        top: computeLift("top"),
        stem: computeLift("stem"),
        jacket: computeLift("jacket"),
        spring: computeLift("spring"),
        contacts: computeLift("contacts"),
    };
}

export function measureExplodedShare(lifts: Lifts) {
    return partNames.reduce((sum, name) => sum + lifts[name] / explodedLifts[name], 0) / partNames.length;
}
