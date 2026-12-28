import { CatmullRomCurve3, Group, TorusGeometry, TubeGeometry, Vector3 } from "three";

import { buildSolid, outlineMeshes } from "../drawing";
import type { Styles } from "../styles";

const turns = 9;
const samples = 721;

function computeHeight(progress: number) {
    if (progress < 0.08) {
        return progress * 0.35;
    }
    if (progress > 0.92) {
        return 1 - (1 - progress) * 0.35;
    }
    return 0.028 + (progress - 0.08) * (0.944 / 0.84);
}

const helix = new CatmullRomCurve3(
    Array.from({ length: samples }, (_, index) => {
        const progress = index / (samples - 1);
        const angle = progress * turns * Math.PI * 2;

        return new Vector3(Math.cos(angle) * 2, computeHeight(progress) * 7.4, Math.sin(angle) * 2);
    }),
);

export function buildSpring({ materials: { steel }, strokes, hull }: Styles) {
    const coil = buildSolid(new TubeGeometry(helix, 700, 0.2, 10), steel, [0, 1.4, 0]);
    const coilOutline = buildSolid(new TubeGeometry(helix, 700, 0.31, 10), hull);
    const caps = [1.4, 8.8].map((y) =>
        buildSolid(new TorusGeometry(2, 0.24, 8, 40), steel, [0, y, 0]).rotateX(Math.PI / 2),
    );

    return new Group().add(coil.add(coilOutline), ...outlineMeshes(caps, strokes.ink, strokes.sketch));
}
