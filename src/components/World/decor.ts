// Đồ trang trí tự vẽ bằng khối cơ bản: nhà nấm, cửa nhà bánh, khinh khí cầu, cầu vồng, đèn đường, dây cờ.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Vec3, ball, part, vertexColorMaterial } from './characters';

const merged = (parts: THREE.BufferGeometry[]) => mergeGeometries(parts);

function toMesh(parts: THREE.BufferGeometry[]) {
  const mesh = new THREE.Mesh(merged(parts), vertexColorMaterial);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/** Cửa vòm quay về +Z, chân cửa ở gốc toạ độ. */
function doorParts(color: string, size = 1): THREE.BufferGeometry[] {
  const arch = (half: number, height: number, depth: number) => {
    const shape = new THREE.Shape();
    shape.moveTo(-half, 0);
    shape.lineTo(-half, height);
    shape.absarc(0, height, half, Math.PI, 0, true);
    shape.lineTo(half, 0);
    return new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, curveSegments: 14 });
  };
  const s: Vec3 = [size, size, size];
  return [
    part(arch(0.56, 0.95, 0.3), '#fffaf2', [0, 0, -0.12 * size], s),
    part(arch(0.42, 0.95, 0.36), color, [0, 0, -0.12 * size], s),
    ball('#ffd76a', [0.24 * size, 0.75 * size, 0.27 * size], 0.07 * size),
    ball('#c9efff', [0, 1.05 * size, 0.23 * size], [0.19 * size, 0.19 * size, 0.05 * size]),
  ];
}

function windowParts(size = 1): THREE.BufferGeometry[] {
  return [
    part(new THREE.CylinderGeometry(0.42, 0.42, 0.2, 22), '#fffaf2', [0, 0, 0], [size, size, size], [Math.PI / 2, 0, 0]),
    part(new THREE.CylinderGeometry(0.32, 0.32, 0.26, 22), '#a8e3ff', [0, 0, 0], [size, size, size], [Math.PI / 2, 0, 0]),
    part(new THREE.BoxGeometry(0.07, 0.64, 0.05), '#fffaf2', [0, 0, 0.13 * size], [size, size, size]),
    part(new THREE.BoxGeometry(0.64, 0.07, 0.05), '#fffaf2', [0, 0, 0.13 * size], [size, size, size]),
  ];
}

export function createMushroomHouse(cap: string, stem: string) {
  const parts = [
    part(
      new THREE.LatheGeometry([[0, 0], [1.75, 0], [1.6, 0.6], [1.3, 1.7], [1.25, 2.6], [0, 2.7]].map(([x, y]) => new THREE.Vector2(x, y)), 28),
      stem, [0, 0, 0]
    ),
    part(new THREE.SphereGeometry(2.75, 32, 14, 0, Math.PI * 2, 0, Math.PI / 2), cap, [0, 2.35, 0], [1, 0.86, 1]),
    part(new THREE.CylinderGeometry(2.75, 1.3, 0.35, 32), '#fff3e6', [0, 2.2, 0]),
    // Ống khói
    part(new THREE.CylinderGeometry(0.28, 0.32, 1.2, 14), '#fffaf2', [1.35, 4.25, -0.5]),
    part(new THREE.CylinderGeometry(0.38, 0.38, 0.2, 14), cap, [1.35, 4.85, -0.5]),
  ];
  // Chấm trắng trên mũ nấm
  const dots: [number, number, number][] = [[0.2, 0.5, 0.52], [1.25, 0.75, 0.4], [-1, 0.8, 0.46], [2.3, 0.6, 0.45], [3.5, 0.8, 0.5], [-2.1, 0.55, 0.42], [0.5, 1.15, 0.32], [-0.45, 1.2, 0.28]];
  for (const [around, down, radius] of dots) {
    const n = new THREE.Vector3(Math.sin(around) * Math.sin(down), Math.cos(down), Math.cos(around) * Math.sin(down));
    const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
    const e = new THREE.Euler().setFromQuaternion(q);
    parts.push(ball('#ffffff', [n.x * 2.72, 2.35 + n.y * 2.34, n.z * 2.72], [radius, radius, 0.12], [e.x, e.y, e.z]));
  }
  const place = (list: THREE.BufferGeometry[], x: number, y: number, z: number, turn = 0) =>
    list.forEach((g) => parts.push(g.rotateY(turn).translate(x, y, z)));
  place(doorParts(cap, 1.15), 0, 0, 1.6);
  place(windowParts(0.8), 1.05, 1.55, 0.98, 0.8);
  place(windowParts(0.8), -1.05, 1.55, 0.98, -0.8);
  return toMesh(parts);
}

