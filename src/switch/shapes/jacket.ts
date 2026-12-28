import { Group } from "three";

import { buildBox, buildRod, buildSlab, buildTube, etch, outlineMeshes, type Point } from "../drawing";
import type { Styles } from "../styles";
import { corners, createFlatPlace, createSidePlaces, sidePairs, traceRectangle, traceScrew } from "./paths";

const ramp: Point[] = [
    [-1.6, 0],
    [1.6, 0],
    [0.6, -0.5],
    [-0.6, -0.5],
];

const zigzag: Point[] = [
    [-2.8, 7.3],
    [-2, 8.9],
    [-1.2, 7.3],
    [-0.4, 8.9],
    [0.4, 7.3],
    [1.2, 8.9],
    [2, 7.3],
    [2.8, 8.9],
];

function buildBody({ materials: { jacket: white } }: Styles) {
    const sides = sidePairs.flatMap((side) => [
        buildRod(white, [0.6, 0.6, 1.4], [side * 4.3, 8.1, 0]).rotateZ(Math.PI / 2),
        buildBox(white, [1, 2.8, 0.5], [side * 2.4, 7.9, 4.25]),
    ]);

    return [
        buildTube(white, { outer: 8, inner: 6.4, height: 3.4, y: 6.4 }),
        buildBox(white, [2.4, 1.6, 0.8], [0, 6.6, -4.3]),
        ...sides,
        buildSlab(white, ramp, { depth: 0.7, position: [0, 6.6, -4.4] }),
    ];
}

export function buildJacket(styles: Styles) {
    const { materials, strokes } = styles;
    const sideLines = createSidePlaces(() => 4.04).map((place) =>
        etch(strokes.detail, [traceRectangle([-3.2, 6.9], [6.4, 2.4]), zigzag], place),
    );
    const rivets = corners.flatMap(([x, z]) => traceScrew(x * 3.55, z * 3.55, 0.3));
    const teeth = [-2.4, -0.8, 0.8, 2.4].map((x) => buildBox(materials.jacket, [0.7, 0.6, 0.5], [x, 10.05, -3.6]));

    return new Group().add(
        ...outlineMeshes(buildBody(styles), strokes.ink, strokes.sketch),
        ...sideLines,
        etch(strokes.detail, rivets, createFlatPlace(9.84)),
        ...teeth,
    );
}
