// Hoa văn vẽ bằng canvas và đổi màu bảng màu của các bộ mô hình.
import * as THREE from 'three';
import { Place, STREETS } from './layout';

function toTexture(canvas: HTMLCanvasElement) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createCanvas(width: number, height = width) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return { canvas, ctx: canvas.getContext('2d')! };
}

const hexToRgb = (hex: string): [number, number, number] => {
  const n = Number.parseInt(hex.slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

type Recolor = (r: number, g: number, b: number) => [number, number, number];

/** Tạo bản màu mới từ bảng màu gốc của bộ mô hình (three.js đọc UV của glTF với flipY = false). */
export function recolor(image: HTMLImageElement, change: Recolor) {
  const { canvas, ctx } = createCanvas(image.width, image.height);
  ctx.drawImage(image, 0, 0);
  const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const d = pixels.data;
  for (let i = 0; i < d.length; i += 4) d.set(change(d[i], d[i + 1], d[i + 2]), i);
  ctx.putImageData(pixels, 0, 0);
  const texture = toTexture(canvas);
  texture.flipY = false;
  return texture;
}

const scale = (color: string, shade: number): [number, number, number] =>
  hexToRgb(color).map((c) => Math.min(255, c * shade)) as [number, number, number];

/** Nhà phố Kenney: mái xanh lá → `roof`, tường trắng → `wall`, viền xám → nâu hồng. */
export const townPalette = (roof: string, wall: string): Recolor => (r, g, b) => {
  const light = (r + g + b) / 3;
  const saturation = Math.max(r, g, b) - Math.min(r, g, b);
  if (g > r + 25 && g > b + 15) return scale(roof, Math.min(1.08, 0.55 + light / 300));
  if (saturation < 50 && light < 165) return scale('#fff4ec', 0.72 + light / 500);
  if (saturation < 50) return scale(wall, 0.72 + light / 850);
  return [r, g, b];
};

/** Nhà cổ tích KayKit: mái xanh dương → `roof`, đá xám → `stone`, gỗ nâu sáng hơn. */
export const fairyPalette = (roof: string, stone: string): Recolor => (r, g, b) => {
  const max = Math.max(r, g, b);
  const saturation = max - Math.min(r, g, b);
  if (b > r + 40 && b > g + 10) return scale(roof, 0.78 + max / 800);
  if (saturation < 32 && max > 60) return scale(stone, 0.76 + max / 1000);
  if (r > g && g > b && r < 210) return [r * 0.62 + 96, g * 0.62 + 84, b * 0.62 + 78];
  return [r, g, b];
};

/** Cây KayKit: lá xanh → màu hoa của phố, vẫn giữ chuyển màu sáng xuống tối. */
export const leafPalette = (leaf: string): Recolor => (r, g, b) =>
  g > r + 10 && g > b - 10 ? scale(leaf, 0.66 + g / 560) : [r * 0.85 + 35, g * 0.85 + 30, b * 0.85 + 28];

/** Lát đá cuội bo tròn, lặp liền mạch. Vẽ gần trắng để nhân với màu riêng của từng phố. */
export function pavingTexture() {
  const size = 512;
  const { canvas, ctx } = createCanvas(size);
  ctx.fillStyle = '#e9dcd6';
  ctx.fillRect(0, 0, size, size);
  const rows = 8;
  const cell = size / rows;
  const tints = ['#ffffff', '#fff6f1', '#f9efea', '#ffffff', '#f4e8e3'];
  for (let y = 0; y < rows; y++) {
    for (let x = -1; x < rows; x++) {
      const px = (x + (y % 2) * 0.5) * cell;
      const tint = tints[(((x + rows) % rows) * 3 + y * 7) % tints.length];
      for (const wrapped of [px, px + size]) {
        ctx.fillStyle = tint;
        ctx.beginPath();
        ctx.roundRect(wrapped + 3, y * cell + 3, cell - 6, cell - 6, 17);
        ctx.fill();
      }
    }
  }
  const texture = toTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

/** Thảm cỏ có mảng đậm nhạt và lá cỏ nhỏ. */
export function grassTexture(rng: () => number) {
  const size = 512;
  const { canvas, ctx } = createCanvas(size);
  ctx.fillStyle = '#a9dd8c';
  ctx.fillRect(0, 0, size, size);
  const wrapped = (x: number, y: number, draw: (x: number, y: number) => void) => {
    for (const ox of [-size, 0, size]) for (const oy of [-size, 0, size]) draw(x + ox, y + oy);
  };
  for (let i = 0; i < 26; i++) {
    const radius = 40 + rng() * 60;
    const color = i % 2 ? '186,232,150' : '146,208,126';
    wrapped(rng() * size, rng() * size, (x, y) => {
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
      gradient.addColorStop(0, `rgba(${color},0.75)`);
      gradient.addColorStop(1, `rgba(${color},0)`);
      ctx.fillStyle = gradient;
      ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
    });
  }
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < 260; i++) {
    ctx.strokeStyle = i % 3 ? 'rgba(120,190,104,0.55)' : 'rgba(214,246,176,0.8)';
    const lean = (rng() - 0.5) * 8;
    wrapped(rng() * size, rng() * size, (x, y) => {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + lean, y - 10);
      ctx.stroke();
    });
  }
  const texture = toTexture(canvas);
  texture.wrapS = texture.wrapT = THREE.RepeatWrapping;
  texture.anisotropy = 8;
  return texture;
}

export function petalTexture() {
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

type SignSubject = Pick<Place, 'street' | 'icon' | 'name'> & ({ kind: 'house'; number: number } | { kind: 'school' | 'pairs' | 'shop' | 'street' });

export function drawSign(place: SignSubject, stars?: number) {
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
