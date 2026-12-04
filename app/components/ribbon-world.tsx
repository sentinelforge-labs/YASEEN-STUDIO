"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

/** A cobalt spline tube that winds behind the showreel card. */
export default function RibbonWorld({ progress }: { progress?: MotionValue<number> }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      node.classList.add("ribbon-webgl-fallback");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(node.clientWidth, node.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    node.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    const aspect = Math.max(node.clientWidth / Math.max(node.clientHeight, 1), .4);
    const camera = new THREE.OrthographicCamera(-5 * aspect, 5 * aspect, 5, -5, .1, 80);
    camera.position.set(0, 0, 18);
    const world = new THREE.Group();
    world.scale.x = aspect / 1.8 * .88;
    scene.add(world);
    const points = [
      new THREE.Vector3(-10, 2.6, -1.2), new THREE.Vector3(-7.2, 3.2, -1.7),
      new THREE.Vector3(-5.3, 1.2, -1.1), new THREE.Vector3(-6.1, -1.7, -1.8),
      new THREE.Vector3(-3.5, -3.1, -1.2), new THREE.Vector3(-.8, -1.3, -2),
      new THREE.Vector3(1.5, 1.8, -1.3), new THREE.Vector3(4.7, 3.1, -1.8),
      new THREE.Vector3(7.1, 1.3, -1.1), new THREE.Vector3(6.4, -1.7, -1.9),
      new THREE.Vector3(8.8, -3, -1.2), new THREE.Vector3(11, -.8, -1.7)
    ];
    const curve = new THREE.CatmullRomCurve3(points, false, "centripetal", .5);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 260, .19, 14, false),
      new THREE.MeshPhysicalMaterial({ color: 0x174cff, metalness: .34, roughness: .2, clearcoat: 1, clearcoatRoughness: .12, emissive: 0x082cba, emissiveIntensity: .26 })
    );
    world.add(tube);
    const highlight = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 260, .035, 8, false),
      new THREE.MeshBasicMaterial({ color: 0x8eaeff, transparent: true, opacity: .72 })
    );
    highlight.position.z = .16;
    world.add(highlight);
    scene.add(new THREE.AmbientLight(0xffffff, 1.1));
    const key = new THREE.PointLight(0x8fb0ff, 30, 28);
    key.position.set(-3, 5, 7);
    scene.add(key);
    let amount = 0;
    const unsubscribe = progress?.on("change", (value) => { amount = value; });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      const time = clock.getElapsedTime();
      if (!reduced) {
        world.rotation.z = Math.sin(time * .16) * .018 + amount * .09;
        world.rotation.y = Math.sin(time * .12) * .025;
        camera.position.x = Math.sin(amount * Math.PI) * .28;
        camera.position.y = Math.cos(amount * Math.PI) * .12;
        camera.lookAt(0, 0, 0);
      }
      renderer.render(scene, camera);
    };
    render();
    const resize = () => {
      const width = node.clientWidth;
      const height = node.clientHeight;
      if (!width || !height) return;
      const nextAspect = Math.max(width / height, .4);
      camera.left = -5 * nextAspect;
      camera.right = 5 * nextAspect;
      camera.top = 5;
      camera.bottom = -5;
      camera.updateProjectionMatrix();
      world.scale.x = nextAspect / 1.8 * .88;
      renderer.setSize(width, height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    return () => {
      unsubscribe?.();
      cancelAnimationFrame(frame);
      observer.disconnect();
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((entry) => entry.dispose());
          else material.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [progress]);
  return <div ref={host} className="film-reel-ribbon" aria-hidden="true"/>;
}
