import { Group } from "three";

import { box, etch, outlined, slab, type Point } from "../drawing";
import type { Styles } from "../styles";
import { circle, rectangle, rows } from "./paths";

const leaf: Point[] = [
    [-4.4, 1.4],
    [-4.4, 5.3],
    [-4.1, 5.8],
    [-3.6, 5.8],
    [-3.3, 5.3],
    [-3.2, 4.4],
    [-3.7, 3.4],
    [-3.7, 2.2],
    [-3.95, 2.2],
    [-3.95, 3.5],
    [-3.5, 4.4],
    [-3.55, 5.2],
    [-3.75, 5.5],
    [-4, 5.5],
    [-4.15, 5.2],
    [-4.15, 1.4],
];

const stamp: Point[][] = [
    circle(-1.2, 4.2, 0.55),
    circle(1.2, 4.2, 0.55),
    rectangle([-1.7, 2], [3.4, 1.2]),
    ...rows([-1.7, 2.4], { width: 3.4, step: 0.4, count: 2 }),
    [
        [-2.3, 1.8],
        [-1.7, 2],
    ],
    [
        [2.3, 1.8],
        [1.7, 2],
    ],
];

export function contacts({ materials: { gold }, strokes }: Styles) {
    const bentLeaf = slab(gold, leaf, { depth: 2.2 });
    bentLeaf.geometry.rotateY(-Math.PI / 2);
    const plates = [
        box(gold, [4.6, 4, 0.3], [0, 3.4, -4.6]),
        ...[-1.6, 1.6].map((x) => box(gold, [1, 2.2, 0.3], [x, 0.6, -4.6])),
        bentLeaf,
    ];
    const stamps = [-4.42, -4.78].map((z) => etch(strokes.detail, stamp, (u, v) => [u, v, z]));

    return new Group().add(...outlined(plates, strokes.ink, strokes.sketch), ...stamps);
}
