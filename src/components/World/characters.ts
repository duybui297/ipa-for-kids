// Nhân vật tự vẽ bằng khối tròn: mỗi nhân vật được gộp thành vài mesh tô màu theo đỉnh để nhẹ máy.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { WorldLook } from '../../types/world';

export type Vec3 = [number, number, number];
export const SKIN = '#ffe0cc';
const INK = '#4a3440';
export const BLUSH = '#ffb0b8';

const sphere = new THREE.SphereGeometry(1, 20, 14);
/** Bản ít mặt cho chi tiết nhỏ (mắt, nơ, chân...), nhìn không khác mà nhẹ máy hơn nhiều. */
const smallSphere = new THREE.SphereGeometry(1, 10, 7);

export function part(geometry: THREE.BufferGeometry, color: string, position: Vec3, scale: Vec3 = [1, 1, 1], rotation: Vec3 = [0, 0, 0]) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
  g.applyMatrix4(
    new THREE.Matrix4().compose(
      new THREE.Vector3(...position),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...rotation)),
      new THREE.Vector3(...scale)
    )
  );
  const c = new THREE.Color(color);
  const count = g.attributes.position.count;
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) c.toArray(colors, i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.deleteAttribute('uv');
  return g;
}

export const ball = (color: string, position: Vec3, scale: Vec3 | number, rotation?: Vec3) =>
  part(
    (typeof scale === 'number' ? scale : Math.max(...scale)) < 0.24 ? smallSphere : sphere,
    color, position, typeof scale === 'number' ? [scale, scale, scale] : scale, rotation
  );

export const vertexColorMaterial = new THREE.MeshLambertMaterial({ vertexColors: true });

export function toMesh(parts: THREE.BufferGeometry[]) {
  const mesh = new THREE.Mesh(mergeGeometries(parts), vertexColorMaterial);
  mesh.castShadow = true;
  return mesh;
}

export function face(y: number, z: number, spread: number, size: number) {
  const parts: THREE.BufferGeometry[] = [];
  for (const side of [-1, 1]) {
    parts.push(
      ball(INK, [side * spread, y, z], [size * 0.72, size, size * 0.4]),
      ball('#ffffff', [side * spread + size * 0.22, y + size * 0.36, z + size * 0.32], size * 0.28),
      ball('#ffffff', [side * spread - size * 0.22, y - size * 0.4, z + size * 0.32], size * 0.14),
      ball(BLUSH, [side * spread * 1.62, y - size * 1.25, z - size * 0.62], [size * 0.85, size * 0.5, size * 0.4], [0, side * 0.5, 0])
    );
  }
  return parts;
}

export function bow(color: string, position: Vec3, size: number) {
  const [x, y, z] = position;
  return [
    ball(color, [x - size * 0.8, y, z], [size * 0.8, size * 0.6, size * 0.35], [0, 0, -0.35]),
    ball(color, [x + size * 0.8, y, z], [size * 0.8, size * 0.6, size * 0.35], [0, 0, 0.35]),
    ball('#ffffff', [x, y, z + size * 0.15], size * 0.3),
  ];
}

function hair({ hairStyle, hairColor, dressColor }: WorldLook) {
  const parts = [
    ball(hairColor, [0, 1.62, -0.1], [0.62, 0.58, 0.57]),
    // Mái
    ball(hairColor, [-0.2, 1.9, 0.33], [0.3, 0.15, 0.2], [0.5, 0, 0.35]),
    ball(hairColor, [0.2, 1.9, 0.33], [0.3, 0.15, 0.2], [0.5, 0, -0.35]),
    ball(hairColor, [0, 1.94, 0.34], [0.2, 0.13, 0.18], [0.5, 0, 0]),
    // Tóc mai
    ball(hairColor, [-0.55, 1.48, 0.12], [0.1, 0.3, 0.15]),
    ball(hairColor, [0.55, 1.48, 0.12], [0.1, 0.3, 0.15]),
  ];
  if (hairStyle === 'pigtails') {
    for (const side of [-1, 1]) {
      parts.push(
        ball(hairColor, [side * 0.8, 1.5, -0.12], [0.22, 0.42, 0.22], [0, 0, side * 0.35]),
        ball(hairColor, [side * 0.92, 1.2, -0.12], [0.13, 0.22, 0.13], [0, 0, side * 0.1]),
        ...bow(dressColor, [side * 0.64, 1.86, -0.02], 0.13)
      );
    }
  } else if (hairStyle === 'bun') {
    for (const side of [-1, 1]) parts.push(ball(hairColor, [side * 0.42, 2.18, -0.08], 0.25));
    parts.push(...bow(dressColor, [0, 2.17, 0.2], 0.15));
  } else {
    parts.push(
      ball(hairColor, [0, 1.15, -0.34], [0.55, 0.72, 0.28]),
      ...bow(dressColor, [0.36, 2.06, 0.18], 0.16)
    );
  }
  return parts;
}

export interface Girl {
  root: THREE.Group;
  /** Cập nhật dáng đi; `speed` 0–1. */
  animate: (time: number, speed: number, airborne: boolean) => void;
  /** Reo mừng một lần (chỉ mô hình có xương mới có). */
  cheer?: () => void;
  dispose: () => void;
}

