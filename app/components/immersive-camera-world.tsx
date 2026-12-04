"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Exploded-view camera assembly for the Yaseen Studio hero. */
export default function ImmersiveCameraWorld() {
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
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(node.clientWidth, node.clientHeight);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;
    node.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, node.clientWidth / node.clientHeight, .1, 100);
    camera.position.set(0, 0, 11.8);

    scene.add(new THREE.AmbientLight(0xd8c9ad, 1.35));
    const warm = new THREE.PointLight(0xf2d5a3, 145, 28);
    warm.position.set(4, 4, 6);
    scene.add(warm);
    const cool = new THREE.PointLight(0xd2ad70, 125, 28);
    cool.position.set(-4, -2, 4);
    scene.add(cool);
    const rim = new THREE.PointLight(0xe0bd7a, 85, 24);
    rim.position.set(1, 3, -3);
    scene.add(rim);

    const assembly = new THREE.Group();
    assembly.position.set(.25, .05, 0);
    scene.add(assembly);

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x171613, metalness: .82, roughness: .28 });
    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xc8b58e, metalness: .9, roughness: .2 });
    const darkMat = new THREE.MeshStandardMaterial({ color: 0x080d12, metalness: .48, roughness: .34 });
    const brassMat = new THREE.MeshStandardMaterial({ color: 0xd2ad70, metalness: .88, roughness: .22 });
    const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x9d8155, metalness: .24, roughness: .06, transmission: .72, thickness: .8, ior: 1.48, clearcoat: 1, transparent: true, opacity: .94 });

    const body = new THREE.Mesh(new THREE.BoxGeometry(3.65, 2.18, .82), bodyMat);
    body.position.set(0, 0, -.82);
    assembly.add(body);

    const topPlate = new THREE.Mesh(new THREE.BoxGeometry(2.55, .34, .9), edgeMat);
    topPlate.position.set(-.12, 1.23, -.8);
    assembly.add(topPlate);

    const prism = new THREE.Mesh(new THREE.BoxGeometry(.92, .72, .92), bodyMat);
    prism.position.set(-.25, 1.68, -.84);
    assembly.add(prism);
    const prismTop = new THREE.Mesh(new THREE.BoxGeometry(.72, .12, .72), edgeMat);
    prismTop.position.set(-.25, 2.1, -.84);
    assembly.add(prismTop);

    const grip = new THREE.Mesh(new THREE.BoxGeometry(.7, 1.8, 1.02), darkMat);
    grip.position.set(1.93, -.05, -.72);
    assembly.add(grip);
    const gripInset = new THREE.Mesh(new THREE.BoxGeometry(.12, 1.35, .12), edgeMat);
    gripInset.position.set(2.3, -.08, -.16);
    assembly.add(gripInset);

    const rearScreen = new THREE.Mesh(new THREE.BoxGeometry(1.35, .86, .08), darkMat);
    rearScreen.position.set(-.12, -.02, -1.27);
    assembly.add(rearScreen);
    const screenGlass = new THREE.Mesh(new THREE.PlaneGeometry(1.16, .68), new THREE.MeshBasicMaterial({ color: 0x927345, transparent: true, opacity: .58 }));
    screenGlass.position.set(-.12, -.02, -1.22);
    assembly.add(screenGlass);

    const makeDial = (x: number, y: number, radius: number, z: number) => {
      const dial = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, .16, 48), brassMat);
      dial.rotation.x = Math.PI / 2;
      dial.position.set(x, y, z);
      assembly.add(dial);
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(radius * .68, radius * .68, .18, 40), darkMat);
      cap.rotation.x = Math.PI / 2;
      cap.position.set(x, y, z + .1);
      assembly.add(cap);
      for (let i = 0; i < 12; i++) {
        const tick = new THREE.Mesh(new THREE.BoxGeometry(.025, .07, .025), edgeMat);
        const a = i / 12 * Math.PI * 2;
        tick.position.set(x + Math.cos(a) * radius * .78, y + Math.sin(a) * radius * .78, z + .2);
        assembly.add(tick);
      }
    };
    makeDial(-1.05, 1.48, .28, -.65);
    makeDial(.78, 1.48, .2, -.65);
    makeDial(1.1, -.78, .13, -.3);

    const lensRoot = new THREE.Group();
    lensRoot.position.set(-.1, -.04, 0);
    assembly.add(lensRoot);

    const mount = new THREE.Mesh(new THREE.TorusGeometry(.94, .11, 18, 100), edgeMat);
    mount.position.z = -.28;
    lensRoot.add(mount);

    // Floating optical elements are deliberately spaced along the lens axis.
    const opticalParts: THREE.Object3D[] = [];
    const addRing = (radius: number, tube: number, z: number, material: THREE.Material) => {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(radius, tube, 18, 100), material);
      ring.position.z = z;
      lensRoot.add(ring);
      opticalParts.push(ring);
      return ring;
    };
    addRing(.84, .075, .28, brassMat);
    addRing(.72, .035, .92, edgeMat);
    addRing(.62, .06, 1.62, bodyMat);
    addRing(.53, .025, 2.26, brassMat);

    const glassOne = new THREE.Mesh(new THREE.CylinderGeometry(.72, .72, .12, 80), glassMat);
    glassOne.rotation.x = Math.PI / 2;
    glassOne.position.z = .55;
    lensRoot.add(glassOne);
    opticalParts.push(glassOne);
    const glassTwo = new THREE.Mesh(new THREE.CylinderGeometry(.57, .57, .1, 80), glassMat);
    glassTwo.rotation.x = Math.PI / 2;
    glassTwo.position.z = 1.28;
    lensRoot.add(glassTwo);
    opticalParts.push(glassTwo);
    const frontGlass = new THREE.Mesh(new THREE.CircleGeometry(.47, 80), new THREE.MeshPhysicalMaterial({ color: 0x3d2b16, metalness: .2, roughness: .035, transmission: .8, thickness: 1.2, clearcoat: 1, transparent: true, opacity: .92 }));
    frontGlass.position.z = 2.55;
    lensRoot.add(frontGlass);
    opticalParts.push(frontGlass);

    const iris = new THREE.Group();
    iris.position.z = 2.62;
    lensRoot.add(iris);
    for (let i = 0; i < 8; i++) {
      const bladeShape = new THREE.Shape();
      bladeShape.moveTo(.08, -.08);
      bladeShape.quadraticCurveTo(.32, -.38, .72, -.38);
      bladeShape.quadraticCurveTo(.57, -.04, .38, .22);
      bladeShape.quadraticCurveTo(.18, .18, .08, -.08);
      const blade = new THREE.Mesh(new THREE.ShapeGeometry(bladeShape, 16), new THREE.MeshStandardMaterial({ color: i % 2 ? 0x9daeb7 : 0xd2ad70, metalness: .86, roughness: .24, side: THREE.DoubleSide }));
      blade.rotation.z = i / 8 * Math.PI * 2;
      blade.position.z = i * .004;
      iris.add(blade);
    }
    const aperture = new THREE.Mesh(new THREE.CircleGeometry(.22, 48), new THREE.MeshBasicMaterial({ color: 0x06121b }));
    aperture.position.z = .06;
    iris.add(aperture);
    opticalParts.push(iris);

    // Fine alignment rods visually connect the separated lens elements.
    for (let i = 0; i < 3; i++) {
      const a = i / 3 * Math.PI * 2;
      const rod = new THREE.Mesh(new THREE.CylinderGeometry(.012, .012, 2.4, 10), edgeMat);
      rod.rotation.x = Math.PI / 2;
      rod.position.set(Math.cos(a) * .78, Math.sin(a) * .78, 1.08);
      lensRoot.add(rod);
    }

    const orbit = new THREE.Group();
    assembly.add(orbit);
    for (let i = 0; i < 42; i++) {
      const a = i / 42 * Math.PI * 2;
      const bead = new THREE.Mesh(new THREE.SphereGeometry(i % 5 === 0 ? .035 : .018, 12, 12), new THREE.MeshStandardMaterial({ color: i % 5 === 0 ? 0xf0d39a : 0xc7a777, metalness: .7, roughness: .22, emissive: 0x3a2810, emissiveIntensity: .4 }));
      bead.position.set(Math.cos(a) * 2.95, Math.sin(a) * 2.25, Math.sin(a * 2) * .35);
      orbit.add(bead);
    }

    const particleCount = window.innerWidth < 700 ? 75 : 150;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - .5) * 12;
      positions[i * 3 + 1] = (Math.random() - .5) * 7;
      positions[i * 3 + 2] = (Math.random() - .5) * 5 - 1.8;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0xd8c09a, size: .018, transparent: true, opacity: .62 }));
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    // Listen on the hero itself: its visual overlay sits above the canvas and
    // would otherwise swallow pointer events before they reach this element.
    const interactionRoot = node.closest(".cinema-hero") ?? node;
    const onPointer = (event: PointerEvent) => {
      const rect = interactionRoot.getBoundingClientRect();
      target.x = THREE.MathUtils.clamp(((event.clientX - rect.left) / rect.width - .5) * 2, -1, 1);
      target.y = THREE.MathUtils.clamp(((event.clientY - rect.top) / rect.height - .5) * 2, -1, 1);
    };
    const onPointerLeave = () => {
      target.x = 0;
      target.y = 0;
    };
    interactionRoot.addEventListener("pointermove", onPointer);
    interactionRoot.addEventListener("pointerleave", onPointerLeave);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      const t = clock.getElapsedTime();
      pointer.x += (target.x - pointer.x) * .075;
      pointer.y += (target.y - pointer.y) * .075;
      assembly.rotation.y = pointer.x * .34 + (!reduced ? Math.sin(t * .2) * .045 : 0);
      assembly.rotation.x = -pointer.y * .24 + (!reduced ? Math.cos(t * .17) * .025 : 0);
      if (!reduced) {
        lensRoot.rotation.z = Math.sin(t * .18) * .012;
        orbit.rotation.z = t * .012;
        opticalParts.forEach((part, i) => {
          const base = [ .28, .92, 1.62, 2.26, .55, 1.28, 2.55, 2.62 ][i] ?? 0;
          part.position.z = base + Math.sin(t * .75 + i * .8) * .035;
        });
        iris.rotation.z = Math.sin(t * .3) * .035;
        particles.rotation.z = t * .002;
      }
      camera.position.x += (pointer.x * .16 - camera.position.x) * .025;
      camera.position.y += (-pointer.y * .1 - camera.position.y) * .025;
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
      interactionRoot.removeEventListener("pointermove", onPointer);
      interactionRoot.removeEventListener("pointerleave", onPointerLeave);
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
  return <div ref={host} className="cinema-3d-world" aria-label="Interactive exploded-view three-dimensional camera assembly" />;
}
