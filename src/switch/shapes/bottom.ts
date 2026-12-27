import { Group, LatheGeometry, Vector2 } from "three";

import { box, etch, outlined, rod, solid, tube, type Place, type Point } from "../drawing";
import type { Styles } from "../styles";
import { circle, corners, flat, fourSides, rectangle, rows, screw, sidePairs } from "./paths";

function shell({ materials: { housing, gold } }: Styles) {
    const socket: Point[] = [
        [1, 0],
        [1.6, 0],
        [1.6, 2.6],
        [1, 2.6],
        [1, 0],
    ];
    const socketProfile = socket.map(([radius, height]) => new Vector2(radius, height));

    return [
        tube(housing, { outer: 14, height: 1.2, y: 0 }),
        tube(housing, { outer: 14, inner: 11, height: 4.3, y: 1.2 }),
        solid(new LatheGeometry(socketProfile, 28), housing, [0, 1.2, 0]),
        ...[-6.6, 6.6].map((x) => box(housing, [2.2, 1, 6], [x, 4.9, 0])),
        rod(housing, [1.9, 1.9, 3], [0, -1.5, 0]),
        ...[-1.6, 1.6].map((x) => box(gold, [1, 3.4, 0.3], [x, -1.7, -4.6])),
    ];
}

function fittings({ materials: { housing, steel, gold } }: Styles) {
    const sides = sidePairs.flatMap((side) => [
        box(housing, [0.8, 1.4, 3.2], [side * 7.1, 5.6, 0]),
        box(housing, [1.3, 0.6, 3.2], [side * 6.8, 6.5, 0]),
        box(housing, [0.7, 3.2, 1.2], [side * 4.9, 2.8, 0]),
        rod(housing, [0.9, 0.55, 2.2], [side * 5.2, -1.1, 0]),
    ]);
    const ribs = sidePairs.flatMap((side) =>
        [1.7, 2.5, 3.3].map((y) => box(housing, [0.25, 0.3, 4.4], [side * 7.05, y, 3.4])),
    );
    const rivets = sidePairs.flatMap((side) =>
        [-5.6, 5.6].map((x) => box(steel, [0.6, 0.6, 0.3], [x, side * 1.2 + 3, 7.05]).rotateZ(0.78)),
    );

    return [
        ...sides,
        ...ribs,
        ...rivets,
        box(housing, [5, 1.6, 0.4], [0, 3, 7.1]),
        rod(housing, [0.8, 1.5, 1.2], [0, -3.6, 0]),
        ...[-1.6, 1.6].map((x) => box(gold, [0.9, 0.7, 0.9], [x, -3.7, -4.6])),
    ];
}

function sidePanel({ strokes: { detail, shine } }: Styles, place: Place, isDetailed: boolean) {
    const frame: Point[][] = [
        rectangle([-6.2, 0.5], [12.4, 4.1]),
        [
            [-7, 1.2],
            [-6.2, 1.2],
        ],
        [
            [6.2, 1.2],
            [7, 1.2],
        ],
        ...screw(-5.4, 1.3, 0.42),
        ...screw(5.4, 1.3, 0.42),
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
        rectangle([-3.4, 1.4], [6.8, 2.4]),
        ...rows([-2.9, 1.9], { width: 2.4, step: 0.5, count: 4 }),
        rectangle([0.6, 2], [2.2, 1.2]),
        [
            [0.6, 2],
            [2.8, 3.2],
        ],
    ];
    const inset = isDetailed ? [etch(detail, panel, place)] : [];

    return [etch(detail, frame, place), etch(shine, glints, place), ...inset];
}

function engravings(styles: Styles) {
    const { materials, strokes } = styles;
    const badge = [rectangle([-2.1, 2.5], [4.2, 1]), ...rows([-1.7, 2.8], { width: 3.4, step: 0.4, count: 2 })];
    const bolts = corners.flatMap(([x, z]) => [
        rod(materials.steel, [0.5, 0.5, 0.3], [x * 6.2, 5.65, z * 6.2]),
        etch(strokes.detail, screw(x * 6.2, z * 6.2, 0.5), flat(5.82)),
    ]);
    const floor = [
        rectangle([-4.6, -4.6], [9.2, 9.2]),
        rectangle([-3, -3], [6, 6]),
        circle(0, 0, 2.6),
        circle(0, 0, 1.4),
    ];

    return [
        ...fourSides(() => 7.06).flatMap((place, side) => sidePanel(styles, place, side > 0)),
        etch(strokes.detail, badge, (u, v) => [u, v, 7.34]),
        ...bolts,
        etch(strokes.shine, floor, flat(1.23)),
    ];
}

export function bottom(styles: Styles) {
    const { ink, sketch } = styles.strokes;

    return new Group().add(...outlined([...shell(styles), ...fittings(styles)], ink, sketch), ...engravings(styles));
}
