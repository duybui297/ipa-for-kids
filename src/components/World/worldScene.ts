import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import type { WorldLook } from '../../types/world';
import { AnimalKind, Girl, createAnimalGeometry, createGirl, vertexColorMaterial } from './characters';
import { PLACES, PLAZA_RADIUS, Place, ROAD_HALF_WIDTH, STREETS, TOWN_RADIUS, getPlace, streetToWorld } from './layout';

const ASSET_URL = `${import.meta.env.BASE_URL}world/`;
const HOUSE_MODELS = ['a', 'c', 'd', 'g', 'j', 'k', 'l', 'r', 's', 'u'];
const NATURE_MODELS = [
  'tree-default', 'tree-fat', 'tree-oak', 'flower-red-a', 'flower-purple-a', 'flower-yellow-a', 'fence-simple', 'plant-bush', 'mushroom-red-group',
] as const;
type NatureModel = (typeof NATURE_MODELS)[number];

const WALK_SPEED = 9;
const PLAYER_RADIUS = 0.6;
const DOOR_RANGE = 3.4;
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

export class WorldScene {
  private readonly renderer: THREE.WebGLRenderer;
  private readonly scene = new THREE.Scene();
  private readonly camera = new THREE.PerspectiveCamera(50, 1, 0.5, 260);
  private readonly sun = new THREE.DirectionalLight('#fff3dc', 1.75);
  private readonly resizeObserver: ResizeObserver;
  private readonly timer = new THREE.Timer();

