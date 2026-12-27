import { Group } from "three";

import { box, etch, outlined, rod, slab, tube, type Point } from "../drawing";
import type { Styles } from "../styles";
import { circle, flat, fourSides, rectangle, rows, sidePairs } from "./paths";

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
    rectangle([-1.3, 9.4], [2.6, 1.8]),
    ...rows([-0.9, 9.8], { width: 1.8, step: 0.45, count: 3 }),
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
    circle(0, 0, 2.3),
    [
        [-1.7, 0],
        [1.7, 0],
    ],
    [
        [0, -1.7],
        [0, 1.7],
    ],
];

function body({ materials: { stem: green } }: Styles) {
    return [
        tube(green, { outer: 6.2, inner: 4.6, height: 5, y: 8.4 }),
        tube(green, { outer: 6.2, height: 1.2, y: 12.2 }),
        ...[-2.9, 2.9].map((x) => box(green, [0.5, 6, 2.2], [x, 9.6, 0])),
        box(green, [1.6, 4, 0.6], [0, 7.4, -2.75]),
        box(green, [4.1, 3.8, 1.2], [0, 15.2, 0]),
        box(green, [1.35, 3.8, 4.1], [0, 15.2, 0]),
        rod(green, [0.85, 0.85, 5.4], [0, 5.8, 0]),
        rod(green, [0.55, 0.85, 0.8], [0, 2.7, 0]),
        rod(green, [2.7, 2.7, 0.7], [0, 13.7, 0]),
        ...sidePairs.map((side) => slab(green, leg, { depth: 0.6, position: [side * 1.8 - 0.55, 5.4, -2.75] })),
    ];
}

export function stem(styles: Styles) {
    const { strokes } = styles;
    const sideLines = fourSides(() => 3.14).flatMap((place) => [
        etch(strokes.detail, grooves, place),
        etch(strokes.shine, [glint], place),
    ]);

    return new Group().add(
        ...outlined(body(styles), strokes.ink, strokes.sketch),
        ...sideLines,
        etch(strokes.detail, cross, flat(17.14)),
    );
}
