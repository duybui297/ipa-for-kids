// Bé gái có xương và động tác thật: thân, tóc, động tác từ KayKit (CC0); khuôn mặt, nơ, kiểu tóc vẽ thêm bằng code.
import * as THREE from 'three';
import { clone } from 'three/examples/jsm/utils/SkeletonUtils.js';
import type { GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import type { WorldLook } from '../../types/world';
import { BLUSH, SKIN, ball, bow, face, part, toMesh, type Girl } from './characters';

/** Chiều cao gốc của mô hình là 1,5; phóng lên cho hợp với nhà cửa. */
const SCALE = 1.42;
/** Đầu to hơn một chút cho ra dáng em bé. */
const HEAD_SCALE = 1.14;
/** Độ cao của khớp đầu trong mô hình; mọi khối gắn vào đầu tính từ đây. */
const HEAD_Y = 1.241;
const TEXTURE_COLUMNS = 8;
const TEXTURE_ROWS = 4;
/** Ô màu của tóc trong bảng màu 8 × 4 của KayKit. */
const HAIR_CELL = 1;

/** Mỗi phần cơ thể dùng một ô trong bảng màu 8 × 4; vẽ lại bảng là đổi được màu váy, màu tóc. */
function palette({ hairColor, dressColor }: WorldLook) {
  const white = '#fffaf5';
  const shoes = `#${new THREE.Color(dressColor).lerp(new THREE.Color('#7a3b5e'), 0.25).getHexString()}`;
  const cells: Record<string, string> = {
    '0,0': SKIN, '7,2': SKIN, [`${HAIR_CELL},0`]: hairColor, '0,1': dressColor,
    '4,0': white, '7,1': white, '3,0': '#ffe08a', '5,0': '#ffc65c', '3,2': shoes,
  };
  const cell = 32;
  const canvas = document.createElement('canvas');
  canvas.width = TEXTURE_COLUMNS * cell;
  canvas.height = TEXTURE_ROWS * cell;
  const context = canvas.getContext('2d')!;
  for (const [key, color] of Object.entries(cells)) {
    const [column, row] = key.split(',').map(Number);
    // Đậm dần xuống dưới như bảng màu gốc để khối trông nổi hơn
    const gradient = context.createLinearGradient(0, row * cell, 0, (row + 1) * cell);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, `#${new THREE.Color(color).lerp(new THREE.Color('#8a3f6b'), 0.22).getHexString()}`);
    context.fillStyle = gradient;
    context.fillRect(column * cell, row * cell, cell, cell);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

/** Tóc gốc dài ngang vai; kiểu buộc thì thu phần đuôi tóc lên sát đầu. */
function tieUpHair(geometry: THREE.BufferGeometry) {
  const position = geometry.attributes.position;
  const uv = geometry.attributes.uv;
  for (let i = 0; i < position.count; i++) {
    const isHair = Math.floor(uv.getX(i) * TEXTURE_COLUMNS) === HAIR_CELL && Math.floor(uv.getY(i) * TEXTURE_ROWS) === 0;
    const drop = 1.52 - position.getY(i);
    if (!isHair || drop <= 0) continue;
    const tuck = 1 - drop * 0.45;
    position.setXYZ(i, position.getX(i) * tuck, 1.52 - drop * 0.35, position.getZ(i) * tuck);
  }
}

function headParts({ hairStyle, hairColor, dressColor }: WorldLook) {
  const parts = [
    ...face(1.56, 0.425, 0.185, 0.115),
    ball(BLUSH, [0, 1.485, 0.455], [0.03, 0.022, 0.02]),
    part(new THREE.TorusGeometry(0.055, 0.014, 6, 12, Math.PI), '#d9626f', [0, 1.425, 0.44], [1, 1, 1], [0, 0, Math.PI]),
  ];
  if (hairStyle === 'pigtails') {
    for (const side of [-1, 1]) {
      parts.push(
        ball(hairColor, [side * 0.72, 1.6, -0.12], [0.2, 0.3, 0.2], [0, 0, side * 0.5]),
        ball(hairColor, [side * 0.84, 1.33, -0.12], [0.14, 0.26, 0.14], [0, 0, side * 0.1]),
        ...bow(dressColor, [side * 0.56, 1.85, -0.02], 0.13)
      );
    }
  } else if (hairStyle === 'bun') {
    for (const side of [-1, 1]) {
      parts.push(ball(hairColor, [side * 0.36, 2.16, -0.1], 0.24), ...bow(dressColor, [side * 0.34, 2.02, 0.12], 0.09));
    }
  } else {
    parts.push(...bow(dressColor, [0.34, 1.99, 0.3], 0.15));
  }
  return parts;
}

export function createModelGirl(gltf: GLTF, look: WorldLook): Girl {
  const root = new THREE.Group();
  const model = clone(gltf.scene);
  model.scale.multiplyScalar(SCALE);
  root.add(model);

  const texture = palette(look);
  const material = new THREE.MeshLambertMaterial({ map: texture });
  model.traverse((o) => {
    if (!(o instanceof THREE.SkinnedMesh)) return;
    o.geometry = o.geometry.clone();
    if (look.hairStyle !== 'long') tieUpHair(o.geometry);
    o.material = material;
    o.castShadow = true;
    // Khung bao tính theo dáng đứng yên nên có thể sai khi nhảy
    o.frustumCulled = false;
  });

  const head = model.getObjectByName('head')!;
  const extras = toMesh(headParts(look));
  extras.position.y = -HEAD_Y;
  head.add(extras);
  head.scale.setScalar(HEAD_SCALE);

  const mixer = new THREE.AnimationMixer(model);
  const action = (name: string) => mixer.clipAction(THREE.AnimationClip.findByName(gltf.animations, name)!);
  const actions = { idle: action('idle'), run: action('run'), jump: action('jump'), cheer: action('cheer') };
  for (const a of Object.values(actions)) a.play().setEffectiveWeight(0);
  const weights = { idle: 1, run: 0, jump: 0, cheer: 0 };
  let last: number | null = null;
  let cheerLeft = 0;

  return {
    root,
    animate: (time, speed, airborne) => {
      const dt = last === null ? 0 : Math.min(time - last, 0.05);
      last = time;
      cheerLeft = speed > 0.1 ? 0 : Math.max(0, cheerLeft - dt);
      const jump = airborne ? 1 : 0;
      const cheer = airborne || cheerLeft === 0 ? 0 : 1;
      const run = (1 - jump) * (1 - cheer) * speed;
      const target = { jump, cheer, run, idle: 1 - jump - cheer - run };
      const blend = Math.min(1, dt * 12);
      for (const key of Object.keys(actions) as (keyof typeof actions)[]) {
        weights[key] += (target[key] - weights[key]) * blend;
        actions[key].setEffectiveWeight(weights[key]);
      }
      mixer.update(dt);
    },
    cheer: () => {
      actions.cheer.time = 0;
      cheerLeft = actions.cheer.getClip().duration;
    },
    dispose: () => {
      mixer.stopAllAction();
      texture.dispose();
      material.dispose();
      root.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.geometry.dispose();
        if (o instanceof THREE.SkinnedMesh) o.skeleton.dispose();
      });
    },
  };
}
