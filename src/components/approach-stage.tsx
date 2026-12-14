"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { getLenis } from "@/lib/lenis";
import * as THREE from "three";

type ApproachImage = {
  src: string;
  alt: string;
  caption: string;
};

type ApproachChapter = {
  title: string;
  paragraphs: readonly string[];
};

type ApproachStageProps = {
  lines: readonly string[];
  lede: string;
  chapters: readonly ApproachChapter[];
  images: readonly ApproachImage[];
};

const PLACEMENTS = [
  "lg:col-span-7",
  "lg:col-span-4 lg:col-start-9 lg:mt-28",
  "lg:col-span-5 lg:col-start-2 lg:mt-10",
  "lg:col-span-6 lg:col-start-7 lg:mt-16",
];

const ASPECTS = ["aspect-[4/5] lg:aspect-[5/4]", "aspect-[3/4]", "aspect-[5/4]", "aspect-[16/10]"];

const FIELD_VERT = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const FIELD_FRAG = `
  varying vec2 vUv;
  uniform vec2 uPointer;
  uniform float uVelocity;
  uniform float uTime;
  void main() {
    vec2 p = vUv - uPointer;
    float glow = smoothstep(0.42, 0.0, length(p));
    float grain = fract(sin(dot(vUv + uTime, vec2(12.9898, 78.233))) * 43758.5453);
    float streak = sin((vUv.y + uPointer.y) * 48.0 + uTime * 6.0) * uVelocity;
    vec3 paper = vec3(0.953, 0.933, 0.902);
    vec3 clay = vec3(0.612, 0.290, 0.196);
    vec3 color = mix(paper, clay, glow * 0.16);
    color += (grain - 0.5) * 0.018;
    color.r += streak * 0.045;
    color.b -= streak * 0.03;
    gl_FragColor = vec4(color, 1.0);
  }
`;

const PLANE_VERT = `
  varying vec2 vUv;
  uniform float uBend;
  void main() {
    vUv = uv;
    vec3 pos = position;
    pos.z += sin(uv.y * 3.14159) * uBend;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

const PLANE_FRAG = `
  varying vec2 vUv;
  uniform sampler2D uMapA;
  uniform sampler2D uMapB;
  uniform float uMix;
  uniform float uVelocity;
  uniform vec2 uHoverUv;
  uniform float uHover;
  uniform float uTime;
  uniform vec2 uPlane;
  uniform vec2 uImageA;
  uniform vec2 uImageB;
  uniform float uAlpha;

  vec2 coverUv(vec2 uv, vec2 image) {
    float planeAspect = uPlane.x / max(uPlane.y, 1.0);
    float imageAspect = image.x / max(image.y, 1.0);
    vec2 ratio = vec2(
      min(planeAspect / imageAspect, 1.0),
      min(imageAspect / planeAspect, 1.0)
    );
    return uv * ratio + (1.0 - ratio) * 0.5;
  }

  void main() {
    vec2 uv = vUv;
    vec2 dir = uv - uHoverUv;
    float ripple = smoothstep(0.62, 0.0, length(dir));
    uv += dir * ripple * uHover * 0.18;
    uv.y += sin(uv.x * 16.0 + uTime * 1.6) * uVelocity * 0.02;
    vec2 a = coverUv(uv, uImageA);
    vec2 b = coverUv(uv, uImageB);
    float shift = uVelocity * 0.028 + uHover * 0.006;
    float r = mix(texture2D(uMapA, a + vec2(shift, 0.0)).r, texture2D(uMapB, b + vec2(shift, 0.0)).r, uMix);
    float g = mix(texture2D(uMapA, a).g, texture2D(uMapB, b).g, uMix);
    float bl = mix(texture2D(uMapA, a - vec2(shift, 0.0)).b, texture2D(uMapB, b - vec2(shift, 0.0)).b, uMix);
    gl_FragColor = vec4(r, g, bl, uAlpha);
  }
