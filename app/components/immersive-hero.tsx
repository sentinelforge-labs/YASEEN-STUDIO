"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ImmersiveHero() {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = host.current;
    if (!node) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      node.classList.add("webgl-unavailable");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setSize(node.clientWidth, node.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    node.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, node.clientWidth / node.clientHeight, 0.1, 100);
    camera.position.set(0, 0, 8.8);
    scene.add(new THREE.AmbientLight(0xaaa6a0, 1.15));
    const key = new THREE.PointLight(0xf3d7a3, 95, 30);
    key.position.set(3.5, 3.5, 5);
    scene.add(key);
    const rim = new THREE.PointLight(0x7ca8c2, 80, 30);
    rim.position.set(-4, -2, -1);
    scene.add(rim);

    const sculpture = new THREE.Group();
    scene.add(sculpture);
    const pearl = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.12, 5),
      new THREE.MeshPhysicalMaterial({ color: 0xc8d3d2, metalness: .72, roughness: .16, clearcoat: 1, clearcoatRoughness: .08, transmission: .12, thickness: 1.1 })
    );
    sculpture.add(pearl);

    const knot = new THREE.Mesh(
      new THREE.TorusKnotGeometry(1.58, .16, 240, 24, 2, 5),
      new THREE.MeshStandardMaterial({ color: 0xb69a65, metalness: .9, roughness: .2, emissive: 0x33210a, emissiveIntensity: .25 })
    );
    knot.rotation.set(.45, .2, -.35);
    sculpture.add(knot);

    const orbitA = new THREE.Mesh(new THREE.TorusGeometry(2.1, .012, 8, 180), new THREE.MeshBasicMaterial({ color: 0xe0d1ae, transparent: true, opacity: .55 }));
    orbitA.rotation.set(1.12, .28, .1);
    sculpture.add(orbitA);
    const orbitB = new THREE.Mesh(new THREE.TorusGeometry(2.35, .009, 8, 180), new THREE.MeshBasicMaterial({ color: 0x9db7c2, transparent: true, opacity: .45 }));
    orbitB.rotation.set(.35, 1.1, -.4);
    sculpture.add(orbitB);

    const beadGeometry = new THREE.SphereGeometry(.075, 20, 20);
    const beadMaterial = new THREE.MeshStandardMaterial({ color: 0xf4dfb5, metalness: .8, roughness: .18, emissive: 0x5b3e1b, emissiveIntensity: .35 });
    for (let i = 0; i < 9; i++) {
      const bead = new THREE.Mesh(beadGeometry, beadMaterial);
      const a = (i / 9) * Math.PI * 2;
      bead.position.set(Math.cos(a) * 2.12, Math.sin(a) * 1.25, Math.sin(a * 2) * .5);
      sculpture.add(bead);
    }

    const starCount = 260;
    const positions = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      positions[i * 3] = (Math.random() - .5) * 11;
      positions[i * 3 + 1] = (Math.random() - .5) * 8;
      positions[i * 3 + 2] = (Math.random() - .5) * 5 - 1;
    }
    const starGeometry = new THREE.BufferGeometry();
    starGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const stars = new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0xd9c9a7, size: .018, transparent: true, opacity: .72 }));
    scene.add(stars);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      target.x = ((event.clientX - rect.left) / rect.width - .5) * 2;
      target.y = ((event.clientY - rect.top) / rect.height - .5) * 2;
    };
    node.addEventListener("pointermove", onPointer);
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      const t = clock.getElapsedTime();
      pointer.x += (target.x - pointer.x) * .035;
      pointer.y += (target.y - pointer.y) * .035;
      if (!reduceMotion) {
        sculpture.rotation.y = t * .12 + pointer.x * .22;
        sculpture.rotation.x = Math.sin(t * .22) * .08 + pointer.y * .12;
        knot.rotation.z = -.35 + Math.sin(t * .18) * .1;
        stars.rotation.z = t * .008;
      }
      camera.position.x += (pointer.x * .2 - camera.position.x) * .025;
      camera.position.y += (-pointer.y * .13 - camera.position.y) * .025;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
    };
    render();

    const resize = () => {
      if (!node.clientWidth || !node.clientHeight) return;
      camera.aspect = node.clientWidth / node.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(node.clientWidth, node.clientHeight);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(node);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      node.removeEventListener("pointermove", onPointer);
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh || object instanceof THREE.Points) {
          object.geometry.dispose();
          const material = object.material;
          if (Array.isArray(material)) material.forEach((item) => item.dispose());
          else material.dispose();
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="immersive-hero-canvas" aria-hidden="true" />;
}
