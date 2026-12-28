import { Group } from "three";

import { buildBox, buildTube, etch, outlineMeshes, type Point } from "../drawing";
import type { Styles } from "../styles";
import { corners, createFlatPlace, createSidePlaces, sidePairs, traceRectangle, traceRows, traceScrew } from "./paths";

const computeSlopeDepth = (v: number) => 7.3 * (1 - (0.16 * (v - 5.5)) / 4.6) + 0.04;

const sideWindow: Point[][] = [
    traceRectangle([-4.6, 6.2], [9.2, 3]),
    traceRectangle([-4.1, 6.7], [8.2, 2]),
    [
        [-6.4, 5.9],
        [-5.2, 9.6],
    ],
    [
        [6.4, 5.9],
        [5.2, 9.6],
    ],
    ...traceRows([-1.6, 7.2], { width: 3.2, step: 0.5, count: 3 }),
];

const lid: Point[][] = [
    ...corners.flatMap(([x, z]) => traceScrew(x * 4.9, z * 4.9, 0.45)),
    ...corners.map(([x, z]): Point[] => [
        [x * 4.4, z * 3],
        [x * 4.4, z * 4.4],
        [x * 3, z * 4.4],
    ]),
    [
        [-1.2, 4.5],
        [0, 5.3],
        [1.2, 4.5],
    ],
];

function buildBody({ materials: { glass, gold } }: Styles) {
    const clips = sidePairs.flatMap((side) => [
        buildBox(glass, [0.5, 2.6, 3], [side * 6.9, 4.4, 0]),
        buildBox(glass, [0.9, 0.5, 3], [side * 6.7, 3.2, 0]),
    ]);

    return [
        buildTube(glass, { outer: 14.6, inner: 9, height: 4.6, y: 5.5, taper: 0.84 }),
        buildTube(glass, { outer: 12.3, inner: 7.6, height: 1.2, y: 10.1, taper: 0.96 }),
        buildBox(gold, [3, 0.35, 1.3], [0, 11.45, 4.7]),
        buildBox(glass, [4.4, 0.6, 0.9], [0, 11.55, -4.9]),
        ...clips,
    ];
}

export function buildTop(styles: Styles) {
    const { strokes } = styles;

    return new Group().add(
        ...outlineMeshes(buildBody(styles), strokes.glass, strokes.glassSketch),
        ...createSidePlaces(computeSlopeDepth).map((place) => etch(strokes.glassDetail, sideWindow, place)),
        etch(strokes.glassDetail, lid, createFlatPlace(11.34)),
    );
}
