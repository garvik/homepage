import type { Place, Point } from "../drawing";

export const sidePairs = [-1, 1];

export const corners: Point[] = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
];

export const traceRectangle = ([u, v]: Point, [width, height]: Point): Point[] => [
    [u, v],
    [u + width, v],
    [u + width, v + height],
    [u, v + height],
    [u, v],
];

export const traceCircle = (u: number, v: number, radius: number): Point[] =>
    Array.from({ length: 17 }, (_, index) => [
        u + Math.cos((index / 16) * Math.PI * 2) * radius,
        v + Math.sin((index / 16) * Math.PI * 2) * radius,
    ]);

export const traceScrew = (u: number, v: number, radius: number): Point[][] => [
    traceCircle(u, v, radius),
    [
        [u - radius * 0.7, v - radius * 0.7],
        [u + radius * 0.7, v + radius * 0.7],
    ],
];

export const traceRows = (
    [u, v]: Point,
    { width, step, count }: { width: number; step: number; count: number },
): Point[][] =>
    Array.from({ length: count }, (_, index) => [
        [u, v + index * step],
        [u + width, v + index * step],
    ]);

export const createSidePlaces = (computeDepth: (v: number) => number): Place[] => [
    (u, v) => [u, v, computeDepth(v)],
    (u, v) => [-u, v, -computeDepth(v)],
    (u, v) => [computeDepth(v), v, -u],
    (u, v) => [-computeDepth(v), v, u],
];

export const createFlatPlace =
    (height: number): Place =>
    (u, v) => [u, height, v];
