import * as THREE from 'three';

interface RendererParameters {
    canvas: HTMLCanvasElement;
    camera: THREE.Camera;
    scene: THREE.Scene;
}

export function Renderer({canvas, camera, scene}: RendererParameters) {
    if (canvas === null) return;
    if (camera === null) return;
    
        const WIDTH = canvas.clientWidth;
    const HEIGHT = canvas.clientHeight;
    const renderer = new THREE.WebGLRenderer({canvas});
    renderer.render(scene, camera);
    renderer.setSize(WIDTH, HEIGHT);

    return renderer;
}