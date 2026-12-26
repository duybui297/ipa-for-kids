import * as THREE from 'three';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { WorldLook } from '../../types/world';
import {
  addFoodHouseFront, createBalloon, createBunting, createMushroomHouse, createRainbow, crystalGeometry, lampGeometry, lollipopGeometry,
} from './decor';
import { drawSign, fairyPalette, grassTexture, leafPalette, pavingTexture, petalTexture, recolor, townPalette } from './textures';
import { HouseKit, LANDMARKS, THEMES } from './themes';
import { AnimalKind, Girl, createAnimalGeometry, createGirl, vertexColorMaterial } from './characters';
import { createModelGirl } from './girlModel';
import { PLACES, PLAZA_RADIUS, Place, ROAD_HALF_WIDTH, STREETS, TOWN_RADIUS, getPlace, streetToWorld } from './layout';

const ASSET_URL = `${import.meta.env.BASE_URL}world/`;
const NATURE_MODELS = [
  'tree-1-a', 'tree-1-b', 'tree-1-c', 'tree-3-b', 'tree-5-b', 'tree-7-b', 'bush-1-d', 'bush-1-f', 'grass',
  'flower-red-a', 'flower-purple-a', 'flower-yellow-a', 'fence-simple', 'mushroom-red-group',
];
const PARTY_COLORS = ['#ff8fb8', '#ffd76a', '#7fd6a4', '#7cc4f5', '#b79cf2'];

const WALK_SPEED = 9;
const PLAYER_RADIUS = 0.6;
const DOOR_RANGE = 3.4;
const HOUSE_TURN = 0.55;
/** Phần chân nhọn chìm xuống đất để món ăn đứng vững như một ngôi nhà. */
const SUNK_MODELS: Record<string, number> = { strawberry: 0.24 };
const GRAVITY = 24;
const MOVE_KEYS: Record<string, [number, number]> = {
  ArrowUp: [0, 1], KeyW: [0, 1], ArrowDown: [0, -1], KeyS: [0, -1],
  ArrowLeft: [-1, 0], KeyA: [-1, 0], ArrowRight: [1, 0], KeyD: [1, 0],
};

export interface PlaceStatus {
  /** Số sao trên biển nhà (0–3); undefined = không hiện sao. */
  stars?: number;
  /** Nhà đang được gợi ý. */
  isTarget: boolean;
}

export interface WorldSceneCallbacks {
  onReady: () => void;
  onNearPlace: (placeId: string | null) => void;
  /** Bé đi tới cửa sau khi chạm vào nhà. */
  onArrive: (placeId: string) => void;
}

const angleDiff = (a: number, b: number) => Math.atan2(Math.sin(a - b), Math.cos(a - b));

/** Số ngẫu nhiên có hạt giống để cây cối luôn ở nguyên chỗ cũ. */
function seededRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function nearestStreet(x: number, z: number) {
  const bearing = Math.atan2(x, -z);
  let best = 0;
  STREETS.forEach((s, i) => {
    if (Math.abs(angleDiff(s.angle, bearing)) < Math.abs(angleDiff(STREETS[best].angle, bearing))) best = i;
  });
  return best;
}

const PET_SCALE = 0.62;

export class WorldScene {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(50, 1, 0.5, 420);
  private readonly sun = new THREE.DirectionalLight('#fff1dc', 2.05);
  private readonly resizeObserver: ResizeObserver;
  private readonly timer = new THREE.Timer();

  private girl: Girl;
  private girlModel: GLTF | null = null;
  private readonly pet = new THREE.Mesh(createAnimalGeometry('bunny', '#ffffff', '#ff8fb8'), vertexColorMaterial);
  private readonly position = new THREE.Vector3(0, 0, 8);
  private heading = Math.PI;
  private speed = 0;
  private height = 0;
  private velocityY = 0;
  private cameraYaw = 0;
  private portrait = 0;

  private readonly keys = new Set<string>();
  private walkTarget: { x: number; z: number; placeId?: string } | null = null;
  private stuckTime = 0;
  private dragging = false;
  private nearPlace: string | null = null;
  private paused = false;
  private disposed = false;

