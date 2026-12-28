import {
    BoxGeometry,
    CylinderGeometry,
    EdgesGeometry,
    ExtrudeGeometry,
    Float32BufferAttribute,
    Mesh,
    Path,
    Shape,
    Vector2,
    type BufferGeometry,
    type Material,
    type Object3D,
} from "three";
import type { LineMaterial } from "three/addons/lines/LineMaterial.js";
import { LineSegments2 } from "three/addons/lines/LineSegments2.js";
import { LineSegmentsGeometry } from "three/addons/lines/LineSegmentsGeometry.js";

export type Point = [number, number];
export type Position = [number, number, number];
export type Place = (u: number, v: number) => Position;

const creaseDegrees = 30;
const wobble = { frequency: 12.9898, distance: 0.11 };
const corner = { outer: 1, inner: 0.5 };
const rodSides = 20;
const curveSegments = 6;
const coordinatesPerVertex = 3;

export function placeAt<Target extends Object3D>(object: Target, position: Position) {
    object.position.set(...position);
    return object;
}

export function buildSolid(geometry: BufferGeometry, material: Material, position: Position = [0, 0, 0]) {
    return placeAt(new Mesh(geometry, material), position);
}

export function buildBox(material: Material, size: Position, position: Position) {
    return buildSolid(new BoxGeometry(...size), material, position);
}

export function buildRod(material: Material, [radiusTop, radiusBottom, height]: Position, position: Position) {
    return buildSolid(new CylinderGeometry(radiusTop, radiusBottom, height, rodSides), material, position);
}

export function buildSlab(
    material: Material,
    points: Point[],
    { depth, position }: { depth: number; position?: Position },
) {
    const shape = new Shape(points.map(([x, y]) => new Vector2(x, y)));
    const geometry = new ExtrudeGeometry(shape, { depth, bevelEnabled: false });

    return buildSolid(geometry.translate(0, 0, -depth / 2), material, position);
}

function traceRoundedSquare<Outline extends Path>(path: Outline, size: number, radius: number) {
    const half = size / 2;
    const inner = half - radius;

    path.moveTo(-inner, -half)
        .lineTo(inner, -half)
        .quadraticCurveTo(half, -half, half, -inner)
        .lineTo(half, inner)
        .quadraticCurveTo(half, half, inner, half)
        .lineTo(-inner, half)
        .quadraticCurveTo(-half, half, -half, inner)
        .lineTo(-half, -inner)
        .quadraticCurveTo(-half, -half, -inner, -half);
    return path;
}

function taperGeometry(geometry: BufferGeometry, height: number, taper: number) {
    const positions = geometry.getAttribute("position");
    const vertices = Array.from({ length: positions.count }, (_, index) => {
        const y = positions.getY(index);
        const scale = 1 + (taper - 1) * (y / height);

        return [positions.getX(index) * scale, y, positions.getZ(index) * scale];
    });
    geometry.setAttribute("position", new Float32BufferAttribute(vertices.flat(), coordinatesPerVertex));
    geometry.computeVertexNormals();
    return geometry;
}

export function buildTube(
    material: Material,
    {
        outer,
        inner,
        height,
        y,
        taper = 1,
    }: { outer: number; inner?: number; height: number; y: number; taper?: number },
) {
    const shape = traceRoundedSquare(new Shape(), outer, corner.outer);
    const holes = inner === undefined ? [] : [traceRoundedSquare(new Path(), inner, corner.inner)];
    const geometry = new ExtrudeGeometry(Object.assign(shape, { holes }), {
        depth: height,
        bevelEnabled: false,
        curveSegments,
    }).rotateX(-Math.PI / 2);

    return buildSolid(taperGeometry(geometry, height, taper), material, [0, y, 0]);
}

function buildSegments(material: LineMaterial, points: number[]) {
    return new LineSegments2(new LineSegmentsGeometry().setPositions([...points]), material);
}

export function outlineMeshes(meshes: Mesh[], main: LineMaterial, loose: LineMaterial) {
    return meshes.map((mesh) => {
        const edges = new EdgesGeometry(mesh.geometry, creaseDegrees);
        const points = [...edges.getAttribute("position").array];
        const wobbled = points.map((value, index) => value + Math.sin(index * wobble.frequency) * wobble.distance);
        edges.dispose();
        return mesh.add(buildSegments(main, points), buildSegments(loose, wobbled));
    });
}

export function etch(material: LineMaterial, paths: Point[][], place: Place) {
    const points = paths.flatMap((path) =>
        path.slice(1).flatMap((end, index) => [place(...path[index]), place(...end)].flat()),
    );

    return buildSegments(material, points);
}