/** Gắn cửa và cửa sổ lên mặt trước của món ăn khổng lồ để thành ngôi nhà. Mô hình phải quay về +Z. */
export function addFoodHouseFront(model: THREE.Object3D, height: number, halfWidth: number) {
  model.updateMatrixWorld(true);
  const ray = new THREE.Raycaster();
  const surface = (x: number, y: number) => {
    ray.set(new THREE.Vector3(x, y, 20), new THREE.Vector3(0, 0, -1));
    return ray.intersectObject(model, true)[0];
  };
  const parts: THREE.BufferGeometry[] = [];
  // Lấy điểm nhô ra nhất trong khoảng cao của cửa để cửa không chìm vào mặt cong
  const doorZ = Math.max(...[0.15, 0.6, 1.1, 1.5].map((y) => surface(0, y)?.point.z ?? -Infinity));
  if (Number.isFinite(doorZ)) parts.push(...doorParts('#ff7fa6', 1.1).map((g) => g.translate(0, 0, doorZ)));
  const y = Math.min(height * 0.56, 2.9);
  for (const x of [-halfWidth * 0.52, halfWidth * 0.52]) {
    const hit = surface(x, y);
    if (!hit) continue;
    const normal = hit.face!.normal.clone().transformDirection(hit.object.matrixWorld);
    parts.push(...windowParts(0.95).map((g) => g.rotateY(Math.atan2(normal.x, Math.max(normal.z, 0.3))).translate(hit.point.x, hit.point.y, hit.point.z)));
  }
  return parts.length ? toMesh(parts) : null;
}

export function createBalloon(a: string, b: string) {
  const parts: THREE.BufferGeometry[] = [];
  const slices = 10;
  for (let i = 0; i < slices; i++) {
    parts.push(part(new THREE.SphereGeometry(3, 5, 18, (i / slices) * Math.PI * 2, (Math.PI * 2) / slices), i % 2 ? a : b, [0, 0, 0], [1, 1.12, 1]));
  }
  parts.push(
    part(new THREE.CylinderGeometry(1.5, 0.75, 1.3, 20, 1, true), a, [0, -3.3, 0]),
    part(new THREE.CylinderGeometry(0.75, 0.6, 0.9, 16), '#d9a066', [0, -5.2, 0]),
    part(new THREE.TorusGeometry(0.75, 0.12, 8, 20), '#fff3e0', [0, -4.75, 0], [1, 1, 1], [Math.PI / 2, 0, 0])
  );
  for (const [x, z] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
    parts.push(part(new THREE.CylinderGeometry(0.04, 0.04, 1.2, 5), '#b98a5a', [x * 0.5, -4.2, z * 0.5]));
  }
  return new THREE.Mesh(merged(parts), vertexColorMaterial);
}

export function createRainbow() {
  const colors = ['#ff9aa8', '#ffc38a', '#fff0a0', '#b4ecb0', '#a4dcff', '#cdb8ff'];
  const geometry = merged(colors.map((c, i) => part(new THREE.TorusGeometry(62 - i * 2.2, 1.15, 8, 70, Math.PI), c, [0, 0, 0])));
  return new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.72, fog: false, depthWrite: false }));
}