/** Bản vẽ hoàn toàn bằng code, dùng khi không tải được mô hình `character/girl.glb`. */
export function createGirl(look: WorldLook): Girl {
  const root = new THREE.Group();
  const body = new THREE.Group();
  root.add(body);

  const white = '#fffaf5';
  const torso = toMesh([
    part(new THREE.CylinderGeometry(0.2, 0.5, 0.62, 24), look.dressColor, [0, 0.72, 0]),
    part(new THREE.TorusGeometry(0.48, 0.055, 8, 28), white, [0, 0.43, 0], [1, 1, 1], [Math.PI / 2, 0, 0]),
    ball(white, [0, 1.02, 0.02], [0.27, 0.08, 0.24]),
    ...bow('#ffd76a', [0, 0.95, 0.25], 0.07),
    // Ba lô
    ball('#ffe08a', [0, 0.82, -0.3], [0.25, 0.27, 0.17]),
    ball('#ffc65c', [0, 0.75, -0.44], [0.16, 0.12, 0.07]),
    // Đầu
    ball(SKIN, [0, 1.52, 0], [0.55, 0.5, 0.5]),
    ...face(1.48, 0.47, 0.2, 0.12),
    part(new THREE.TorusGeometry(0.055, 0.016, 6, 12, Math.PI), '#d9626f', [0, 1.33, 0.475], [1, 1, 1], [0, 0, Math.PI]),
    ...hair(look),
  ]);
  body.add(torso);

  const limb = (x: number, y: number, parts: THREE.BufferGeometry[]) => {
    const pivot = new THREE.Group();
    pivot.position.set(x, y, 0);
    pivot.add(toMesh(parts));
    body.add(pivot);
    return pivot;
  };
  const arm = (side: number) =>
    limb(side * 0.24, 0.96, [
      ball(look.dressColor, [side * 0.04, -0.03, 0], [0.13, 0.12, 0.12]),
      part(new THREE.CapsuleGeometry(0.07, 0.24, 4, 10), SKIN, [side * 0.12, -0.2, 0], [1, 1, 1], [0, 0, side * 0.4]),
      ball(SKIN, [side * 0.2, -0.38, 0], 0.085),
    ]);
  const leg = (side: number) =>
    limb(side * 0.16, 0.45, [
      part(new THREE.CapsuleGeometry(0.085, 0.16, 4, 10), SKIN, [0, -0.1, 0]),
      part(new THREE.CylinderGeometry(0.095, 0.095, 0.12, 12), white, [0, -0.24, 0]),
      ball(look.dressColor, [0, -0.36, 0.05], [0.12, 0.09, 0.17]),
    ]);
  const arms = [arm(-1), arm(1)];
  const legs = [leg(-1), leg(1)];

  return {
    root,
    animate: (time, speed, airborne) => {
      const swing = Math.sin(time * 11) * 0.75 * speed;
      legs[0].rotation.x = airborne ? 0.6 : swing;
      legs[1].rotation.x = airborne ? -0.4 : -swing;
      arms[0].rotation.x = airborne ? -2.4 : -swing;
      arms[1].rotation.x = airborne ? -2.4 : swing;
      const breathe = Math.sin(time * 2.4) * 0.012 * (1 - speed);
      body.position.y = Math.abs(Math.sin(time * 11)) * 0.09 * speed;
      body.rotation.z = Math.sin(time * 11) * 0.035 * speed;
      body.scale.set(1 - breathe, 1 + breathe, 1 - breathe);
    },
    dispose: () => root.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose()),
  };
}

export type AnimalKind = 'bunny' | 'cat' | 'bear';

export function createAnimalGeometry(kind: AnimalKind, fur: string, scarf: string) {
  const inner = '#ffc9d4';
  const parts = [
    ball(fur, [0, 0.38, 0], [0.34, 0.38, 0.3]),
    ball('#fffaf5', [0, 0.34, 0.13], [0.22, 0.26, 0.2]),
    ball(fur, [0, 0.98, 0], [0.45, 0.4, 0.4]),
    ball(scarf, [0, 0.66, 0.02], [0.31, 0.1, 0.29]),
    ball(scarf, [0.16, 0.5, 0.27], [0.07, 0.16, 0.05], [0, 0, 0.2]),
    ball('#fffaf5', [0, 0.87, 0.34], [0.15, 0.1, 0.09]),
    ball('#f07f8f', [0, 0.93, 0.42], [0.045, 0.032, 0.03]),
    ...face(1, 0.36, 0.18, 0.085),
    ball(fur, [-0.15, 0.06, 0.1], [0.12, 0.09, 0.17]),
    ball(fur, [0.15, 0.06, 0.1], [0.12, 0.09, 0.17]),
    ball(fur, [-0.32, 0.45, 0.08], [0.08, 0.17, 0.09], [0, 0, -0.5]),
    ball(fur, [0.32, 0.45, 0.08], [0.08, 0.17, 0.09], [0, 0, 0.5]),
  ];
  for (const side of [-1, 1]) {
    if (kind === 'bunny') {
      parts.push(
        ball(fur, [side * 0.18, 1.58, -0.02], [0.11, 0.34, 0.08], [0, 0, -side * 0.16]),
        ball(inner, [side * 0.18, 1.57, 0.045], [0.055, 0.24, 0.035], [0, 0, -side * 0.16])
      );
    } else if (kind === 'cat') {
      const ear = new THREE.ConeGeometry(0.17, 0.3, 14);
      parts.push(
        part(ear, fur, [side * 0.27, 1.38, 0], [1, 1, 0.6], [0, 0, -side * 0.35]),
        part(ear, inner, [side * 0.27, 1.36, 0.06], [0.55, 0.62, 0.4], [0, 0, -side * 0.35])
      );
    } else {
      parts.push(ball(fur, [side * 0.31, 1.3, 0], [0.15, 0.15, 0.1]), ball(inner, [side * 0.31, 1.3, 0.07], [0.085, 0.085, 0.05]));
    }
  }
  parts.push(kind === 'cat' ? ball(fur, [0.12, 0.42, -0.4], [0.07, 0.3, 0.07], [-0.5, 0, -0.3]) : ball('#fffaf5', [0, 0.3, -0.31], 0.11));
  return mergeGeometries(parts);
}
