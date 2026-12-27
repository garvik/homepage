import { expect, test } from "vitest";

import { explodedLifts, explodedShare, liftsAt, loopSeconds, partNames } from "../src/switch/pose";

const assembled = { top: 0, stem: 0, jacket: 0, spring: 0, contacts: 0 };
const samplesPerSecond = 20;
const secondsWhenExploded = 5;
const samples = Array.from({ length: loopSeconds * samplesPerSecond + 1 }, (_, index) => index / samplesPerSecond);

test.each([0, loopSeconds])("the switch is assembled at %s seconds", (seconds) => {
    expect(liftsAt(seconds)).toEqual(assembled);
});

test("the switch is fully exploded half way through the loop", () => {
    expect(liftsAt(secondsWhenExploded)).toEqual(explodedLifts);
    expect(explodedShare(liftsAt(secondsWhenExploded))).toBe(1);
});

test("no part ever overtakes the part above it", () => {
    const frames = samples.map((seconds) => {
        const lifts = liftsAt(seconds);
        return partNames.map((name) => lifts[name]);
    });

    expect(frames).toEqual(frames.map((frame) => frame.toSorted((first, second) => second - first)));
    expect(Math.min(...frames.flat())).toBeGreaterThanOrEqual(0);
});