`;

function imageSize(texture: THREE.Texture) {
  const image = texture.image as { width?: number; height?: number } | undefined;
  return new THREE.Vector2(image?.width || 1, image?.height || 1);
}

export function ApproachStage({ lines, lede, chapters, images }: ApproachStageProps) {
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const runRef = useRef<HTMLElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const [drawn, setDrawn] = useState(0);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const rootEl = root.current;
    const canvas = canvasRef.current;
    const run = runRef.current;
    const link = linkRef.current;
    if (!rootEl || !canvas || !run) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const chapterEls = Array.from(rootEl.querySelectorAll<HTMLElement>("[data-chapter]"));
    const fills = Array.from(rootEl.querySelectorAll<HTMLElement>("[data-progress-fill]"));
    const countEl = rootEl.querySelector<HTMLElement>("[data-count]");
    const paceEl = rootEl.querySelector<HTMLElement>("[data-pace]");
    const stageEl = rootEl.querySelector<HTMLElement>("[data-stage]");
    const shotEls = Array.from(rootEl.querySelectorAll<HTMLElement>("[data-shot]"));
    const progressRef = { current: 0 };
    let shown = 0;

    const trigger = ScrollTrigger.create({
      trigger: run,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const count = chapterEls.length;
        const pos = self.progress * Math.max(1, count - 1);
        chapterEls.forEach((el, index) => {
          const opacity = Math.max(0, 1 - Math.abs(pos - index) * 1.35);
          el.style.opacity = opacity.toFixed(3);
          el.style.transform = `translate3d(0, ${(index - pos) * 36}px, 0)`;
          el.setAttribute("aria-hidden", opacity > 0.5 ? "false" : "true");
        });
        const nearest = Math.max(0, Math.min(count - 1, Math.round(pos)));
        if (nearest !== shown && countEl) {
          shown = nearest;
          countEl.textContent = `${String(nearest + 1).padStart(2, "0")} / ${String(count).padStart(2, "0")}`;
        }
        fills.forEach((fill, index) => {
          const start = index / count;
          const end = (index + 1) / count;
          const amount = (self.progress - start) / (end - start);
          fill.style.transform = `scaleX(${Math.min(1, Math.max(0, amount))})`;
        });
      },
    });

    const closing = rootEl.querySelector<HTMLElement>("[data-closing]");
    const closingLines = closing ? Array.from(closing.querySelectorAll<HTMLElement>("[data-approach-line]")) : [];
    const closingTween =
      closing && closingLines.length
        ? gsap.fromTo(
            closingLines,
            { yPercent: 110 },
            {
              yPercent: 0,
              duration: 0.9,
              stagger: 0.08,
              ease: "power3.out",
              scrollTrigger: { trigger: closing, start: "top 78%", once: true },
            },
          )
        : null;

    const onLinkMove = (event: PointerEvent) => {
      if (!link) return;
      const box = link.getBoundingClientRect();
      const x = event.clientX - (box.left + box.width / 2);
      const y = event.clientY - (box.top + box.height / 2);
      const near = Math.hypot(x, y) < 140;
      gsap.to(link, { x: near ? x * 0.28 : 0, y: near ? y * 0.28 : 0, duration: 0.45, ease: "power3.out", overwrite: true });
    };
    window.addEventListener("pointermove", onLinkMove);

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: false,
        antialias: false,
        powerPreference: "high-performance",
      });
    } catch {
      setReady(true);
    }

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    if (!renderer) {
      return () => {
        window.clearTimeout(refresh);
        window.removeEventListener("pointermove", onLinkMove);
        trigger.kill();
        closingTween?.scrollTrigger?.kill();
        closingTween?.kill();
      };
    }

    const gl = renderer;
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.setClearColor(0xf3eee6, 1);
    gl.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(46, 1, 10, 5000);
    camera.position.z = 1200;

    const pointer = new THREE.Vector2(0.5, 0.5);
    const pointerTarget = new THREE.Vector2(0.5, 0.72);
    const fieldUniforms = {
      uPointer: { value: pointer },
      uVelocity: { value: 0 },
      uTime: { value: 0 },
    };
    const field = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.ShaderMaterial({
        vertexShader: FIELD_VERT,
        fragmentShader: FIELD_FRAG,
        uniforms: fieldUniforms,
        depthTest: false,
        depthWrite: false,
      }),
    );
    field.position.z = -900;
    field.renderOrder = 0;
    scene.add(field);

    const loader = new THREE.TextureLoader();
    let loaded = 0;
    const textures = images.map(
      (image) =>
        new Promise<THREE.Texture | null>((resolve) => {
          loader.load(
            image.src,
            (texture) => {
              texture.colorSpace = THREE.SRGBColorSpace;
              texture.minFilter = THREE.LinearFilter;
              texture.magFilter = THREE.LinearFilter;
              texture.generateMipmaps = false;
              loaded += 1;
              setDrawn(Math.round((loaded / images.length) * 100));
              resolve(texture);
            },
            undefined,
            () => resolve(null),
          );
        }),
    );

    const geometry = new THREE.PlaneGeometry(1, 1);
    const planes: {
      mesh: THREE.Mesh;
      el: HTMLElement;
      hover: number;
      stage: boolean;
    }[] = [];

    const makeMaterial = (texture: THREE.Texture) =>
      new THREE.ShaderMaterial({
        vertexShader: PLANE_VERT,
        fragmentShader: PLANE_FRAG,
        uniforms: {
          uMapA: { value: texture },
          uMapB: { value: texture },
          uMix: { value: 0 },
          uVelocity: { value: 0 },
          uHoverUv: { value: new THREE.Vector2(0.5, 0.5) },
          uHover: { value: 0 },
          uTime: { value: 0 },
          uPlane: { value: new THREE.Vector2(1, 1) },
          uImageA: { value: imageSize(texture) },
          uImageB: { value: imageSize(texture) },
          uAlpha: { value: 1 },
          uBend: { value: 0 },
        },
        transparent: true,
        depthWrite: false,
      });

    let alive = true;
    const clock = new THREE.Clock();
    let velocity = 0;
    let direction = 1;
    let lastY = window.scrollY;

    const viewSizeAt = (z: number) => {
      const dist = Math.max(1, camera.position.z - z);
      const heightAt = 2 * Math.tan((camera.fov * Math.PI) / 360) * dist;
      return { w: heightAt * camera.aspect, h: heightAt };
    };

    const resize = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      gl.setSize(width, height, false);
      camera.aspect = width / Math.max(height, 1);
      camera.updateProjectionMatrix();
      const cover = viewSizeAt(field.position.z);
      field.scale.set(cover.w, cover.h, 1);
    };

    const place = (mesh: THREE.Mesh, el: HTMLElement, z = 0) => {
      const rect = el.getBoundingClientRect();
      const material = mesh.material as THREE.ShaderMaterial;
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (rect.width < 2 || rect.height < 2 || rect.bottom < -120 || rect.top > height + 120) {
        mesh.visible = false;
        return rect;
      }
      mesh.visible = true;
      const view = viewSizeAt(0);
      const x = ((rect.left + rect.width / 2 - width / 2) / width) * view.w;
      const y = (-(rect.top + rect.height / 2 - height / 2) / height) * view.h;
      mesh.position.set(x, y, z);
      mesh.scale.set((rect.width / width) * view.w, (rect.height / height) * view.h, 1);
      material.uniforms.uPlane.value.set(rect.width, rect.height);
      return rect;
    };

    const onPointer = (event: PointerEvent) => {
      pointerTarget.set(event.clientX / window.innerWidth, 1 - event.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", onPointer);
    window.addEventListener("resize", resize);
    resize();

    void Promise.all(textures).then((maps) => {
      if (!alive) {
        maps.forEach((texture) => texture?.dispose());
        return;
      }
      const readyMaps = maps.filter((texture): texture is THREE.Texture => texture !== null);
      if (!readyMaps.length || !stageEl) {
        setReady(true);
        return;
      }

      readyMaps.forEach((texture, index) => {
        const mesh = new THREE.Mesh(geometry, makeMaterial(texture));
        mesh.userData.index = index;
        mesh.renderOrder = index + 1;
        scene.add(mesh);
        planes.push({ mesh, el: stageEl, hover: 0, stage: true });
      });

      shotEls.forEach((el, index) => {
        const texture = readyMaps[index % readyMaps.length];
        const mesh = new THREE.Mesh(geometry, makeMaterial(texture));
        mesh.renderOrder = 2;
        scene.add(mesh);
        planes.push({ mesh, el, hover: 0, stage: false });
      });

      rootEl.classList.add("is-webgl");
      setDrawn(100);
      setReady(true);
    });

    const failSafe = window.setTimeout(() => setReady(true), 4000);

    const render = () => {
      const delta = window.scrollY - lastY;
      lastY = window.scrollY;
      if (Math.abs(delta) > 0.4) direction = Math.sign(delta);
      const lenisSpeed = Math.abs(getLenis()?.velocity ?? 0);
      const target = Math.min(1, Math.max(Math.abs(delta) / 28, lenisSpeed / 1200));
      velocity += (target - velocity) * 0.14;
      if (paceEl) paceEl.style.transform = `scaleX(${0.08 + velocity * 0.92})`;

      pointer.lerp(pointerTarget, 0.08);
      const time = clock.getElapsedTime();
      fieldUniforms.uTime.value = time;
      fieldUniforms.uVelocity.value = velocity;

      const stagePlanes = planes.filter((plane) => plane.stage);
      const count = Math.max(1, stagePlanes.length);
      const pos = progressRef.current * Math.max(1, count - 1);
      const narrow = window.innerWidth < 1024;

      for (const plane of planes) {
        const material = plane.mesh.material as THREE.ShaderMaterial;
        material.uniforms.uTime.value = time;
        material.uniforms.uVelocity.value = velocity;
        material.uniforms.uBend.value = velocity * direction * (plane.stage ? 70 : 36);

        if (plane.stage) {
          const index = plane.mesh.userData.index as number;
          const offset = index - pos;
          const depth = THREE.MathUtils.clamp(-offset * (narrow ? 180 : 300), -360, 240);
          const alpha = THREE.MathUtils.clamp(1 - Math.abs(offset) * 1.7, 0, 1);
          const rect = place(plane.mesh, plane.el, depth);
          if (alpha < 0.03) plane.mesh.visible = false;
          plane.mesh.renderOrder = 20 + depth;
          plane.mesh.rotation.x = THREE.MathUtils.clamp(offset * -0.46 + velocity * direction * 0.32, -0.55, 0.55);
          plane.mesh.rotation.y = THREE.MathUtils.clamp((pointer.x - 0.5) * 0.28, -0.24, 0.24);
          material.uniforms.uAlpha.value = alpha;
          const inside =
            rect.width > 2 &&
            pointerTarget.x * window.innerWidth >= rect.left &&
            pointerTarget.x * window.innerWidth <= rect.right &&
            (1 - pointerTarget.y) * window.innerHeight >= rect.top &&
            (1 - pointerTarget.y) * window.innerHeight <= rect.bottom;
          plane.hover += ((inside ? 1 : 0) - plane.hover) * 0.1;
          material.uniforms.uHover.value = Math.max(plane.hover, alpha > 0.4 ? 0.35 : 0);
          material.uniforms.uHoverUv.value.set(
            (pointerTarget.x * window.innerWidth - rect.left) / Math.max(rect.width, 1),
            1 - ((1 - pointerTarget.y) * window.innerHeight - rect.top) / Math.max(rect.height, 1),
          );
          continue;
        }

        const rect = place(plane.mesh, plane.el, 0);
        if (!plane.mesh.visible) continue;
        const center = (rect.top + rect.height / 2) / Math.max(window.innerHeight, 1);
        const depth = (center - 0.5) * -160;
        place(plane.mesh, plane.el, depth);
        plane.mesh.renderOrder = 40 + depth;
        plane.mesh.rotation.x = THREE.MathUtils.clamp((center - 0.5) * 0.36 + velocity * direction * 0.2, -0.4, 0.4);
        const inside =
          rect.width > 2 &&
          pointerTarget.x * window.innerWidth >= rect.left &&
          pointerTarget.x * window.innerWidth <= rect.right &&
          (1 - pointerTarget.y) * window.innerHeight >= rect.top &&
          (1 - pointerTarget.y) * window.innerHeight <= rect.bottom;
        plane.hover += ((inside ? 1 : 0) - plane.hover) * 0.1;
        plane.mesh.rotation.y = THREE.MathUtils.clamp((pointer.x - 0.5) * 0.22 * plane.hover, -0.2, 0.2);
        material.uniforms.uHover.value = plane.hover;
        material.uniforms.uAlpha.value = 1;
        material.uniforms.uHoverUv.value.set(
          (pointerTarget.x * window.innerWidth - rect.left) / Math.max(rect.width, 1),
          1 - ((1 - pointerTarget.y) * window.innerHeight - rect.top) / Math.max(rect.height, 1),
        );
      }

      gl.render(scene, camera);
    };

    const tick = () => {
      render();
    };
    gsap.ticker.add(tick);

    return () => {
      alive = false;
      window.clearTimeout(refresh);
      window.clearTimeout(failSafe);
      window.removeEventListener("pointermove", onLinkMove);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("resize", resize);
      gsap.ticker.remove(tick);
      trigger.kill();
      closingTween?.scrollTrigger?.kill();
      closingTween?.kill();
      geometry.dispose();
      field.geometry.dispose();
      (field.material as THREE.ShaderMaterial).dispose();
      planes.forEach((plane) => (plane.mesh.material as THREE.ShaderMaterial).dispose());
      scene.traverse((object) => {
        const mesh = object as THREE.Mesh;
        const material = mesh.material as THREE.ShaderMaterial | undefined;
        const texture = material?.uniforms?.uMapA?.value as THREE.Texture | undefined;
        texture?.dispose();
      });
      gl.dispose();
    };
  }, [images]);

  function goTo(index: number) {
    const run = runRef.current;
    if (!run) return;
    const start = run.getBoundingClientRect().top + window.scrollY;
    const distance = run.offsetHeight - window.innerHeight;
    const target = start + distance * (index / Math.max(1, chapters.length - 1));
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(target, { duration: 1.15 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  }

  return (
    <div ref={root}>
      <canvas ref={canvasRef} className="approach-canvas pointer-events-none fixed inset-0 z-0" aria-hidden="true" />
      <div className={`approach-loader ${ready ? "is-done" : ""}`} aria-hidden={ready}>
        <div className="frame flex w-full items-end justify-between pb-10">
          <p className="eyebrow">Drawing the rooms</p>
          <p className="font-serif text-7xl leading-none tracking-[-0.04em] md:text-8xl">{String(drawn).padStart(2, "0")}</p>
        </div>
      </div>

      <div className="relative z-10">
        <header className="frame grid min-h-[calc(100svh-var(--nav-h))] content-end gap-12 pb-10 pt-8 lg:grid-cols-12 lg:pb-12">
          <div className="lg:col-span-8">
            <p className="eyebrow">Method · New Delhi</p>
            <h1 className="mt-5 font-serif text-[clamp(3.4rem,8vw,7.4rem)] leading-[0.88] tracking-[-0.045em]">
              {lines.map((line) => (
                <span key={line} className="block overflow-hidden">
                  <span className="block" data-reveal="line">
                    {line}
                  </span>
                </span>
              ))}
            </h1>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-muted">{lede}</p>
            <div className="mt-10 h-px w-40 origin-left bg-ink" data-pace aria-hidden="true" />
          </div>
          <ol className="border-t border-line lg:col-span-3 lg:col-start-10 lg:border-t-0 lg:border-l lg:pl-6">
            {chapters.map((chapter, index) => (
              <li key={chapter.title} className="border-b border-line">
                <button
                  type="button"
                  onClick={() => goTo(index)}
                  className="flex w-full items-baseline justify-between py-4 text-left"
                >
                  <span className="font-serif text-3xl tracking-[-0.03em]">{chapter.title}</span>
                  <span className="text-[11px] tracking-[0.18em] text-stone">0{index + 1}</span>
                </button>
              </li>
            ))}
          </ol>
        </header>

        <section ref={runRef} className="approach-run" id="method">
          <div className="approach-sticky frame grid content-center gap-8 lg:grid-cols-12">
            <div className="relative min-h-64 lg:col-span-5 lg:min-h-[70vh]">
              {chapters.map((chapter, index) => (
                <article
                  key={chapter.title}
                  data-chapter
                  className="approach-chapter flex flex-col justify-center"
                  style={{ opacity: index === 0 ? 1 : 0 }}
                >
                  <p className="eyebrow">0{index + 1}</p>
                  <h2 className="mt-3 font-serif text-[clamp(2.8rem,5vw,4.6rem)] leading-[0.92] tracking-[-0.04em]">
                    {chapter.title}
                  </h2>
                  <div className="mt-6 max-w-md space-y-4 leading-relaxed text-muted">
                    {chapter.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <div data-stage className="relative h-[42vh] overflow-hidden bg-paper-deep lg:h-[68vh]">
                {images[0] ? (
                  <Image
                    src={images[0].src}
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 1024px) 88vw, 46vw"
                    className="object-cover"
                  />
                ) : null}
              </div>
              <div className="approach-progress mt-4 flex items-center gap-4">
                <p data-count className="text-[11px] tracking-[0.18em] text-stone">
                  01 / 0{chapters.length}
                </p>
                <div className="flex flex-1 gap-2" aria-hidden="true">
                  {chapters.map((chapter) => (
                    <span key={chapter.title} className="h-px flex-1 bg-line">
                      <span data-progress-fill className="block h-px origin-left bg-ink" style={{ transform: "scaleX(0)" }} />
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="frame pb-8 pt-24 md:pt-32">
          <div className="grid items-end gap-6 border-b border-line pb-6 lg:grid-cols-12">
            <p className="eyebrow lg:col-span-3">From the work</p>
            <p className="max-w-md text-muted lg:col-span-5">
              The same rooms, held open. Move across a photograph and the surface gives. Scroll quickly and the colour shifts.
            </p>
          </div>
          <div className="mt-12 grid gap-x-6 gap-y-14 lg:grid-cols-12">
            {images.map((image, index) => (
              <figure key={image.src} className={PLACEMENTS[index] ?? "lg:col-span-6"}>
                <div data-shot className={`relative overflow-hidden bg-paper-deep ${ASPECTS[index] ?? "aspect-[4/5]"}`}>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="(max-width: 1024px) 88vw, 46vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="pt-3 text-sm text-muted">{image.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section data-closing className="frame grid items-end gap-10 py-24 md:py-36 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="eyebrow">Next</p>
            <h2 className="mt-4 font-serif text-[clamp(3rem,7vw,6.4rem)] leading-[0.9] tracking-[-0.045em]">
              <span className="block overflow-hidden">
                <span className="block" data-approach-line>
                  Write with the
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="block" data-approach-line>
                  rooms you have.
                </span>
              </span>
            </h2>
          </div>
          <div className="lg:col-span-3 lg:col-start-10">
            <Link ref={linkRef} href="/contact" className="link-quiet inline-block font-serif text-3xl tracking-[-0.03em]">
              Begin a conversation
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