export function lampGeometry() {
  return merged([
    part(new THREE.CylinderGeometry(0.24, 0.32, 0.3, 14), '#fff6ee', [0, 0.15, 0]),
    part(new THREE.CylinderGeometry(0.075, 0.095, 3, 10), '#fff6ee', [0, 1.7, 0]),
    ball('#fff6ee', [0, 3.2, 0], [0.2, 0.1, 0.2]),
    ball('#ffe48f', [0, 3.52, 0], 0.34),
    ball('#ff9fbd', [0, 3.86, 0], [0.24, 0.13, 0.24]),
  ]);
}

/** Cây kẹo mút cho Phố Bánh Kẹo. */
export function lollipopGeometry(a: string, b: string) {
  return merged([
    part(new THREE.CylinderGeometry(0.1, 0.1, 2.6, 10), '#ffffff', [0, 1.3, 0]),
    part(new THREE.CylinderGeometry(0.95, 0.95, 0.34, 30), a, [0, 3.1, 0], [1, 1, 1], [Math.PI / 2, 0, 0]),
    part(new THREE.TorusGeometry(0.62, 0.13, 8, 26), b, [0, 3.1, 0.15]),
    part(new THREE.TorusGeometry(0.62, 0.13, 8, 26), b, [0, 3.1, -0.15]),
    ball(b, [0, 3.1, 0], [0.24, 0.24, 0.27]),
  ]);
}

/** Cụm pha lê cho Phố Kỳ Diệu. */
export function crystalGeometry(a: string, b: string) {
  const gem = new THREE.CylinderGeometry(0.3, 0.42, 1.5, 6);
  const tip = new THREE.ConeGeometry(0.3, 0.55, 6);
  const crystal = (color: string, x: number, z: number, size: number, lean: number) => [
    part(gem, color, [x, 0.7 * size, z], [size, size, size], [0, 0, lean]),
    part(tip, '#ffffff', [x - Math.sin(lean) * 1.02 * size, 0.7 * size + Math.cos(lean) * 1.02 * size, z], [size, size, size], [0, 0, lean]),
  ];
  return merged([...crystal(a, 0, 0, 1.15, 0), ...crystal(b, 0.55, 0.15, 0.75, -0.35), ...crystal(b, -0.5, 0.2, 0.62, 0.4)]);
}

/** Dây cờ tam giác bắc ngang đường, gồm cả hai cột; đường chạy dọc trục Z. */
export function createBunting(halfWidth: number, colors: string[]) {
  const parts: THREE.BufferGeometry[] = [];
  const top = 6.9; // cao hơn tia nhìn từ camera tới nhân vật nên không che mặt bé
  const count = 11;
  const heightAt = (u: number) => top - 0.9 * (1 - u * u);
  const flag = new THREE.CylinderGeometry(0.34, 0.34, 0.05, 3).rotateX(Math.PI / 2);
  for (const side of [-1, 1]) {
    parts.push(
      part(new THREE.CylinderGeometry(0.1, 0.13, top + 0.2, 10), '#fff6ee', [side * halfWidth, top / 2, 0]),
      ball(colors[0], [side * halfWidth, top + 0.3, 0], 0.24)
    );
  }
  const rope = new THREE.CatmullRomCurve3(Array.from({ length: 13 }, (_, i) => {
    const u = (i / 12) * 2 - 1;
    return new THREE.Vector3(u * halfWidth, heightAt(u), 0);
  }));
  parts.push(part(new THREE.TubeGeometry(rope, 24, 0.035, 5), '#ffffff', [0, 0, 0]));
  for (let i = 0; i < count; i++) {
    const u = ((i + 0.5) / count) * 2 - 1;
    parts.push(part(flag, colors[i % colors.length], [u * halfWidth, heightAt(u) - 0.3, 0], [1, 1.25, 1]));
  }
  return toMesh(parts);
}
