import { Group, LatheGeometry, Vector2 } from "three";

import { buildBox, buildRod, buildSolid, buildTube, etch, outlineMeshes, type Place, type Point } from "../drawing";
import type { Styles } from "../styles";
import {
    corners,
    createFlatPlace,
    createSidePlaces,
    sidePairs,
    traceCircle,
    traceRectangle,
    traceRows,
    traceScrew,
} from "./paths";

function buildShell({ materials: { housing, gold } }: Styles) {
    const socket: Point[] = [
        [1, 0],
        [1.6, 0],
        [1.6, 2.6],
        [1, 2.6],
        [1, 0],
    ];
    const socketProfile = socket.map(([radius, height]) => new Vector2(radius, height));

    return [
        buildTube(housing, { outer: 14, height: 1.2, y: 0 }),
        buildTube(housing, { outer: 14, inner: 11, height: 4.3, y: 1.2 }),
        buildSolid(new LatheGeometry(socketProfile, 28), housing, [0, 1.2, 0]),
        ...[-6.6, 6.6].map((x) => buildBox(housing, [2.2, 1, 6], [x, 4.9, 0])),
        buildRod(housing, [1.9, 1.9, 3], [0, -1.5, 0]),
        ...[-1.6, 1.6].map((x) => buildBox(gold, [1, 3.4, 0.3], [x, -1.7, -4.6])),
    ];
}

function buildFittings({ materials: { housing, steel, gold } }: Styles) {
    const sides = sidePairs.flatMap((side) => [
        buildBox(housing, [0.8, 1.4, 3.2], [side * 7.1, 5.6, 0]),
        buildBox(housing, [1.3, 0.6, 3.2], [side * 6.8, 6.5, 0]),
        buildBox(housing, [0.7, 3.2, 1.2], [side * 4.9, 2.8, 0]),
        buildRod(housing, [0.9, 0.55, 2.2], [side * 5.2, -1.1, 0]),
    ]);
    const ribs = sidePairs.flatMap((side) =>
        [1.7, 2.5, 3.3].map((y) => buildBox(housing, [0.25, 0.3, 4.4], [side * 7.05, y, 3.4])),
    );
    const rivets = sidePairs.flatMap((side) =>
        [-5.6, 5.6].map((x) => buildBox(steel, [0.6, 0.6, 0.3], [x, side * 1.2 + 3, 7.05]).rotateZ(0.78)),
    );

    return [
        ...sides,
        ...ribs,
        ...rivets,
        buildBox(housing, [5, 1.6, 0.4], [0, 3, 7.1]),
        buildRod(housing, [0.8, 1.5, 1.2], [0, -3.6, 0]),
        ...[-1.6, 1.6].map((x) => buildBox(gold, [0.9, 0.7, 0.9], [x, -3.7, -4.6])),
    ];
}

function buildSidePanel({ strokes: { detail, shine } }: Styles, place: Place, isDetailed: boolean) {
    const frame: Point[][] = [
        traceRectangle([-6.2, 0.5], [12.4, 4.1]),
        [
            [-7, 1.2],
            [-6.2, 1.2],
        ],
        [
            [6.2, 1.2],
            [7, 1.2],
        ],
        ...traceScrew(-5.4, 1.3, 0.42),
        ...traceScrew(5.4, 1.3, 0.42),
    ];
    const glints: Point[][] = [
        [
            [-6, 4.4],
            [-2.5, 4.4],
        ],
        [
            [-6, 4.1],
            [-4.6, 4.1],
        ],
    ];
    const panel: Point[][] = [
        traceRectangle([-3.4, 1.4], [6.8, 2.4]),
        ...traceRows([-2.9, 1.9], { width: 2.4, step: 0.5, count: 4 }),
        traceRectangle([0.6, 2], [2.2, 1.2]),
        [
            [0.6, 2],
            [2.8, 3.2],
        ],
    ];
    const inset = isDetailed ? [etch(detail, panel, place)] : [];

    return [etch(detail, frame, place), etch(shine, glints, place), ...inset];
}

function buildEngravings(styles: Styles) {
    const { materials, strokes } = styles;
    const badge = [
        traceRectangle([-2.1, 2.5], [4.2, 1]),
        ...traceRows([-1.7, 2.8], { width: 3.4, step: 0.4, count: 2 }),
    ];
    const bolts = corners.flatMap(([x, z]) => [
        buildRod(materials.steel, [0.5, 0.5, 0.3], [x * 6.2, 5.65, z * 6.2]),
        etch(strokes.detail, traceScrew(x * 6.2, z * 6.2, 0.5), createFlatPlace(5.82)),
    ]);
    const floor = [
        traceRectangle([-4.6, -4.6], [9.2, 9.2]),
        traceRectangle([-3, -3], [6, 6]),
        traceCircle(0, 0, 2.6),
        traceCircle(0, 0, 1.4),
    ];

    return [
        ...createSidePlaces(() => 7.06).flatMap((place, side) => buildSidePanel(styles, place, side > 0)),
        etch(strokes.detail, badge, (u, v) => [u, v, 7.34]),
        ...bolts,
        etch(strokes.shine, floor, createFlatPlace(1.23)),
    ];
}

export function buildBottom(styles: Styles) {
    const { ink, sketch } = styles.strokes;

    return new Group().add(
        ...outlineMeshes([...buildShell(styles), ...buildFittings(styles)], ink, sketch),
        ...buildEngravings(styles),
    );
}