  private girl: Girl;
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
  private readonly targetMarker = this.createTargetMarker();
  private readonly tapRing = new THREE.Mesh(
    new THREE.RingGeometry(0.45, 0.62, 28).rotateX(-Math.PI / 2),
    new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false })
  );
  private petals!: THREE.Points;

  constructor(private readonly container: HTMLElement, look: WorldLook, private readonly callbacks: WorldSceneCallbacks) {
    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, matchMedia('(pointer: coarse)').matches ? 1.5 : 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.domElement.style.cssText = 'display:block;width:100%;height:100%;touch-action:none';
    container.appendChild(this.renderer.domElement);

    this.scene.background = new THREE.Color('#bfe8ff');
    this.scene.fog = new THREE.Fog('#d9f1ff', 45, 135);
    this.scene.add(new THREE.HemisphereLight('#ffffff', '#ffe6ee', 1.7));
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    Object.assign(this.sun.shadow.camera, { left: -32, right: 32, top: 32, bottom: -32, near: 1, far: 110 });
    this.scene.add(this.sun, this.sun.target);

    this.buildGround();
    this.buildFountain();
    this.buildClouds();
    this.buildPetals();
    this.buildNpcs();
    this.tapRing.visible = false;
    this.scene.add(this.tapRing, this.targetMarker);

    this.girl = createGirl(look);
    this.scene.add(this.girl.root);
    this.pet.castShadow = true;
    this.pet.scale.setScalar(0.62);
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
    if (!on) return;
    this.walkTarget = null;
    this.cameraYaw = this.desiredYaw();
    this.heading = Math.PI - this.cameraYaw;
    const beside = streetToWorld(this.cameraYaw, 0.2, -1.5);
    this.pet.position.set(this.position.x + beside.x, 0, this.position.z + beside.z);
    this.pet.rotation.y = this.heading;
  }

  setLook(look: WorldLook) {
    this.scene.remove(this.girl.root);
    this.girl.dispose();
    this.girl = createGirl(look);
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
        else sprite.position.set((place.x + place.door.x) / 2, 4.4, (place.z + place.door.z) / 2);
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
  }

  /** Trên mỗi con phố, camera nhìn dọc theo phố để hai dãy nhà luôn ở hai bên. */
  private desiredYaw() {
    const r = Math.hypot(this.position.x, this.position.z);
    if (r < PLAZA_RADIUS - 2) return 0;
    const bearing = Math.atan2(this.position.x, -this.position.z);
    return STREETS.reduce((best, s) =>
      Math.abs(angleDiff(s.angle, bearing)) < Math.abs(angleDiff(best.angle, bearing)) ? s : best
    ).angle;
  }

  private updateCamera(dt: number) {
    const ease = 1 - Math.exp(-dt * 2.6);
    // Chỉ xoay khi đang di chuyển, để hình không tự quay lúc bé đứng yên
    if (this.speed > 0.2) this.cameraYaw += angleDiff(this.desiredYaw(), this.cameraYaw) * ease;
    const narrow = this.camera.aspect < 0.8 ? 1.25 : 1;
    const back = this.portrait ? -4.6 * narrow : 12.5 * narrow;
    const up = this.portrait ? 1.9 : 8.2 * narrow;
    const offset = streetToWorld(this.cameraYaw, -back, 0);
    const goal = new THREE.Vector3(this.position.x + offset.x, up, this.position.z + offset.z);
    this.camera.position.lerp(goal, dt >= 1 ? 1 : 1 - Math.exp(-dt * 7));
    const ahead = streetToWorld(this.cameraYaw, this.portrait ? 0 : 3.5, 0);
    // Khi chọn quần áo, bảng chọn chiếm nửa dưới màn hình nên nhìn thấp xuống để mặt bé nằm ở nửa trên
    this.camera.lookAt(this.position.x + ahead.x, this.portrait ? (narrow > 1 ? 0 : 0.6) : 1.7, this.position.z + ahead.z);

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
    this.flat(new THREE.CircleGeometry(400, 48), '#8fd8f2', -1.2).receiveShadow = false;
    this.flat(new THREE.CircleGeometry(TOWN_RADIUS + 5, 72), '#fbeac4', -0.5);
    this.flat(new THREE.CircleGeometry(TOWN_RADIUS, 72), '#b5e6a2', 0);
    this.flat(new THREE.CircleGeometry(PLAZA_RADIUS + 0.7, 56), '#ffffff', 0.05);

    const dashes: THREE.BufferGeometry[] = [];
    for (const street of STREETS) {
      const shape = (half: number, end: number) => {
        const s = new THREE.Shape();
        s.moveTo(-half, 8);
        s.lineTo(-half, end);
        s.absarc(0, end, half, Math.PI, 0, true);
        s.lineTo(half, 8);
        return new THREE.ShapeGeometry(s, 20);
      };
      this.flat(shape(ROAD_HALF_WIDTH + 0.7, street.length), '#ffffff', 0.05).rotation.y = -street.angle;
      this.flat(shape(ROAD_HALF_WIDTH, street.length), '#ffe9d6', 0.1).rotation.y = -street.angle;
      for (let s = PLAZA_RADIUS + 3; s < street.length; s += 3) {
        const p = streetToWorld(street.angle, s, 0);
        dashes.push(new THREE.CircleGeometry(0.28, 12).rotateX(-Math.PI / 2).translate(p.x, 0.15, p.z));
      }
    }
    const dashMesh = new THREE.Mesh(mergeGeometries(dashes), new THREE.MeshLambertMaterial({ color: '#ffb9cb' }));
    this.scene.add(dashMesh);
    this.flat(new THREE.CircleGeometry(PLAZA_RADIUS, 56), '#ffe9d6', 0.12);
    this.flat(new THREE.RingGeometry(8.4, 9.2, 56), '#ffcad8', 0.16);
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
    const load = async (name: string) => (await loader.loadAsync(`${ASSET_URL}${name}.glb`)).scene;
    // Thiếu một mô hình thì thị trấn vẫn chơi được, nên chỉ ghi log chứ không dừng game
    const settle = async (names: readonly string[]) => {
      const results = await Promise.allSettled(names.map(load));
      return results.map((r, i) => {
        if (r.status === 'rejected') console.error(`Không tải được mô hình ${names[i]}`, r.reason);
        return r.status === 'fulfilled' ? r.value : null;
      });
    };
    const [houses, bigHouses, nature, palette] = await Promise.all([
      settle(HOUSE_MODELS.map((m) => `house-${m}`)),
      settle(['house-e', 'house-t']),
      settle(NATURE_MODELS),
      new THREE.ImageLoader().loadAsync(`${ASSET_URL}colormap.png`).catch(() => null),
    ]);
    if (this.disposed) return;
    this.placeHouses(houses, bigHouses, palette);
    this.placeNature(Object.fromEntries(NATURE_MODELS.map((n, i) => [n, nature[i]])) as Record<NatureModel, THREE.Group | null>);
  }

  private placeHouses(houses: (THREE.Group | null)[], bigHouses: (THREE.Group | null)[], palette: HTMLImageElement | null) {
    const materials = STREETS.map(
      (s) => new THREE.MeshLambertMaterial(palette ? { map: recolorPalette(palette, s.roof) } : { color: s.roof })
    );
    const shopMaterial = new THREE.MeshLambertMaterial(palette ? { map: recolorPalette(palette, '#ff7fb0') } : { color: '#ff7fb0' });
    PLACES.forEach((place, i) => {
      const list = place.kind === 'house' ? houses : bigHouses;
      const model = list[(i * 3 + place.street) % list.length];
      if (!model) return;
      const house = model.clone();
      house.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        o.material = place.kind === 'shop' ? shopMaterial : materials[place.street];
        o.castShadow = true;
        o.receiveShadow = true;
      });
      house.position.set(place.x, 0, place.z);
      house.rotation.y = place.rotation;
      house.scale.setScalar(place.scale);
      house.userData.placeId = place.id;
      this.pickables.push(house);
      this.scene.add(house);
    });
  }

  private placeNature(models: Record<NatureModel, THREE.Group | null>) {
    const rng = seededRandom(42);
    const spots = new Map<NatureModel, { x: number; z: number; scale: number; rotation: number; tint?: string }[]>();
    const add = (name: NatureModel, x: number, z: number, scale: number, rotation = rng() * 6.28, tint?: string) => {
      const list = spots.get(name) ?? [];
      list.push({ x, z, scale, rotation, tint });
      spots.set(name, list);
    };
    const isFree = (x: number, z: number, gap: number) =>
      Math.hypot(x, z) > PLAZA_RADIUS + 1.5 &&
      PLACES.every((p) => Math.hypot(p.x - x, p.z - z) > p.radius + gap && Math.hypot(p.door.x - x, p.door.z - z) > 3) &&
      STREETS.every((s) => {
        const along = Math.sin(s.angle) * x - Math.cos(s.angle) * z;
        const across = Math.cos(s.angle) * x + Math.sin(s.angle) * z;
        return along < 0 || along > s.length + 5 || Math.abs(across) > ROAD_HALF_WIDTH + 0.9 + gap * 0.4;
      });
    const nearestStreet = (x: number, z: number) => {
      const bearing = Math.atan2(x, -z);
      return STREETS.reduce((a, b) => (Math.abs(angleDiff(b.angle, bearing)) < Math.abs(angleDiff(a.angle, bearing)) ? b : a));
    };
    const scatter = (count: number, gap: number, place: (x: number, z: number) => void) => {
      for (let i = 0; i < count; i++) {
        const a = rng() * Math.PI * 2;
        const r = 16 + Math.sqrt(rng()) * (TOWN_RADIUS - 19);
        const x = Math.sin(a) * r;
        const z = Math.cos(a) * r;
        if (isFree(x, z, gap)) place(x, z);
      }
    };
    const trees: NatureModel[] = ['tree-default', 'tree-fat', 'tree-oak'];
    scatter(300, 1.7, (x, z) => add(trees[Math.floor(rng() * 3)], x, z, 2.6 + rng() * 1.4, undefined, nearestStreet(x, z).blossom));
    const flowers: NatureModel[] = ['flower-red-a', 'flower-purple-a', 'flower-yellow-a'];
    scatter(480, 0.3, (x, z) => add(flowers[Math.floor(rng() * 3)], x, z, 2.6 + rng()));
    scatter(110, 0.6, (x, z) => add('plant-bush', x, z, 3 + rng() * 1.5));
    scatter(50, 0.4, (x, z) => add('mushroom-red-group', x, z, 2.4 + rng()));
    // Vòng hoa quanh đài phun nước và hàng rào giữa các nhà
    for (let i = 0; i < 20; i++) {
      const a = (i / 20) * Math.PI * 2;
      add(flowers[i % 3], Math.sin(a) * 4.5, Math.cos(a) * 4.5, 2.6);
    }
    for (const place of PLACES) {
      if (place.kind !== 'house') continue;
      const { angle } = STREETS[place.street];
      const along = Math.sin(angle) * place.x - Math.cos(angle) * place.z;
      const side = Math.sign(Math.cos(angle) * place.x + Math.sin(angle) * place.z);
      const p = streetToWorld(angle, along + 4.25, side * (ROAD_HALF_WIDTH + 2));
      add('fence-simple', p.x, p.z, 2.4, -angle);
    }

    const matrix = new THREE.Matrix4();
    const up = new THREE.Vector3(0, 1, 0);
    for (const [name, list] of spots) {
      const model = models[name];
      if (!model) continue;
      model.updateMatrixWorld(true);
      model.traverse((o) => {
        if (!(o instanceof THREE.Mesh)) return;
        const source = o.material as THREE.MeshStandardMaterial;
        const isLeaf = source.name === 'leafsGreen';
        const color = isLeaf ? '#ffffff' : (NATURE_COLORS[source.name] ?? `#${source.color.getHexString()}`);
        const mesh = new THREE.InstancedMesh(o.geometry, new THREE.MeshLambertMaterial({ color }), list.length);
        list.forEach((spot, i) => {
          matrix.compose(
            new THREE.Vector3(spot.x, 0, spot.z),
            new THREE.Quaternion().setFromAxisAngle(up, spot.rotation),
            new THREE.Vector3().setScalar(spot.scale)
          );
          mesh.setMatrixAt(i, matrix.multiply(o.matrixWorld));
          if (isLeaf) mesh.setColorAt(i, new THREE.Color(spot.tint));
        });
        mesh.castShadow = name.startsWith('tree') || name === 'fence-simple';
        mesh.receiveShadow = true;
        this.scene.add(mesh);
      });
    }
  }
}

