"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { MotionValue } from "framer-motion";

/** A premium, slowly rotating 3D camera body for the studio showreel. */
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
    renderer.toneMappingExposure = 1.15;
    node.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const aspect = Math.max(node.clientWidth / Math.max(node.clientHeight, 1), 0.4);
    const camera = new THREE.PerspectiveCamera(34, aspect, 0.1, 80);
    camera.position.set(0, 0.15, 14);

    scene.add(new THREE.AmbientLight(0xcbd6e6, 1.35));
    const key = new THREE.PointLight(0xf4dfbf, 125, 28);
    key.position.set(-4, 5, 7);
    scene.add(key);
    const rim = new THREE.PointLight(0x6f9dff, 100, 24);
    rim.position.set(5, 1, -3);
    scene.add(rim);
    const fill = new THREE.PointLight(0xffffff, 38, 18);
    fill.position.set(0, -4, 5);
    scene.add(fill);

    const cameraModel = new THREE.Group();
    cameraModel.scale.setScalar(1.28);
    scene.add(cameraModel);

    const bodyMat = new THREE.MeshPhysicalMaterial({ color: 0x171c22, metalness: 0.72, roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.24 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0x343b42, metalness: 0.86, roughness: 0.24 });
    const rubberMat = new THREE.MeshStandardMaterial({ color: 0x090d12, roughness: 0.82 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xc4a777, metalness: 0.9, roughness: 0.22 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x142b3d, metalness: 0.45, roughness: 0.08, transmission: 0.24, thickness: 0.8, clearcoat: 1, emissive: 0x071b2d, emissiveIntensity: 0.35 });

    const addBox = (parent: THREE.Group, size: [number, number, number], position: [number, number, number], material: THREE.Material) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(...size), material);
      mesh.position.set(...position);
      parent.add(mesh);
      return mesh;
    };
    const addCylinderZ = (parent: THREE.Group, radius: number, depth: number, z: number, material: THREE.Material) => {
      const mesh = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, depth, 80), material);
      mesh.rotation.x = Math.PI / 2;
      mesh.position.z = z;
      parent.add(mesh);
      return mesh;
    };

    // Main magnesium-alloy camera body and sculpted hand grip.
    addBox(cameraModel, [5.1, 2.65, 1.35], [0, 0, 0], bodyMat);
    addBox(cameraModel, [0.92, 2.35, 1.42], [2.55, -0.04, 0.02], rubberMat);
    addBox(cameraModel, [0.16, 2.12, 1.45], [2.08, -0.02, 0.03], edgeMat);

    // Raised viewfinder / prism housing.
    const prismShape = new THREE.Shape();
    prismShape.moveTo(-1.02, 0);
    prismShape.lineTo(-0.78, 0.72);
    prismShape.lineTo(0.66, 0.72);
    prismShape.lineTo(1.02, 0);
    prismShape.closePath();
    const prism = new THREE.Mesh(
      new THREE.ExtrudeGeometry(prismShape, { depth: 0.82, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.07, bevelThickness: 0.07 }),
      bodyMat
    );
    prism.position.set(-0.12, 1.22, -0.42);
    cameraModel.add(prism);
    addBox(cameraModel, [0.92, 0.24, 0.72], [-0.12, 2.03, -0.02], rubberMat);
    addBox(cameraModel, [0.64, 0.18, 0.12], [-0.12, 2.08, 0.39], glassMat);

    // Lens mount, stepped barrel, precision rings and front glass.
    addCylinderZ(cameraModel, 1.34, 0.2, 0.78, edgeMat);
    addCylinderZ(cameraModel, 1.22, 0.42, 1.04, rubberMat);
    addCylinderZ(cameraModel, 1.12, 0.2, 1.34, edgeMat);
    addCylinderZ(cameraModel, 1.04, 0.68, 1.7, bodyMat);
    [1.13, 1.42, 1.82, 2.08].forEach((z, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(index === 0 ? 1.2 : 1.04 - index * 0.025, index === 0 ? 0.065 : 0.035, 14, 100),
        index === 0 ? goldMat : edgeMat
      );
      ring.position.z = z;
      cameraModel.add(ring);
    });
    addCylinderZ(cameraModel, 0.91, 0.08, 2.13, glassMat);
    const innerGlass = new THREE.Mesh(
      new THREE.CircleGeometry(0.62, 80),
      new THREE.MeshPhysicalMaterial({ color: 0x071b2b, metalness: 0.45, roughness: 0.06, clearcoat: 1, emissive: 0x123b5a, emissiveIntensity: 0.32 })
    );
    innerGlass.position.z = 2.19;
    cameraModel.add(innerGlass);
    const reflection = new THREE.Mesh(
      new THREE.CircleGeometry(0.2, 48),
      new THREE.MeshBasicMaterial({ color: 0x9cc8e5, transparent: true, opacity: 0.18 })
    );
    reflection.position.set(-0.24, 0.28, 2.205);
    cameraModel.add(reflection);

    // Top dials, shutter button and front-facing control details.
    const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.18, 48), goldMat);
    dial.position.set(1.35, 1.42, 0.12);
    cameraModel.add(dial);
    const dialInner = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.2, 48), rubberMat);
    dialInner.position.set(1.35, 1.53, 0.12);
    cameraModel.add(dialInner);
    const shutter = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.19, 0.12, 40), goldMat);
    shutter.position.set(2.0, 1.42, 0.24);
    cameraModel.add(shutter);
    addBox(cameraModel, [0.42, 0.16, 0.08], [-1.78, 1.42, 0.38], edgeMat);
    addBox(cameraModel, [0.58, 0.12, 0.06], [-1.72, -1.08, 0.7], rubberMat);

    // Fine grip ribs add a tactile, photographic-equipment finish.
    for (let i = 0; i < 7; i++) {
      const rib = addBox(cameraModel, [0.08, 1.68, 0.025], [2.78 + i * 0.055, -0.04, 0.75], edgeMat);
      rib.rotation.z = -0.04;
    }

    let amount = 0;
    const unsubscribe = progress?.on("change", (value) => { amount = value; });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      const time = clock.getElapsedTime();
      if (!reduced) {
        cameraModel.rotation.y = Math.sin(time * 0.22) * 0.24 + (amount - 0.5) * 0.32;
        cameraModel.rotation.x = Math.sin(time * 0.17) * 0.045;
        cameraModel.rotation.z = Math.sin(time * 0.13) * 0.025;
        camera.position.x = Math.sin(amount * Math.PI) * 0.22;
      }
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

  return <div ref={host} className="film-reel-ribbon" aria-hidden="true" />;
}
