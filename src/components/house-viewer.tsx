"use client";

import { useEffect, useRef, useState } from "react";
import type { HomePlan } from "@/content/homes";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const M = 0.3048;

type HouseViewerProps = {
  plan: HomePlan;
};

export function HouseViewer({ plan }: HouseViewerProps) {
  const mount = useRef<HTMLDivElement>(null);
  const api = useRef<{
    go: (id: string) => void;
    setRoof: (on: boolean) => void;
  } | null>(null);
  const [roof, setRoof] = useState(true);
  const [view, setView] = useState(plan.views[0]?.id ?? "outside");

  useEffect(() => {
    const host = mount.current;
    if (!host) return;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.setClearColor(0xe7dfd2);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    host.appendChild(renderer.domElement);

    let maxX = 1;
    let maxZ = 1;
    for (const wall of plan.walls) {
      maxX = Math.max(maxX, wall.x + wall.w);
      maxZ = Math.max(maxZ, wall.z + wall.d);
    }
    const reach = Math.hypot(maxX, maxZ) * M * 1.2;

    const scene = new THREE.Scene();
    const fogFar = Math.max(60, reach * 3.2);
    scene.fog = new THREE.Fog(0xe7dfd2, fogFar * 0.42, fogFar);

    const camera = new THREE.PerspectiveCamera(42, 1, 0.08, Math.max(120, reach * 6));
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.maxPolarAngle = Math.PI * 0.49;
    controls.minDistance = 0.6;
    controls.maxDistance = Math.max(40, reach * 2.2);
    controls.target.set(7.5 * M, 1.1, 16 * M);

    scene.add(new THREE.HemisphereLight(0xfff6ea, 0xc4b39a, 0.85));
    const sun = new THREE.DirectionalLight(0xfff3e4, 1.85);
    sun.position.set(8, 14, 12);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    sun.shadow.camera.near = 0.5;
    sun.shadow.camera.far = Math.max(40, reach * 3);
    sun.shadow.camera.left = -reach;
    sun.shadow.camera.right = reach;
    sun.shadow.camera.top = reach;
    sun.shadow.camera.bottom = -reach;
    sun.shadow.bias = -0.0004;
    scene.add(sun);

    const fill = new THREE.DirectionalLight(0xd7e4ee, 0.35);
    fill.position.set(-6, 8, -4);
    scene.add(fill);

    const ground = new THREE.Mesh(
      new THREE.CircleGeometry(reach, 64),
      new THREE.MeshStandardMaterial({ color: 0xddd4c6, roughness: 1 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.03;
    ground.receiveShadow = true;
    scene.add(ground);

    const materials = new Map<string, THREE.Material>();
    const materialFor = (color: string, glass = false) => {
      const key = glass ? `g:${color}` : color;
      const existing = materials.get(key);
      if (existing) return existing;
      const next = new THREE.MeshStandardMaterial({
        color,
        roughness: glass ? 0.08 : color === "#c4a574" || color === "#8a5a36" ? 0.55 : 0.86,
        metalness: 0,
        transparent: glass,
        opacity: glass ? 0.38 : 1,
        depthWrite: !glass,
      });
      materials.set(key, next);
      return next;
    };

    const roof = new THREE.Group();
    scene.add(roof);

    const addBox = (
      parent: THREE.Object3D,
      x: number,
      y: number,
      z: number,
      w: number,
      h: number,
      d: number,
      color: string,
      glass = false,
    ) => {
      if (w <= 0.01 || h <= 0.01 || d <= 0.01) return;
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w * M, h * M, d * M), materialFor(color, glass));
      mesh.position.set((x + w / 2) * M, (y + h / 2) * M, (z + d / 2) * M);
      mesh.castShadow = !glass;
      mesh.receiveShadow = true;
      parent.add(mesh);
    };

    for (const wall of plan.walls) {
      const base = wall.y ?? 0;
      const top = base + (wall.h ?? plan.ceiling);
      const horizontal = wall.w >= wall.d;
      const length = horizontal ? wall.w : wall.d;
      const openings = [...(wall.openings ?? [])].sort((a, b) => a.at - b.at);
      let cursor = 0;
      const solid = (from: number, to: number, y0: number, y1: number) => {
        if (to - from < 0.02 || y1 - y0 < 0.02) return;
        if (horizontal) addBox(scene, wall.x + from, y0, wall.z, to - from, y1 - y0, wall.d, "#e4d5c4");
        else addBox(scene, wall.x, y0, wall.z + from, wall.w, y1 - y0, to - from, "#e4d5c4");
      };
      for (const opening of openings) {
        const end = Math.min(length, opening.at + opening.width);
        const start = Math.max(0, opening.at);
        solid(cursor, start, base, top);
        solid(start, end, base, Math.max(base, opening.sill));
        solid(start, end, Math.min(top, opening.head), top);
        if (opening.glass) {
          const glassH = Math.max(0.05, Math.min(top, opening.head) - Math.max(base, opening.sill));
          const glassY = Math.max(base, opening.sill);
          if (horizontal) {
            addBox(scene, wall.x + start, glassY, wall.z + wall.d * 0.35, end - start, glassH, wall.d * 0.15, "#d5e6ee", true);
          } else {
            addBox(scene, wall.x + wall.w * 0.35, glassY, wall.z + start, wall.w * 0.15, glassH, end - start, "#d5e6ee", true);
          }
        }
        cursor = end;
      }
      solid(cursor, length, base, top);
    }

    for (const block of plan.blocks) {
      const y = block.y ?? 0;
      const onRoof = y >= 9.5;
      const glass = block.color === "#d5e6ee";
      addBox(onRoof ? roof : scene, block.x, y, block.z, block.w, block.h, block.d, block.color, glass);
    }

    for (const floor of plan.floors) {
      addBox(scene, floor.x, floor.y ?? 0, floor.z, floor.w, floor.h, floor.d, floor.color);
    }

    for (const flight of plan.flights) {
      for (let step = 0; step < flight.steps; step += 1) {
        const t0 = step / flight.steps;
        const t1 = (step + 1) / flight.steps;
        const tread = flight.y0 + (flight.y1 - flight.y0) * t1;
        const sole = Math.min(flight.y0, flight.y1, 0);
        addBox(
          scene,
          flight.x,
          sole,
          flight.z + flight.d * t0,
          flight.w,
          Math.max(0.08, tread - sole),
          flight.d / flight.steps,
          flight.color,
        );
      }
    }

    const doorMat = materialFor("#6e4030");
    for (const door of plan.doors) {
      const hinge = new THREE.Group();
      hinge.position.set(door.hingeX * M, 0, door.hingeZ * M);
      hinge.rotation.y = door.yaw;
      const leaf = new THREE.Mesh(new THREE.BoxGeometry(door.width * M, door.height * M, 0.045), doorMat);
      leaf.position.set((door.width * M) / 2, (door.height * M) / 2, 0);
      leaf.castShadow = true;
      hinge.add(leaf);
      scene.add(hinge);
    }

    for (const floor of plan.floors) {
      const lamp = new THREE.PointLight(0xffe2c4, 3.4, 7, 2);
      lamp.position.set((floor.x + floor.w / 2) * M, 7.6 * M, (floor.z + floor.d / 2) * M);
      scene.add(lamp);
    }

    const apply = (id: string, animate: boolean) => {
      const next = plan.views.find((item) => item.id === id) ?? plan.views[0];
      if (!next) return;
      const toPos = new THREE.Vector3(next.position[0] * M, next.position[1] * M, next.position[2] * M);
      const toTarget = new THREE.Vector3(next.target[0] * M, next.target[1] * M, next.target[2] * M);
      roof.visible = next.roof;
      if (!animate) {
        camera.position.copy(toPos);
        controls.target.copy(toTarget);
        return;
      }
      const fromPos = camera.position.clone();
      const fromTarget = controls.target.clone();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 700);
        const eased = 1 - (1 - t) ** 3;
        camera.position.lerpVectors(fromPos, toPos, eased);
        controls.target.lerpVectors(fromTarget, toTarget, eased);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    apply(plan.views[0]?.id ?? "outside", false);
    api.current = {
      go: (id: string) => apply(id, !window.matchMedia("(prefers-reduced-motion: reduce)").matches),
      setRoof: (on: boolean) => {
        roof.visible = on;
      },
    };

    let frame = 0;
    const draw = () => {
      frame = requestAnimationFrame(draw);
      controls.update();
      renderer.render(scene, camera);
    };
    draw();

    const resize = () => {
      if (!host) return;
      const width = host.clientWidth;
      const height = host.clientHeight;
      camera.aspect = width / Math.max(1, height);
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(host);
    resize();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      controls.dispose();
      api.current = null;
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
        }
      });
      materials.forEach((item) => item.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [plan]);

  useEffect(() => {
    api.current?.setRoof(roof);
  }, [roof]);

  return (
    <div className="border border-line bg-paper-deep">
      <div className="flex flex-wrap gap-2 border-b border-line px-3 py-3" role="toolbar" aria-label="Model views">
        {plan.views.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-pressed={view === item.id}
            onClick={() => {
              setView(item.id);
              setRoof(item.roof);
              api.current?.go(item.id);
            }}
            className={`border px-3 py-2 text-[11px] tracking-[0.16em] uppercase ${
              view === item.id ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink"
            }`}
          >
            {item.label}
          </button>
        ))}
        <button
          type="button"
          aria-pressed={roof}
          onClick={() => setRoof((value) => !value)}
          className={`border px-3 py-2 text-[11px] tracking-[0.16em] uppercase ${
            roof ? "border-ink bg-ink text-paper" : "border-line bg-paper text-ink"
          }`}
        >
          Roof
        </button>
      </div>
      <div ref={mount} data-lenis-prevent-wheel className="relative h-[72vh] min-h-[520px] touch-none" />
      <p className="border-t border-line px-4 py-3 text-[11px] tracking-[0.14em] text-muted uppercase">
        Drag to orbit. Scroll to zoom. Indicative proposal — not for construction or permit.
      </p>
    </div>
  );
}