const NATURE_COLORS: Record<string, string> = {
  woodBark: '#c99a7c', wood: '#ffffff', woodDark: '#ffe3ea', grass: '#8fd28a',
  colorRed: '#ff8fae', colorPurple: '#c3a2f5', colorYellow: '#ffd76a', _defaultMat: '#fff6e8',
};

/** Bảng màu gốc có mái xanh lá và viền xám đậm; đổi sang màu mái của phố và viền nâu hồng cho dịu. */
function recolorPalette(image: HTMLImageElement, roof: string) {
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const ctx = canvas.getContext('2d')!;
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const roofColor = new THREE.Color(roof).convertLinearToSRGB();
  const d = pixels.data;
  for (let i = 0; i < d.length; i += 4) {
    const [r, g, b] = [d[i], d[i + 1], d[i + 2]];
    const light = (r + g + b) / 3;
    const saturation = Math.max(r, g, b) - Math.min(r, g, b);
    let target: [number, number, number] | null = null;
    let shade = 1;
    if (g > r + 25 && g > b + 15) {
      target = [roofColor.r * 255, roofColor.g * 255, roofColor.b * 255];
      shade = Math.min(1.08, 0.55 + light / 300);
    } else if (saturation < 50 && light < 165) {
      target = [238, 198, 188];
      shade = 0.72 + light / 350;
    }
    if (target) for (let c = 0; c < 3; c++) d[i + c] = Math.min(255, target[c] * shade);
  }
  ctx.putImageData(pixels, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.flipY = false;
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function petalTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 32;
  const ctx = canvas.getContext('2d')!;
  ctx.translate(16, 16);
  ctx.rotate(0.6);
  ctx.fillStyle = '#ffc4d8';
  ctx.beginPath();
  ctx.ellipse(0, 0, 13, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function drawSign(place: Place, stars?: number) {
  const isHouse = place.kind === 'house';
  const canvas = document.createElement('canvas');
  canvas.width = isHouse ? 256 : 512;
  canvas.height = isHouse ? 128 : 152;
  const { width: w, height: h } = canvas;
  const ctx = canvas.getContext('2d')!;
  const done = stars === 3;
  ctx.fillStyle = done ? '#fff3bf' : '#ffffff';
  ctx.strokeStyle = done ? '#ffc53d' : STREETS[place.street].roof;
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.roundRect(8, 8, w - 16, h - 16, 44);
  ctx.fill();
  ctx.stroke();
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#5a3d4c';
  if (isHouse) {
    ctx.font = '800 46px Quicksand, Nunito, sans-serif';
    ctx.fillText(`${place.icon} ${place.number}`, w / 2, 45);
    ctx.font = '30px sans-serif';
    for (let i = 0; i < 3; i++) {
      ctx.globalAlpha = i < (stars ?? 0) ? 1 : 0.22;
      ctx.fillText('⭐', w / 2 + (i - 1) * 42, 92);
    }
  } else {
    ctx.font = '800 50px Quicksand, Nunito, sans-serif';
    ctx.fillText(`${place.icon} ${place.name}`, w / 2, h / 2 + 3, w - 50);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}
