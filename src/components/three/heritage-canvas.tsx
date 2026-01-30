"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import * as THREE from "three";

type Props = {
  seed?: number;
  className?: string;
  style?: CSSProperties;
};

function mulberry32(a: number) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildHeritageSilhouette(seed: number) {
  const r = mulberry32(seed);
  const group = new THREE.Group();

  // Основание
  const baseW = 5 + r() * 2;
  const baseD = 2 + r() * 1.2;
  const baseH = 0.55 + r() * 0.25;
  const base = new THREE.Mesh(new THREE.BoxGeometry(baseW, baseH, baseD));
  base.position.y = baseH / 2;
  group.add(base);

  // Центральный объём
  const bodyW = baseW * (0.62 + r() * 0.08);
  const bodyD = baseD * (0.7 + r() * 0.15);
  const bodyH = 1.3 + r() * 0.7;
  const body = new THREE.Mesh(new THREE.BoxGeometry(bodyW, bodyH, bodyD));
  body.position.y = baseH + bodyH / 2;
  group.add(body);

  // Колоннада/ризалит (несколько тонких стоек)
  const cols = 10 + Math.floor(r() * 6);
  const colW = 0.08 + r() * 0.05;
  const colH = bodyH * 0.75;
  const colD = colW;
  const colGeom = new THREE.BoxGeometry(colW, colH, colD);
  for (let i = 0; i < cols; i++) {
    const col = new THREE.Mesh(colGeom);
    const t = cols <= 1 ? 0 : i / (cols - 1);
    col.position.set(
      -bodyW / 2 + t * bodyW,
      baseH + colH / 2,
      bodyD / 2 + 0.02
    );
    group.add(col);
  }

  // Фронтон
  const roofH = 0.35 + r() * 0.25;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(bodyW * 0.55, roofH, 4));
  roof.rotation.y = Math.PI / 4;
  roof.position.y = baseH + bodyH + roofH / 2;
  group.add(roof);

  // Купол или башня (зависит от seed)
  const variant = seed % 3;
  if (variant === 0) {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.65 + r() * 0.25, 22, 18));
    dome.position.set(0, baseH + bodyH + 0.6, 0);
    group.add(dome);
    const spire = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.06, 0.8, 12));
    spire.position.set(0, baseH + bodyH + 1.25, 0);
    group.add(spire);
  } else if (variant === 1) {
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 1.6, 14));
    tower.position.set(bodyW * 0.28, baseH + bodyH + 0.8, -0.1);
    group.add(tower);
    const cap = new THREE.Mesh(new THREE.ConeGeometry(0.45, 0.7, 16));
    cap.position.set(bodyW * 0.28, baseH + bodyH + 1.75, -0.1);
    group.add(cap);
  } else {
    const domes = 3;
    for (let i = 0; i < domes; i++) {
      const d = new THREE.Mesh(new THREE.SphereGeometry(0.35 + r() * 0.12, 18, 14));
      d.position.set((-0.6 + i * 0.6) * (1.0 + r() * 0.2), baseH + bodyH + 0.45, 0.05);
      group.add(d);
    }
  }

  // Лёгкая асимметрия крыльев
  const wingW = baseW * (0.28 + r() * 0.1);
  const wingH = baseH + bodyH * (0.55 + r() * 0.2);
  const wingD = baseD * (0.5 + r() * 0.2);
  const wingGeom = new THREE.BoxGeometry(wingW, wingH, wingD);
  const left = new THREE.Mesh(wingGeom);
  left.position.set(-baseW / 2 + wingW / 2, wingH / 2, -0.1);
  const right = new THREE.Mesh(wingGeom);
  right.position.set(baseW / 2 - wingW / 2, wingH / 2, -0.1);
  group.add(left, right);

  // Центрируем группу
  const box = new THREE.Box3().setFromObject(group);
  const c = box.getCenter(new THREE.Vector3());
  group.position.sub(c);

  return group;
}

export function HeritageCanvas({ seed = 11, className, style }: Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 1.2, 8.2);

    const ambient = new THREE.AmbientLight(0xffffff, 0.55);
    const key = new THREE.DirectionalLight(0xffffff, 0.85);
    key.position.set(3, 6, 4);
    const rim = new THREE.DirectionalLight(0xffffff, 0.35);
    rim.position.set(-5, 2, -4);
    scene.add(ambient, key, rim);

    const group = buildHeritageSilhouette(seed);
    const material = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.1,
      roughness: 0.4,
      transparent: true,
      opacity: 0.85,
      wireframe: true,
    });

    group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.material = material;
      }
    });

    scene.add(group);

    let raf = 0;
    const clock = new THREE.Clock();

    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.floor(width));
      const h = Math.max(1, Math.floor(height));
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    const onMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      const y = (e.clientY - rect.top) / rect.height;
      group.rotation.y = (x - 0.5) * 0.9;
      group.rotation.x = (y - 0.5) * 0.25;
    };

    const animate = () => {
      const t = clock.getElapsedTime();
      group.position.y = Math.sin(t * 0.8) * 0.05;
      group.rotation.z = Math.sin(t * 0.3) * 0.04;
      renderer.render(scene, camera);
      raf = requestAnimationFrame(animate);
    };

    resize();
    window.addEventListener("resize", resize);
    canvas.addEventListener("mousemove", onMouseMove);
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("mousemove", onMouseMove);
      renderer.dispose();
      scene.clear();
    };
  }, [seed]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={style}
      aria-hidden="true"
    />
  );
}
