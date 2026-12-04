"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

/** Interactive camera-lens environment — a 3D metaphor for seeing and preserving a moment. */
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
    renderer.toneMappingExposure = 1.2;
    node.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, node.clientWidth / node.clientHeight, .1, 80);
    camera.position.set(0, 0, 9.4);
    scene.add(new THREE.AmbientLight(0xb9c2ca, 1.05));
    const warm = new THREE.PointLight(0xf2d5a3, 115, 24);
    warm.position.set(3, 3, 5);
    scene.add(warm);
    const cool = new THREE.PointLight(0x86b5d0, 85, 24);
    cool.position.set(-4, -2, 1);
    scene.add(cool);

    const lens = new THREE.Group();
    scene.add(lens);
    const glass = new THREE.Mesh(
      new THREE.CircleGeometry(1.28, 96),
      new THREE.MeshPhysicalMaterial({ color: 0x213746, metalness: .38, roughness: .08, transmission: .72, thickness: 1.8, ior: 1.42, clearcoat: 1, clearcoatRoughness: .04, transparent: true, opacity: .92 })
    );
    lens.add(glass);
    const innerGlow = new THREE.Mesh(
      new THREE.CircleGeometry(.74, 96),
      new THREE.MeshBasicMaterial({ color: 0x9bc1cf, transparent: true, opacity: .15, side: THREE.DoubleSide })
    );
    innerGlow.position.z = .08;
    lens.add(innerGlow);

    const ringSpecs = [
      { radius: 1.42, tube: .085, color: 0xc4a777, metalness: .9, roughness: .22 },
      { radius: 1.63, tube: .025, color: 0xd9d3c5, metalness: .75, roughness: .25 },
      { radius: 1.9, tube: .012, color: 0x8eb5c5, metalness: .55, roughness: .28 },
      { radius: 2.12, tube: .045, color: 0x7b817e, metalness: .88, roughness: .3 },
    ];
    ringSpecs.forEach((spec, index) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(spec.radius, spec.tube, 16, 180),
        new THREE.MeshStandardMaterial({ color: spec.color, metalness: spec.metalness, roughness: spec.roughness, emissive: index === 0 ? 0x38250c : 0x000000, emissiveIntensity: .18 })
      );
      ring.rotation.set(index * .035, index * -.04, index * .07);
      lens.add(ring);
    });

    // Seven overlapping iris leaves form a recognizable camera aperture.
    const iris = new THREE.Group();
    lens.add(iris);
    for (let i = 0; i < 7; i++) {
      const shape = new THREE.Shape();
      shape.moveTo(.26, -.1);
      shape.quadraticCurveTo(.48, -.42, 1.08, -.58);
      shape.quadraticCurveTo(.92, -.05, .73, .28);
      shape.quadraticCurveTo(.48, .4, .26, -.1);
      const blade = new THREE.Mesh(
        new THREE.ShapeGeometry(shape, 20),
        new THREE.MeshStandardMaterial({ color: i % 2 ? 0x9ca9a7 : 0xc2a675, metalness: .82, roughness: .28, side: THREE.DoubleSide, transparent: true, opacity: .66 })
      );
      blade.rotation.z = (i / 7) * Math.PI * 2;
      blade.position.z = .14 + i * .004;
      iris.add(blade);
    }
    const aperture = new THREE.Mesh(
      new THREE.CircleGeometry(.42, 64),
      new THREE.MeshBasicMaterial({ color: 0x07151d })
    );
    aperture.position.z = .21;
    iris.add(aperture);

    const orbit = new THREE.Group();
    lens.add(orbit);
    for (let i = 0; i < 28; i++) {
      const angle = (i / 28) * Math.PI * 2;
      const bead = new THREE.Mesh(
        new THREE.SphereGeometry(i % 4 === 0 ? .045 : .022, 12, 12),
        new THREE.MeshStandardMaterial({ color: i % 4 === 0 ? 0xe6d3ae : 0x9db9c2, metalness: .75, roughness: .22, emissive: 0x20170b, emissiveIntensity: .18 })
      );
      bead.position.set(Math.cos(angle) * 2.38, Math.sin(angle) * 2.38, Math.sin(angle * 3) * .12);
      orbit.add(bead);
    }

    const particleCount = window.innerWidth < 700 ? 90 : 190;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - .5) * 12;
      positions[i * 3 + 1] = (Math.random() - .5) * 8;
      positions[i * 3 + 2] = (Math.random() - .5) * 5 - 1.8;
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({ color: 0xcdbb99, size: .022, transparent: true, opacity: .62 }));
    scene.add(particles);

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const onPointer = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      target.x = ((event.clientX - rect.left) / rect.width - .5) * 2;
      target.y = ((event.clientY - rect.top) / rect.height - .5) * 2;
    };
    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      target.y += THREE.MathUtils.clamp(-rect.top / Math.max(window.innerHeight, 1), -1, 1) * .08;
    };
    node.addEventListener("pointermove", onPointer);
    window.addEventListener("scroll", onScroll, { passive: true });
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    const clock = new THREE.Clock();
    const render = () => {
      frame = requestAnimationFrame(render);
      const t = clock.getElapsedTime();
      pointer.x += (target.x - pointer.x) * .035;
      pointer.y += (target.y - pointer.y) * .035;
      if (!reduced) {
        lens.rotation.y = pointer.x * .16 + Math.sin(t * .18) * .035;
        lens.rotation.x = -pointer.y * .12 + Math.cos(t * .16) * .025;
        iris.rotation.z = Math.sin(t * .22) * .018;
        orbit.rotation.z = t * .018;
        particles.rotation.z = t * .003;
      }
      camera.position.x += (pointer.x * .18 - camera.position.x) * .025;
      camera.position.y += (-pointer.y * .12 - camera.position.y) * .025;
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
      window.removeEventListener("scroll", onScroll);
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
  return <div ref={host} className="cinema-3d-world" aria-label="Interactive three-dimensional camera lens environment" />;
}