  private readonly pickables: THREE.Object3D[] = [];
  private readonly signs = new Map<string, { sprite: THREE.Sprite; key: string }>();
  private readonly npcs: THREE.Mesh[] = [];
  private readonly clouds: THREE.Object3D[] = [];
  private readonly balloons: THREE.Object3D[] = [];
  private readonly streetSigns: THREE.Sprite[] = [];
  private readonly fountainDrops = new THREE.InstancedMesh(
    new THREE.SphereGeometry(0.1, 8, 6),
    new THREE.MeshBasicMaterial({ color: '#dff6ff' }),
    70
  );
  private readonly targetMarker = this.createTargetMarker();
  private readonly tapRing = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.62, 28).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false })
  );
  private petals!: THREE.Points;
  private foodMaterial?: THREE.MeshLambertMaterial;

  constructor(private readonly container: HTMLElement, private look: WorldLook, private readonly callbacks: WorldSceneCallbacks) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, matchMedia('(pointer: coarse)').matches ? 1.5 : 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
    container.appendChild(this.renderer.domElement);

    this.scene.background = new THREE.Color('#bfe8ff');
    this.scene.fog = new THREE.Fog('#dff3ff', 60, 190);
    this.scene.add(new THREE.HemisphereLight('#ffffff', '#ffeef2', 1.85));
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    Object.assign(this.sun.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 1, far: 110 });
    this.scene.add(this.sun, this.sun.target);

    this.buildGround();
    this.buildFountain();
    this.buildSky();
    this.buildClouds();
    this.buildStreetDecor();
    this.buildPetals();
    this.buildNpcs();
    this.tapRing.visible = false;
    this.scene.add(this.tapRing, this.targetMarker);

    this.girl = createGirl(look);
    this.scene.add(this.girl.root);
    this.pet.castShadow = true;
    this.pet.scale.setScalar(PET_SCALE);
    this.pet.position.set(1.4, 0, 9);
    this.scene.add(this.pet);

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(container);
    this.resize();
    this.updateCamera(1);

    const canvas = this.renderer.domElement;
    canvas.addEventListener('pointerdown', this.onPointerDown);
    canvas.addEventListener('pointermove', this.onPointerMove);
    canvas.addEventListener('pointerup', this.onPointerUp);
    canvas.addEventListener('pointercancel', this.onPointerUp);
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', this.releaseKeys);

    void this.loadModels().finally(() => {
      if (this.disposed) return;
      this.renderer.setAnimationLoop(this.tick);
      this.callbacks.onReady();
    });
  }

  // --- Điều khiển từ React ---

  setPaused(paused: boolean) {
    this.paused = paused;
    if (paused) {
      this.releaseKeys();
      this.walkTarget = null;
      this.dragging = false;
    }
  }

  /** Quay cận mặt nhân vật khi bé đang chọn quần áo. */
  setPortrait(on: boolean) {
    this.portrait = on ? 1 : 0;
    // Máy quay có thể đứng ngay trên đài phun nước, giọt nước sẽ che mặt bé
    this.fountainDrops.visible = !on;
    if (!on) return;
    this.walkTarget = null;
    this.cameraYaw = this.desiredYaw();
    this.heading = Math.PI - this.cameraYaw;
    const beside = streetToWorld(this.cameraYaw, 0.2, -1.2);
    this.pet.position.set(this.position.x + beside.x, 0, this.position.z + beside.z);
    this.pet.rotation.y = this.heading;
  }

  setLook(look: WorldLook) {
    this.look = look;
    this.replaceGirl();
    this.girl.cheer?.();
  }

  private replaceGirl() {
    const { rotation } = this.girl.root;
    this.scene.remove(this.girl.root);
    this.girl.dispose();
    this.girl = this.girlModel ? createModelGirl(this.girlModel, this.look) : createGirl(this.look);
    this.girl.root.rotation.copy(rotation);
    this.scene.add(this.girl.root);
  }

  jump() {
    if (this.height === 0 && !this.paused) this.velocityY = 8.5;
  }

  teleportTo(placeId: string) {
    const place = getPlace(placeId);
    if (!place) return;
    this.walkTarget = null;
    this.position.set(place.door.x, 0, place.door.z);
    this.pet.position.set(place.door.x + 1, 0, place.door.z + 1);
    this.heading = Math.atan2(place.x - place.door.x, place.z - place.door.z);
    this.cameraYaw = this.desiredYaw();
    this.updateCamera(1);
  }

  setPlaceStatus(getStatus: (place: Place) => PlaceStatus) {
    this.targetMarker.visible = false;
    for (const place of PLACES) {
      const status = getStatus(place);
      if (status.isTarget) {
        this.targetMarker.visible = true;
        this.targetMarker.position.set(place.door.x, 0, place.door.z);
      }
      const key = `${status.stars}`;
      const current = this.signs.get(place.id);
      if (current?.key === key) continue;
      const texture = drawSign(place, status.stars);
      if (current) {
        current.sprite.material.map?.dispose();
        current.sprite.material.map = texture;
        current.key = key;
      } else {
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: texture }));
        const isHouse = place.kind === 'house';
        sprite.scale.set(isHouse ? 3.4 : 5, isHouse ? 1.7 : 1.5, 1);
        // Toà nhà lớn che mất biển trên mái khi lại gần, nên treo biển ngang tầm mắt phía trước nhà
        if (isHouse) sprite.position.set(place.x, place.scale * 1.16 + 1.6, place.z);
        else sprite.position.set(THREE.MathUtils.lerp(place.x, place.door.x, 0.72), 4.4, THREE.MathUtils.lerp(place.z, place.door.z, 0.72));
        sprite.userData.placeId = place.id;
        this.scene.add(sprite);
        this.pickables.push(sprite);
        this.signs.set(place.id, { sprite, key });
      }
    }
  }

  dispose() {
    this.disposed = true;
    this.renderer.setAnimationLoop(null);
    this.resizeObserver.disconnect();
    window.removeEventListener('keydown', this.onKeyDown);
    window.removeEventListener('keyup', this.onKeyUp);
    window.removeEventListener('blur', this.releaseKeys);
    this.scene.traverse((o) => {
      if (o instanceof THREE.Mesh || o instanceof THREE.Points) {
        o.geometry.dispose();
        for (const m of [o.material].flat()) if (m !== vertexColorMaterial) m.dispose();
      } else if (o instanceof THREE.Sprite) {
        o.material.map?.dispose();
        o.material.dispose();
      }
    });
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }

  // --- Vòng lặp ---

  private readonly tick = (now: number) => {
    this.timer.update(now);
    const dt = Math.min(this.timer.getDelta(), 0.05);
    const time = this.timer.getElapsed();
    if (this.paused) return;

    if (!this.portrait) this.movePlayer(dt);
    this.girl.root.position.set(this.position.x, this.height, this.position.z);
    const turn = angleDiff(this.heading, this.girl.root.rotation.y);
    this.girl.root.rotation.y += turn * Math.min(1, dt * 12);
    this.girl.animate(time, this.speed, this.height > 0);
    if (!this.portrait) this.movePet(dt, time);
    this.updateCamera(dt);
    this.checkNearPlace();

    this.npcs.forEach((npc, i) => {
      npc.position.y = Math.max(0, Math.sin(time * 3 + i * 1.7)) * 0.14;
    });
    this.clouds.forEach((c, i) => {
      c.position.x = ((c.position.x + 130 + dt * (0.8 + (i % 3) * 0.3)) % 260) - 130;
    });
    this.balloons.forEach((b, i) => {
      b.position.y = (b.userData.baseY as number) + Math.sin(time * 0.5 + i * 1.9) * 1.6;
      b.rotation.y = time * 0.12 + i;
    });
    for (const sign of this.streetSigns) sign.visible = sign.position.distanceToSquared(this.camera.position) > 150;
    this.animateFountain(time);
    this.targetMarker.rotation.y = time * 1.6;
    this.targetMarker.children[0].position.y = 3.6 + Math.sin(time * 3.2) * 0.3;
    this.animatePetals(dt, time);
    if (this.tapRing.visible) {
      const material = this.tapRing.material as THREE.MeshBasicMaterial;
      material.opacity -= dt * 1.8;
      this.tapRing.scale.multiplyScalar(1 + dt);
      if (material.opacity <= 0) this.tapRing.visible = false;
    }
    this.renderer.render(this.scene, this.camera);
  };

  private movePlayer(dt: number) {
    let dx = 0;
    let dz = 0;
    let right = 0;
    let forward = 0;
    for (const key of this.keys) {
      right += MOVE_KEYS[key][0];
      forward += MOVE_KEYS[key][1];
    }
    if (right || forward) {
      this.walkTarget = null;
      const dir = streetToWorld(this.cameraYaw, forward, right);
      const length = Math.hypot(dir.x, dir.z);
      dx = dir.x / length;
      dz = dir.z / length;
    } else if (this.walkTarget) {
      const tx = this.walkTarget.x - this.position.x;
      const tz = this.walkTarget.z - this.position.z;
      const distance = Math.hypot(tx, tz);
      const { placeId } = this.walkTarget;
      if (distance < 0.35) {
        if (!this.dragging) this.walkTarget = null;
        if (placeId) this.callbacks.onArrive(placeId);
      } else {
        dx = tx / distance;
        dz = tz / distance;
      }
    }

    const moving = dx !== 0 || dz !== 0;
    this.speed += ((moving ? 1 : 0) - this.speed) * Math.min(1, dt * 10);
    if (moving) {
      this.heading = Math.atan2(dx, dz);
      const before = this.position.clone();
      this.position.x += dx * WALK_SPEED * dt;
      this.position.z += dz * WALK_SPEED * dt;
      this.collide(dx, dz);
      // Bị nhà chắn khi đi tới điểm đã chạm thì dừng thay vì đi tại chỗ mãi
      this.stuckTime = this.position.distanceTo(before) < WALK_SPEED * dt * 0.25 ? this.stuckTime + dt : 0;
      if (this.stuckTime > 0.5) {
        this.walkTarget = null;
        this.stuckTime = 0;
      }
    }

    if (this.velocityY !== 0 || this.height > 0) {
      this.velocityY -= GRAVITY * dt;
      this.height += this.velocityY * dt;
      if (this.height <= 0) {
        this.height = 0;
        this.velocityY = 0;
      }
    }
  }

  /**
   * Bé chỉ đi trên quảng trường và các con phố (thêm một dải cỏ hẹp), để không lạc ra sau nhà
   * nơi cây và mái nhà che mất nhân vật.
   */
  private collide(dx: number, dz: number) {
    const { x, z } = this.position;
    const fountain = 3.7 + PLAYER_RADIUS;
    const r = Math.hypot(x, z);
    if (r < fountain) {
      // Đẩy ra mép và trượt vòng quanh đài phun nước
      const angle = Math.atan2(x, z) + (Math.sign(dx * z - dz * x) || 1) * (fountain - r) * 0.25;
      this.position.set(Math.sin(angle) * fountain, 0, Math.cos(angle) * fountain);
      return;
    }
    if (r <= PLAZA_RADIUS) return;

    let nearest = { x: (x / r) * PLAZA_RADIUS, z: (z / r) * PLAZA_RADIUS };
    let best = r - PLAZA_RADIUS;
    const half = ROAD_HALF_WIDTH + 0.6;
    for (const street of STREETS) {
      const along = Math.sin(street.angle) * x - Math.cos(street.angle) * z;
      const across = Math.cos(street.angle) * x + Math.sin(street.angle) * z;
      const inside = streetToWorld(
        street.angle,
        THREE.MathUtils.clamp(along, 0, street.length + 2),
        THREE.MathUtils.clamp(across, -half, half)
      );
      const distance = Math.hypot(inside.x - x, inside.z - z);
      if (distance < best) {
        best = distance;
        nearest = inside;
      }
    }
    this.position.set(nearest.x, 0, nearest.z);
  }

  private movePet(dt: number, time: number) {
    const tx = this.position.x - Math.sin(this.heading + 0.6) * 1.7;
    const tz = this.position.z - Math.cos(this.heading + 0.6) * 1.7;
    const dx = tx - this.pet.position.x;
    const dz = tz - this.pet.position.z;
    const distance = Math.hypot(dx, dz);
    const hopping = distance > 0.25;
    if (hopping) {
      const step = Math.min(distance, Math.max(2.5, distance * 4) * dt);
      this.pet.position.x += (dx / distance) * step;
      this.pet.position.z += (dz / distance) * step;
      this.pet.rotation.y += angleDiff(Math.atan2(dx, dz), this.pet.rotation.y) * Math.min(1, dt * 10);
    }
    const hop = hopping ? Math.abs(Math.sin(time * 9)) * 0.45 : 0;
    this.pet.position.y += (hop - this.pet.position.y) * Math.min(1, dt * 18);
    // Người dài ra khi bật lên, bẹp xuống khi chạm đất; đứng yên thì thở nhẹ
    const stretch = hopping ? (this.pet.position.y - 0.2) * 0.45 : Math.sin(time * 3) * 0.025;
    this.pet.scale.set(PET_SCALE * (1 - stretch / 2), PET_SCALE * (1 + stretch), PET_SCALE * (1 - stretch / 2));
  }

  /** Trên mỗi con phố, camera nhìn dọc theo phố để hai dãy nhà luôn ở hai bên. */
  private desiredYaw() {
    const r = Math.hypot(this.position.x, this.position.z);
    if (r < PLAZA_RADIUS - 2) return 0;
    return STREETS[nearestStreet(this.position.x, this.position.z)].angle;
  }

  private updateCamera(dt: number) {
    const ease = 1 - Math.exp(-dt * 2.6);
    // Chỉ xoay khi đang di chuyển, để hình không tự quay lúc bé đứng yên
    if (this.speed > 0.2) this.cameraYaw += angleDiff(this.desiredYaw(), this.cameraYaw) * ease;
    const narrow = this.camera.aspect < 0.8 ? 1.25 : 1;
    const back = this.portrait ? -6 : 12.8 * narrow;
    const up = this.portrait ? 1.7 : 7 * narrow;
    const offset = streetToWorld(this.cameraYaw, -back, 0);
    const goal = new THREE.Vector3(this.position.x + offset.x, up, this.position.z + offset.z);
    this.camera.position.lerp(goal, dt >= 1 ? 1 : 1 - Math.exp(-dt * 7));
    const ahead = streetToWorld(this.cameraYaw, this.portrait ? 0 : 3.5, 0);
    // Khi chọn quần áo, bảng chọn chiếm nửa dưới màn hình nên nhìn thấp xuống để cả người bé nằm ở nửa trên
    this.camera.lookAt(this.position.x + ahead.x, this.portrait ? 0 : 2.9, this.position.z + ahead.z);

    // Lúc chọn quần áo, nắng chiếu từ phía camera để mặt bé sáng rõ
    const light = this.portrait ? streetToWorld(this.cameraYaw, 26, 10) : { x: 16, z: 22 };
    this.sun.position.set(this.position.x + light.x, 42 - this.portrait * 16, this.position.z + light.z);
    this.sun.target.position.copy(this.position);
  }

  private checkNearPlace() {
    let nearest: string | null = null;
    let best = DOOR_RANGE;
    for (const place of PLACES) {
      const d = Math.hypot(place.door.x - this.position.x, place.door.z - this.position.z);
      if (d < best) {
        best = d;
        nearest = place.id;
      }
    }
    if (nearest !== this.nearPlace) {
      this.nearPlace = nearest;
      this.callbacks.onNearPlace(nearest);
    }
  }

  // --- Bàn phím và chạm ---

  private readonly onKeyDown = (e: KeyboardEvent) => {
    if (this.paused || this.portrait || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target instanceof HTMLInputElement) return;
    if (e.code in MOVE_KEYS) {
      this.keys.add(e.code);
      e.preventDefault();
    } else if (e.code === 'Space' && !(e.target instanceof HTMLButtonElement)) {
      this.jump();
      e.preventDefault();
    }
  };

  private readonly onKeyUp = (e: KeyboardEvent) => {
    this.keys.delete(e.code);
  };

  private readonly releaseKeys = () => this.keys.clear();

  private raycast(e: PointerEvent) {
    const rect = this.renderer.domElement.getBoundingClientRect();
    const ray = new THREE.Raycaster();
    ray.setFromCamera(
      new THREE.Vector2(((e.clientX - rect.left) / rect.width) * 2 - 1, 1 - ((e.clientY - rect.top) / rect.height) * 2),
      this.camera
    );
    return ray;
  }

  private groundPoint(ray: THREE.Raycaster) {
    return ray.ray.intersectPlane(new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), new THREE.Vector3());
  }

  private readonly onPointerDown = (e: PointerEvent) => {
    if (this.paused || this.portrait) return;
    const ray = this.raycast(e);
    const hit = ray.intersectObjects(this.pickables, true)[0];
    let object: THREE.Object3D | null = hit?.object ?? null;
    while (object && !object.userData.placeId) object = object.parent;
    const place = object && getPlace(object.userData.placeId as string);
    if (place) {
      this.walkTarget = { ...place.door, placeId: place.id };
      this.showTapRing(place.door.x, place.door.z);
      return;
    }
    const point = this.groundPoint(ray);
    if (!point) return;
    this.dragging = true;
    this.renderer.domElement.setPointerCapture(e.pointerId);
    this.walkTarget = { x: point.x, z: point.z };
    this.showTapRing(point.x, point.z);
  };

  private readonly onPointerMove = (e: PointerEvent) => {
    if (!this.dragging) return;
    const point = this.groundPoint(this.raycast(e));
    if (point) this.walkTarget = { x: point.x, z: point.z };
  };

  private readonly onPointerUp = () => {
    this.dragging = false;
  };

  private showTapRing(x: number, z: number) {
    this.tapRing.visible = true;
    this.tapRing.scale.setScalar(1);
    this.tapRing.position.set(x, 0.2, z);
    (this.tapRing.material as THREE.MeshBasicMaterial).opacity = 1;
  }

  private resize() {
    const { clientWidth: w, clientHeight: h } = this.container;
    if (!w || !h) return;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }

  // --- Dựng cảnh ---

  private flat(geometry: THREE.BufferGeometry, color: string, y: number) {
    const mesh = new THREE.Mesh(geometry.rotateX(-Math.PI / 2), new THREE.MeshLambertMaterial({ color }));
    mesh.position.y = y;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    return mesh;
  }

  private buildGround() {
    const rng = seededRandom(3);
    this.flat(new THREE.CircleGeometry(500, 48), '#86d6f0', -1.2).receiveShadow = false;
    this.flat(new THREE.CircleGeometry(TOWN_RADIUS + 8, 72), '#c9f1fb', -0.9);
    this.flat(new THREE.CircleGeometry(TOWN_RADIUS + 5, 72), '#fdebc4', -0.5);
    const grass = grassTexture(rng);
    grass.repeat.set(17, 17);
    (this.flat(new THREE.CircleGeometry(TOWN_RADIUS, 72), '#ffffff', 0).material as THREE.MeshLambertMaterial).map = grass;

    const paving = pavingTexture();
    paving.repeat.set(0.16, 0.16);
    const paved = (geometry: THREE.BufferGeometry, color: string, y: number) => {
      const mesh = this.flat(geometry, color, y);
      (mesh.material as THREE.MeshLambertMaterial).map = paving;
      return mesh;
    };
    STREETS.forEach((street, i) => {
      const shape = (half: number, end: number) => {
        const s = new THREE.Shape();
        s.moveTo(-half, 8);
        s.lineTo(-half, end);
        s.absarc(0, end, half, Math.PI, 0, true);
        s.lineTo(half, 8);
        return new THREE.ShapeGeometry(s, 20);
      };
      this.flat(shape(ROAD_HALF_WIDTH + 0.7, street.length), THEMES[i].edge, 0.05).rotation.y = -street.angle;
      paved(shape(ROAD_HALF_WIDTH, street.length), THEMES[i].road, 0.1).rotation.y = -street.angle;
    });
    this.flat(new THREE.CircleGeometry(PLAZA_RADIUS + 0.7, 56), '#ffffff', 0.06);
    // ShapeGeometry có UV theo mét nên gạch ở quảng trường to bằng gạch trên phố
    const disc = (radius: number) => new THREE.ShapeGeometry(new THREE.Shape().absarc(0, 0, radius, 0, Math.PI * 2), 40);
    paved(disc(PLAZA_RADIUS), '#ffe6d4', 0.13);
    // Vòng cánh hoa nhiều màu quanh đài phun nước
    const petals = 20;
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * Math.PI * 2;
      const petal = this.flat(new THREE.CircleGeometry(1, 20).scale(0.95, 1.5, 1), PARTY_COLORS[i % PARTY_COLORS.length], 0.17);
      Object.assign(petal.material, { transparent: true, opacity: 0.55 });
      petal.position.x = Math.sin(a) * 8.6;
      petal.position.z = Math.cos(a) * 8.6;
      petal.rotation.y = a;
    }
  }

  private buildSky() {
    // Vòm trời chuyển màu từ xanh xuống hồng kem ở chân trời
    const geometry = new THREE.SphereGeometry(380, 32, 24);
    const y = geometry.attributes.position;
    const [top, middle, low] = ['#7cc8fb', '#c4e9ff', '#ffeaf0'].map((c) => new THREE.Color(c));
    const colors = new Float32Array(y.count * 3);
    for (let i = 0; i < y.count; i++) {
      const h = Math.max(0, y.getY(i) / 380);
      const color = h < 0.22 ? low.clone().lerp(middle, h / 0.22) : middle.clone().lerp(top, Math.min(1, (h - 0.22) / 0.45));
      color.toArray(colors, i * 3);
    }
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    this.scene.add(new THREE.Mesh(geometry, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false })));

    // Cầu vồng ở cuối Phố Học Tập và ở phía đối diện, nên từ quảng trường luôn thấy một cái
    const rainbow = createRainbow();
    rainbow.position.set(18, -12, -185);
    const back = rainbow.clone();
    back.position.set(-10, -12, 185);
    this.scene.add(rainbow, back);

    // Đảo đồi xa ngoài biển
    const rng = seededRandom(19);
    const hill = new THREE.SphereGeometry(1, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2);
    const hillColors = ['#a8dfa0', '#f7c4d8', '#b9e4c0', '#cfc2f3', '#ffe0a6'];
    const hills = new THREE.InstancedMesh(hill, new THREE.MeshLambertMaterial(), 26);
    for (let i = 0; i < hills.count; i++) {
      const a = ((i + rng() * 0.6) / hills.count) * Math.PI * 2;
      const r = 142 + rng() * 34;
      const size = 14 + rng() * 14;
      hills.setMatrixAt(i, new THREE.Matrix4().makeScale(size, size * (0.5 + rng() * 0.5), size).setPosition(Math.sin(a) * r, -1.3, Math.cos(a) * r));
      hills.setColorAt(i, new THREE.Color(hillColors[i % hillColors.length]));
    }
    this.scene.add(hills);

    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.31;
      const r = 62 + (i % 3) * 22;
      const balloon = createBalloon(PARTY_COLORS[i % 5], i % 2 ? '#fff6ee' : PARTY_COLORS[(i + 2) % 5]);
      balloon.position.set(Math.sin(a) * r, 0, Math.cos(a) * r);
      balloon.userData.baseY = 19 + (i % 4) * 4;
      balloon.scale.setScalar(1 + (i % 3) * 0.25);
      this.balloons.push(balloon);
      this.scene.add(balloon);
    }
  }

  /** Cổng cờ có tên phố, dây cờ, đèn đường và đồ trang trí riêng của từng phố. */
  private buildStreetDecor() {
    const edge = ROAD_HALF_WIDTH + 1.15;
    const lamps: THREE.Matrix4[] = [];
    const themed: Record<number, THREE.BufferGeometry[]> = {
      3: [lollipopGeometry('#ff8fb8', '#ffffff'), lollipopGeometry('#8fdcc4', '#fff3b0'), lollipopGeometry('#b79cf2', '#ffd1e3')],
      4: [crystalGeometry('#b79cf2', '#8fd0ff'), crystalGeometry('#ff9fd0', '#ffd98a')],
    };
    STREETS.forEach((street, i) => {
      const at = (s: number, t: number) => {
        const p = streetToWorld(street.angle, s, t);
        return new THREE.Matrix4().makeRotationY(-street.angle).setPosition(p.x, 0, p.z);
      };
      for (let s = PLAZA_RADIUS + 3.5; s < street.length; s += 25.5) {
        const bunting = createBunting(edge, PARTY_COLORS);
        bunting.applyMatrix4(at(s, 0));
        this.scene.add(bunting);
      }
      const sign = new THREE.Sprite(new THREE.SpriteMaterial({ map: drawSign({ kind: 'street', street: i, icon: street.icon, name: street.name }) }));
      const p = streetToWorld(street.angle, PLAZA_RADIUS + 3.5, 0);
      sign.position.set(p.x, 8.4, p.z);
      sign.scale.set(6.4, 1.9, 1);
      this.streetSigns.push(sign);
      this.scene.add(sign);

      const decor = themed[i];
      const spots: THREE.Matrix4[] = [];
      let side = 1;
      for (let s = PLAZA_RADIUS + 14.2; s < street.length; s += 8.5, side = -side) {
        lamps.push(at(s, side * edge));
        spots.push(at(s, -side * (edge + 0.3)));
      }
      decor?.forEach((geometry, k) => this.addInstanced(geometry, vertexColorMaterial, spots.filter((_, j) => j % decor.length === k)));
    });
    this.addInstanced(lampGeometry(), vertexColorMaterial, lamps);
  }

  private addInstanced(geometry: THREE.BufferGeometry, material: THREE.Material, matrices: THREE.Matrix4[], castShadow = true) {
    const mesh = new THREE.InstancedMesh(geometry, material, matrices.length);
    matrices.forEach((m, i) => mesh.setMatrixAt(i, m));
    mesh.castShadow = castShadow;
    mesh.receiveShadow = true;
    this.scene.add(mesh);
    return mesh;
  }

  private buildFountain() {
    const add = (geometry: THREE.BufferGeometry, color: string, y: number) => {
      const mesh = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ color }));
      mesh.position.y = y;
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
    };
    const bowl = (radius: number, height: number) =>
      new THREE.LatheGeometry(
        [[0, 0], [radius * 0.8, 0], [radius, height * 0.5], [radius, height], [radius * 0.88, height], [radius * 0.84, height * 0.6], [0, height * 0.6]].map(
          ([x, y]) => new THREE.Vector2(x, y)
        ),
        36
      );
    add(bowl(3.5, 0.9), '#fff6f0', 0.1);
    add(new THREE.CylinderGeometry(3.05, 3.05, 0.1, 36), '#8edcf7', 0.8);
    add(new THREE.CylinderGeometry(0.35, 0.55, 2, 20), '#fff6f0', 1.3);
    add(bowl(1.6, 0.5), '#ffd3df', 2.1);
    add(new THREE.CylinderGeometry(1.36, 1.36, 0.08, 28), '#8edcf7', 2.52);
    add(new THREE.SphereGeometry(0.42, 20, 14), '#ffd76a', 3);
    this.fountainDrops.frustumCulled = false;
    this.scene.add(this.fountainDrops);
  }

  private animateFountain(time: number) {
    const matrix = new THREE.Matrix4();
    for (let i = 0; i < this.fountainDrops.count; i++) {
      const t = (time * 0.75 + i / 7) % 1;
      const a = ((i % 10) / 10) * Math.PI * 2;
      const r = 0.2 + t * 2.3;
      this.fountainDrops.setMatrixAt(i, matrix.makeScale(1, 1.4, 1).setPosition(Math.sin(a) * r, 3.3 + t * 2.6 - t * t * 5, Math.cos(a) * r));
    }
    this.fountainDrops.instanceMatrix.needsUpdate = true;
  }

  private buildClouds() {
    const rng = seededRandom(7);
    const puff = new THREE.SphereGeometry(1, 14, 10);
    const geometry = mergeGeometries([
      puff.clone().scale(4, 2.2, 2.6),
      puff.clone().scale(2.8, 1.8, 2.2).translate(-3.6, -0.4, 0),
      puff.clone().scale(3, 1.7, 2.2).translate(3.6, -0.5, 0.3),
    ]);
    const material = new THREE.MeshBasicMaterial({ color: '#ffffff', fog: false });
    for (let i = 0; i < 14; i++) {
      const cloud = new THREE.Mesh(geometry, material);
      const a = (i / 14) * Math.PI * 2;
      cloud.position.set(Math.sin(a) * 125, 24 + rng() * 16, Math.cos(a) * 125);
      cloud.scale.setScalar(0.9 + rng() * 0.8);
      this.clouds.push(cloud);
      this.scene.add(cloud);
    }
  }

  private buildPetals() {
    const rng = seededRandom(11);
    const count = 140;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) positions.set([(rng() - 0.5) * 40, rng() * 11, (rng() - 0.5) * 40], i * 3);
    const geometry = new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(positions, 3));
    this.petals = new THREE.Points(geometry, new THREE.PointsMaterial({ map: petalTexture(), size: 0.34, transparent: true, depthWrite: false }));
    this.petals.frustumCulled = false;
    this.scene.add(this.petals);
  }

  private animatePetals(dt: number, time: number) {
    const attribute = this.petals.geometry.attributes.position as THREE.BufferAttribute;
    const wrap = (v: number, center: number) => center + ((((v - center + 20) % 40) + 40) % 40) - 20;
    for (let i = 0; i < attribute.count; i++) {
      const y = attribute.getY(i) - dt * (0.6 + (i % 5) * 0.12);
      attribute.setXYZ(
        i,
        wrap(attribute.getX(i) + Math.sin(time + i) * dt * 0.8, this.position.x),
        y < 0 ? 11 : y,
        wrap(attribute.getZ(i) + dt * 0.4, this.position.z)
      );
    }
    attribute.needsUpdate = true;
  }

  private createTargetMarker() {
    const marker = new THREE.Group();
    const heart = new THREE.Shape();
    heart.moveTo(0, -0.7);
    heart.bezierCurveTo(-1.3, 0.2, -0.8, 1, 0, 0.45);
    heart.bezierCurveTo(0.8, 1, 1.3, 0.2, 0, -0.7);
    const geometry = new THREE.ExtrudeGeometry(heart, { depth: 0.18, bevelSize: 0.1, bevelThickness: 0.1, bevelSegments: 3, curveSegments: 16 }).translate(0, 0, -0.09);
    const mesh = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ color: '#ff5f8f', emissive: '#a02050', emissiveIntensity: 0.35 }));
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(1.1, 1.45, 36).rotateX(-Math.PI / 2),
      new THREE.MeshBasicMaterial({ color: '#ff7fa6', transparent: true, opacity: 0.75 })
    );
    ring.position.y = 0.19;
    marker.add(mesh, ring);
    marker.visible = false;
    return marker;
  }

  private buildNpcs() {
    const variants: [AnimalKind, string, string][] = [
      ['cat', '#ffd9a8', '#7cc4f5'], ['bear', '#d9a97c', '#ff8fb8'], ['bunny', '#f3e3ff', '#7fd6a4'],
      ['cat', '#d8d4e6', '#ffc65c'], ['bear', '#fff3e0', '#a78bfa'], ['bunny', '#ffe3ea', '#6cc5f0'],
    ];
    const geometries = variants.map((v) => createAnimalGeometry(...v));
    PLACES.forEach((place, i) => {
      const npc = new THREE.Mesh(geometries[(i * 5 + place.street) % geometries.length], vertexColorMaterial);
      // Đứng cạnh cửa, lệch sang một bên để không chắn lối vào
      const sideways = { x: Math.cos(place.rotation), z: -Math.sin(place.rotation) };
      const near = 0.32;
      npc.position.set(
        place.door.x + (place.x - place.door.x) * near + sideways.x * 1.5, 0,
        place.door.z + (place.z - place.door.z) * near + sideways.z * 1.5
      );
      npc.rotation.y = place.rotation;
      npc.castShadow = true;
      npc.userData.placeId = place.id;
      this.npcs.push(npc);
      this.pickables.push(npc);
      this.scene.add(npc);
    });
  }

  private async loadModels() {
    const loader = new GLTFLoader();
    // Thiếu một mô hình thì thị trấn vẫn chơi được, nên chỉ ghi log chứ không dừng game
    const load = async (path: string) => {
      try {
        return (await loader.loadAsync(`${ASSET_URL}${path}.glb`)).scene;
      } catch (error) {
        console.error(`Không tải được mô hình ${path}`, error);
        return null;
      }
    };
    const loadImage = (path: string) => new THREE.ImageLoader().loadAsync(`${ASSET_URL}${path}.png`).catch(() => null);

    const housePaths = new Set<string>();
    PLACES.forEach((place) => {
      const { kit, model } = this.houseDesign(place);
      if (kit !== 'mushroom') housePaths.add(`${kit}/${model}`);
    });
    const loadAll = async (paths: string[]) => new Map(await Promise.all(paths.map(async (p) => [p, await load(p)] as const)));
    const [girl, houses, nature, town, fairy, forest] = await Promise.all([
      loader.loadAsync(`${ASSET_URL}character/girl.glb`).catch((error: unknown) => {
        console.error('Không tải được mô hình bé gái, dùng bản vẽ bằng code', error);
        return null;
      }),
      loadAll([...housePaths]),
      loadAll(NATURE_MODELS.map((n) => `nature/${n}`)),
      loadImage('town/colormap'),
      loadImage('fairy/hexagons_medieval'),
      loadImage('nature/forest_texture'),
    ]);
    if (this.disposed) return;
    this.girlModel = girl;
    if (girl) this.replaceGirl();
    this.placeHouses(houses, { town, fairy });
    this.placeNature(nature, forest);
  }

  private houseDesign(place: Place): { kit: HouseKit; model: string; width: number; height: number; colors: [string, string] } {
    if (place.kind !== 'house') return LANDMARKS[place.id];
    const theme = THEMES[place.street];
    const i = place.number - 1;
    const { kit, models } = theme.houses[i % theme.houses.length];
    // Hai bên đường lệch màu nhau để không có hai nhà cạnh nhau giống hệt
    return { kit, model: models[i % models.length], width: 5.4, height: 6.4, colors: theme.colors[(i + (i >> 1)) % theme.colors.length] };
  }

  private placeHouses(models: Map<string, THREE.Group | null>, palettes: { town: HTMLImageElement | null; fairy: HTMLImageElement | null }) {
    const materials = new Map<string, THREE.Material>();
    const materialFor = (kit: 'town' | 'fairy', colors: [string, string]) => {
      const key = `${kit}${colors.join()}`;
      let material = materials.get(key);
      if (!material) {
        const image = palettes[kit];
        const palette = kit === 'town' ? townPalette : fairyPalette;
        material = new THREE.MeshLambertMaterial(image ? { map: recolor(image, palette(...colors)) } : { color: colors[0] });
        materials.set(key, material);
      }
      return material;
    };

    for (const place of PLACES) {
      const { kit, model, width, height, colors } = this.houseDesign(place);
      const house = new THREE.Group();
      if (kit === 'mushroom') {
        house.add(createMushroomHouse(...colors));
      } else {
        const source = models.get(`${kit}/${model}`);
        if (!source) continue;
        const body = source.clone();
        // Mỗi bộ mô hình một tỉ lệ khác nhau: co về vừa lô đất, đặt chân nhà đúng giữa
        const box = new THREE.Box3().setFromObject(body);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());
        const fit = Math.min(width / Math.max(size.x, size.z), height / size.y);
        body.scale.multiplyScalar(fit);
        body.position.set(-center.x * fit, (-box.min.y - size.y * (SUNK_MODELS[model] ?? 0)) * fit, -center.z * fit);
        body.traverse((o) => {
          if (!(o instanceof THREE.Mesh)) return;
          o.castShadow = true;
          o.receiveShadow = true;
          if (kit === 'food') {
            const map = (o.material as THREE.MeshStandardMaterial).map;
            o.material = this.foodMaterial ??= new THREE.MeshLambertMaterial({ map });
          } else {
            o.material = materialFor(kit, colors);
          }
        });
        house.add(body);
        if (kit === 'food') {
          const front = addFoodHouseFront(body, size.y * fit, (size.x * fit) / 2);
          if (front) house.add(front);
        }
      }
      house.position.set(place.x, 0, place.z);
      // Xoay nhà nhìn chéo về phía quảng trường để bé thấy mặt trước khi đi dọc phố
      const { angle } = STREETS[place.street];
      const side = Math.sign(Math.cos(angle) * place.x + Math.sin(angle) * place.z);
      house.rotation.y = place.rotation + (place.kind === 'shop' ? 0 : side * HOUSE_TURN);
      house.userData.placeId = place.id;
      this.pickables.push(house);
      this.scene.add(house);
    }
  }

  private placeNature(models: Map<string, THREE.Group | null>, forest: HTMLImageElement | null) {
    const rng = seededRandom(42);
    /** Khoá là `mô hình|màu lá|phố`; màu rỗng = giữ màu gốc. Tách theo phố để phần khuất camera không phải vẽ. */
    const spots = new Map<string, THREE.Matrix4[]>();
    const add = (name: string, x: number, z: number, scale: number, rotation = rng() * 6.28, leaf = '') => {
      const key = `${name}|${leaf}|${nearestStreet(x, z)}`;
      const list = spots.get(key) ?? [];
      list.push(new THREE.Matrix4().makeRotationY(rotation).scale(new THREE.Vector3(scale, scale, scale)).setPosition(x, 0, z));
      spots.set(key, list);
    };
    const pick = <T>(list: readonly T[]) => list[Math.floor(rng() * list.length)];
    const isFree = (x: number, z: number, gap: number) =>
      Math.hypot(x, z) > PLAZA_RADIUS + 1.5 &&
      PLACES.every((p) => Math.hypot(p.x - x, p.z - z) > p.radius + gap && Math.hypot(p.door.x - x, p.door.z - z) > 3) &&
      STREETS.every((s) => {
        const along = Math.sin(s.angle) * x - Math.cos(s.angle) * z;
        const across = Math.cos(s.angle) * x + Math.sin(s.angle) * z;
        return along < 0 || along > s.length + 5 || Math.abs(across) > ROAD_HALF_WIDTH + 0.9 + gap * 0.6;
      });
    const themeAt = (x: number, z: number) => THEMES[nearestStreet(x, z)];
    const scatter = (count: number, gap: number, place: (x: number, z: number) => void) => {
      for (let i = 0; i < count; i++) {
        const a = rng() * Math.PI * 2;
        const r = 16 + Math.sqrt(rng()) * (TOWN_RADIUS - 19);
        const x = Math.sin(a) * r;
        const z = Math.cos(a) * r;
        if (isFree(x, z, gap)) place(x, z);
      }
    };
    scatter(330, 2, (x, z) => {
      const theme = themeAt(x, z);
      add(pick(theme.trees), x, z, 1 + rng() * 0.55, undefined, pick(theme.leaves));
    });
    const flowers = ['flower-red-a', 'flower-purple-a', 'flower-yellow-a'];
    // Hoa mọc thành khóm cho giống vườn thật
    scatter(170, 0.8, (x, z) => {
      const kind = pick(flowers);
      for (let i = 0; i < 4; i++) add(kind, x + (rng() - 0.5) * 1.5, z + (rng() - 0.5) * 1.5, 2.2 + rng() * 1.2);
    });
    scatter(120, 1, (x, z) => add(pick(['bush-1-d', 'bush-1-f']), x, z, 0.9 + rng() * 0.6, undefined, pick(themeAt(x, z).leaves)));
    scatter(650, 0.3, (x, z) => add('grass', x, z, 0.8 + rng() * 0.6, undefined, '#a4dd86'));
    scatter(50, 0.4, (x, z) => add('mushroom-red-group', x, z, 2.4 + rng()));
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      add(flowers[i % 3], Math.sin(a) * 4.5, Math.cos(a) * 4.5, 2.6);
    }
    for (const place of PLACES) {
      // Bụi cây hai bên cửa nhà
      const theme = THEMES[place.street];
      const reach = place.radius * 0.95;
      for (const side of [-1, 1]) {
        const x = place.x + Math.sin(place.rotation) * reach + Math.cos(place.rotation) * side * place.radius * 0.72;
        const z = place.z + Math.cos(place.rotation) * reach - Math.sin(place.rotation) * side * place.radius * 0.72;
        add('bush-1-d', x, z, 0.75, undefined, theme.leaves[side > 0 ? 0 : 1]);
      }
      if (place.kind !== 'house' || place.street !== 1) continue;
      const { angle } = STREETS[place.street];
      const along = Math.sin(angle) * place.x - Math.cos(angle) * place.z;
      const side = Math.sign(Math.cos(angle) * place.x + Math.sin(angle) * place.z);
      const p = streetToWorld(angle, along + 4.25, side * (ROAD_HALF_WIDTH + 2.4));
      add('fence-simple', p.x, p.z, 2.4, -angle);
    }

    const leafMaterials = new Map<string, THREE.Material>();
    const leafMaterial = (leaf: string) => {
      let material = leafMaterials.get(leaf);
      if (!material) {
        material = new THREE.MeshLambertMaterial(forest ? { map: recolor(forest, leafPalette(leaf)) } : { color: leaf });
        leafMaterials.set(leaf, material);
      }
      return material;
    };
    for (const [key, matrices] of spots) {
      const [name, leaf] = key.split('|');
      const model = models.get(`nature/${name}`);
      if (!model) continue;
      model.updateMatrixWorld(true);
      model.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        const source = o.material as THREE.MeshStandardMaterial;
        const material = leaf
          ? leafMaterial(leaf)
          : new THREE.MeshLambertMaterial({ color: NATURE_COLORS[source.name] ?? source.color });
        const casts = name.startsWith('tree') || name.startsWith('bush') || name === 'fence-simple';
        this.addInstanced(o.geometry, material, matrices.map((m) => m.clone().multiply(o.matrixWorld)), casts);
      });
    }
  }
}

const NATURE_COLORS: Record<string, string> = {
  wood: '#ffffff', woodDark: '#ffe3ea', grass: '#8fd28a',
  colorRed: '#ff8fae', colorPurple: '#c3a2f5', colorYellow: '#ffd76a', _defaultMat: '#fff6e8',
};
