import {
    BufferGeometry,
    ColorManagement,
    LinearSRGBColorSpace,
    Mesh,
    OrthographicCamera,
    Scene,
    WebGLRenderer,
} from "three";

import { buildSwitch } from "./build-switch";
import { computeLifts, explodedLifts, measureExplodedShare, partNames, type Lifts } from "./pose";
import { createStyles, type Styles } from "./styles";

type Switch = ReturnType<typeof buildSwitch>;

const rotation = { start: 0.7, radiansPerSecond: 0.35 };
const view = { smallestHeight: 62, smallestWidth: 34, assembledCenter: 7, centerTravel: 18, rise: 46, distance: 100 };
const clipping = { near: 0.1, far: 500 };
const sharpestPixelRatio = 2;
const millisecondsPerSecond = 1000;

function createRenderer(container: HTMLElement, pixelRatio: number) {
    ColorManagement.enabled = false;
    const renderer = new WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(pixelRatio);
    renderer.outputColorSpace = LinearSRGBColorSpace;
    container.append(renderer.domElement);
    return renderer;
}

function pose({ model, parts }: Switch, lifts: Lifts, seconds: number) {
    for (const name of partNames) {
        parts[name].position.setY(lifts[name]);
    }
    model.rotation.set(0, rotation.start + seconds * rotation.radiansPerSecond, 0);
}

function frameCamera(camera: OrthographicCamera, aspect: number, center: number) {
    const height = Math.max(view.smallestHeight, view.smallestWidth / aspect);
    const width = height * aspect;
    Object.assign(camera, { top: height / 2, bottom: -height / 2, left: -width / 2, right: width / 2 });
    camera.position.set(0, center + view.rise, view.distance);
    camera.lookAt(0, center, 0);
    camera.updateProjectionMatrix();
}

function createView(container: HTMLElement, styles: Styles, renderer: WebGLRenderer) {
    const built = buildSwitch(styles);
    const scene = new Scene().add(built.model);
    const camera = new OrthographicCamera(-1, 1, 1, -1, clipping.near, clipping.far);
    const isStill = globalThis.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const startedAt = performance.now();

    function draw(now = performance.now()) {
        const seconds = isStill ? 0 : Math.max(0, now - startedAt) / millisecondsPerSecond;
        const lifts = isStill ? explodedLifts : computeLifts(seconds);
        pose(built, lifts, seconds);
        const center = view.assembledCenter + view.centerTravel * measureExplodedShare(lifts);
        frameCamera(camera, container.clientWidth / container.clientHeight, center);
        renderer.render(scene, camera);
    }

    return { model: built.model, draw, isStill };
}

function watch(container: HTMLElement, styles: Styles, renderer: WebGLRenderer) {
    const { model, draw, isStill } = createView(container, styles, renderer);

    function resize() {
        renderer.setSize(container.clientWidth, container.clientHeight);
        styles.resolution.set(container.clientWidth, container.clientHeight);
        draw();
    }

    const sizeObserver = new ResizeObserver(resize);
    const visibilityObserver = new IntersectionObserver((entries) => {
        const isVisible = entries.some((entry) => entry.isIntersecting);
        renderer.setAnimationLoop(isVisible && !isStill ? draw : null);
    });
    sizeObserver.observe(container);
    visibilityObserver.observe(container);
    resize();

    function stop() {
        sizeObserver.disconnect();
        visibilityObserver.disconnect();
        renderer.setAnimationLoop(null);
    }

    return { model, stop };
}

function dispose(model: Switch["model"], { materials, strokes, hull }: Styles) {
    model.traverse((object) => {
        if (object instanceof Mesh && object.geometry instanceof BufferGeometry) {
            object.geometry.dispose();
        }
    });
    for (const material of [...Object.values(materials), ...Object.values(strokes), hull]) {
        material.dispose();
    }
}

export function mountSwitch(container: HTMLElement) {
    const pixelRatio = Math.min(globalThis.devicePixelRatio, sharpestPixelRatio);
    const renderer = createRenderer(container, pixelRatio);
    const styles = createStyles(pixelRatio);
    const { model, stop } = watch(container, styles, renderer);

    return () => {
        stop();
        dispose(model, styles);
        renderer.dispose();
        renderer.forceContextLoss();
        renderer.domElement.remove();
    };
}
