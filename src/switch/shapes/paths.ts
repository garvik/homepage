import type { Place, Point } from "../drawing";

export const sidePairs = [-1, 1];

export const corners: Point[] = [
    [-1, -1],
    [1, -1],
    [1, 1],
    [-1, 1],
];

export const rectangle = ([u, v]: Point, [width, height]: Point): Point[] => [
    [u, v],
    [u + width, v],
    [u + width, v + height],
    [u, v + height],
    [u, v],
];

export const circle = (u: number, v: number, radius: number): Point[] =>
    Array.from({ length: 17 }, (_, index) => [
        u + Math.cos((index / 16) * Math.PI * 2) * radius,
        v + Math.sin((index / 16) * Math.PI * 2) * radius,
    ]);

export const screw = (u: number, v: number, radius: number): Point[][] => [
    circle(u, v, radius),
    [
        [u - radius * 0.7, v - radius * 0.7],
        [u + radius * 0.7, v + radius * 0.7],
    ],
];

export const rows = (
    [u, v]: Point,
    { width, step, count }: { width: number; step: number; count: number },
): Point[][] =>
    Array.from({ length: count }, (_, index) => [
        [u, v + index * step],
        [u + width, v + index * step],
    ]);

export const fourSides = (depth: (v: number) => number): Place[] => [
    (u, v) => [u, v, depth(v)],
    (u, v) => [-u, v, -depth(v)],
    (u, v) => [depth(v), v, -u],
    (u, v) => [-depth(v), v, u],
];

export const flat =
    (height: number): Place =>
    (u, v) => [u, height, v];
