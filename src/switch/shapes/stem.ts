import { Group } from "three";

import { buildBox, buildRod, buildSlab, buildTube, etch, outlineMeshes, type Point } from "../drawing";
import type { Styles } from "../styles";
import { createFlatPlace, createSidePlaces, sidePairs, traceCircle, traceRectangle, traceRows } from "./paths";

const leg: Point[] = [
    [0, 0],
    [1.1, 1.4],
    [1.1, 4.4],
    [0, 4.4],
];

const grooves: Point[][] = [
    [
        [-2.2, 8.8],
        [-2.2, 12.6],
    ],
    [
        [2.2, 8.8],
        [2.2, 12.6],
    ],
    traceRectangle([-1.3, 9.4], [2.6, 1.8]),
    ...traceRows([-0.9, 9.8], { width: 1.8, step: 0.45, count: 3 }),
    [
        [-3.1, 12.2],
        [3.1, 12.2],
    ],
];

const glint: Point[] = [
    [-2.7, 9],
    [-2.7, 11.6],
];

const cross: Point[][] = [
    traceCircle(0, 0, 2.3),
    [
        [-1.7, 0],
        [1.7, 0],
    ],
    [
        [0, -1.7],
        [0, 1.7],
    ],
];

function buildBody({ materials: { stem: green } }: Styles) {
    return [
        buildTube(green, { outer: 6.2, inner: 4.6, height: 5, y: 8.4 }),
        buildTube(green, { outer: 6.2, height: 1.2, y: 12.2 }),
        ...[-2.9, 2.9].map((x) => buildBox(green, [0.5, 6, 2.2], [x, 9.6, 0])),
        buildBox(green, [1.6, 4, 0.6], [0, 7.4, -2.75]),
        buildBox(green, [4.1, 3.8, 1.2], [0, 15.2, 0]),
        buildBox(green, [1.35, 3.8, 4.1], [0, 15.2, 0]),
        buildRod(green, [0.85, 0.85, 5.4], [0, 5.8, 0]),
        buildRod(green, [0.55, 0.85, 0.8], [0, 2.7, 0]),
        buildRod(green, [2.7, 2.7, 0.7], [0, 13.7, 0]),
        ...sidePairs.map((side) => buildSlab(green, leg, { depth: 0.6, position: [side * 1.8 - 0.55, 5.4, -2.75] })),
    ];
}

export function buildStem(styles: Styles) {
    const { strokes } = styles;
    const sideLines = createSidePlaces(() => 3.14).flatMap((place) => [
        etch(strokes.detail, grooves, place),
        etch(strokes.shine, [glint], place),
    ]);

    return new Group().add(
        ...outlineMeshes(buildBody(styles), strokes.ink, strokes.sketch),
        ...sideLines,
        etch(strokes.detail, cross, createFlatPlace(17.14)),
    );
}
