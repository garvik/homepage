import { BackSide, Color, DoubleSide, MeshBasicMaterial, ShaderMaterial, Vector2 } from "three";
import { LineMaterial } from "three/addons/lines/LineMaterial.js";

export type Styles = ReturnType<typeof createStyles>;

const inkColor = 0x07090c;
const glassColor = 0xbfeee6;

const fills = {
    housing: { lit: 0x46999a, shade: 0x39808a, opacity: 1 },
    stem: { lit: 0x23d18b, shade: 0x158258, opacity: 1 },
    jacket: { lit: 0xece7d8, shade: 0xa9a493, opacity: 1 },
    steel: { lit: 0xbfd3d0, shade: 0x6d898b, opacity: 1 },
    gold: { lit: 0xf2b134, shade: 0xa86d1c, opacity: 1 },
    glass: { lit: 0x8fd0c8, shade: 0x5a9a99, opacity: 0.16 },
};

const lines = {
    ink: { color: inkColor, linewidth: 2.2, opacity: 1 },
    sketch: { color: inkColor, linewidth: 0.9, opacity: 0.7 },
    glass: { color: glassColor, linewidth: 1.5, opacity: 0.85 },
    glassSketch: { color: glassColor, linewidth: 0.8, opacity: 0.4 },
    detail: { color: inkColor, linewidth: 1.1, opacity: 1 },
    glassDetail: { color: glassColor, linewidth: 0.9, opacity: 0.75 },
    shine: { color: 0xf2efe2, linewidth: 0.9, opacity: 0.55 },
};

const vertexShader = `
    varying vec3 viewNormal;

    void main() {
        viewNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
`;

const fragmentShader = `
    uniform vec3 lit;
    uniform vec3 shade;
    uniform vec3 ink;
    uniform float opacity;
    uniform float pixel;
    varying vec3 viewNormal;

    void main() {
        vec3 facing = normalize(gl_FrontFacing ? viewNormal : -viewNormal);
        float light = dot(facing, normalize(vec3(-0.45, 0.75, 0.5)));
        vec3 color = mix(shade, lit, smoothstep(-0.2, 0.7, light));
        float stripe = step(mod((gl_FragCoord.x + gl_FragCoord.y) / pixel, 6.0), 1.3);
        color = mix(color, ink, stripe * 0.28 * smoothstep(0.35, -0.15, light));
        gl_FragColor = vec4(color, opacity);
    }
`;

function createFill({ lit, shade, opacity }: typeof fills.glass, pixelRatio: number) {
    const isSolid = opacity === 1;

    return new ShaderMaterial({
        uniforms: {
            lit: { value: new Color(lit) },
            shade: { value: new Color(shade) },
            ink: { value: new Color(inkColor) },
            opacity: { value: opacity },
            pixel: { value: pixelRatio },
        },
        vertexShader,
        fragmentShader,
        transparent: !isSolid,
        depthWrite: isSolid,
        side: DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: 2,
        polygonOffsetUnits: 2,
    });
}

export function createStyles(pixelRatio: number) {
    const resolution = new Vector2();
    const createStroke = (line: typeof lines.ink) =>
        new LineMaterial({ ...line, transparent: line.opacity < 1, resolution });

    return {
        resolution,
        materials: {
            housing: createFill(fills.housing, pixelRatio),
            stem: createFill(fills.stem, pixelRatio),
            jacket: createFill(fills.jacket, pixelRatio),
            steel: createFill(fills.steel, pixelRatio),
            gold: createFill(fills.gold, pixelRatio),
            glass: createFill(fills.glass, pixelRatio),
        },
        strokes: {
            ink: createStroke(lines.ink),
            sketch: createStroke(lines.sketch),
            glass: createStroke(lines.glass),
            glassSketch: createStroke(lines.glassSketch),
            detail: createStroke(lines.detail),
            glassDetail: createStroke(lines.glassDetail),
            shine: createStroke(lines.shine),
        },
        hull: new MeshBasicMaterial({ color: inkColor, side: BackSide }),
    };
}
