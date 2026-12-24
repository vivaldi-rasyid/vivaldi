// The maths of the floating shelf. Nothing in here touches the page.

export const KEYS = ['x', 'y', 'z', 'rx', 'ry', 'rz', 's', 'o', 'open'] as const
export type Pose = Record<(typeof KEYS)[number], number>

const STIFF: Pose = { x: 120, y: 120, z: 140, rx: 160, ry: 160, rz: 120, s: 170, o: 90, open: 70 }
const DAMP: Pose = { x: 17, y: 17, z: 20, rx: 18, ry: 18, rz: 15, s: 21, o: 19, open: 15 }

/** Moves a pose towards its goal as a damped spring. Returns true once it has come to rest. */
export function spring(pose: Pose, speed: Pose, goal: Pose, seconds: number): boolean {
  const step = Math.min(seconds, 0.033) / 4
  let rest = true
  for (const key of KEYS) {
    for (let i = 0; i < 4; i++) {
      speed[key] += (STIFF[key] * (goal[key] - pose[key]) - DAMP[key] * speed[key]) * step
      pose[key] += speed[key] * step
    }
    const small = key === 's' || key === 'o' || key === 'open' ? 0.002 : 0.1
    if (Math.abs(goal[key] - pose[key]) > small || Math.abs(speed[key]) > small * 5) rest = false
  }
  return rest
}

const SAMPLES = 720
const power = (n: number) => Math.sign(n) * Math.sqrt(Math.abs(n))

/** A rounded rectangle that can be walked at an even speed: `at(0..1)` gives a point on it. */
export function ring(cx: number, cy: number, rx: number, ry: number) {
  const points: [number, number][] = []
  const length = [0]
  for (let i = 0; i <= SAMPLES; i++) {
    const angle = (i / SAMPLES) * Math.PI * 2
    points.push([cx + rx * power(Math.cos(angle)), cy + ry * power(Math.sin(angle))])
    if (i) length.push(length[i - 1] + Math.hypot(points[i][0] - points[i - 1][0], points[i][1] - points[i - 1][1]))
  }
  return {
    length: length[SAMPLES],
    at(turn: number): [number, number] {
      const target = (((turn % 1) + 1) % 1) * length[SAMPLES]
      let low = 0, high = SAMPLES
      while (high - low > 1) {
        const middle = (low + high) >> 1
        if (length[middle] <= target) low = middle
        else high = middle
      }
      const part = (target - length[low]) / (length[high] - length[low] || 1)
      return [points[low][0] + (points[high][0] - points[low][0]) * part, points[low][1] + (points[high][1] - points[low][1]) * part]
    },
  }
}

export interface Box { x: number; y: number; w: number; h: number }

/** Pushes a book out of the text block, the short way. `w` and `h` are half sizes. */
export function clear(x: number, y: number, w: number, h: number, box: Box): [number, number] {
  const dx = x - box.x, dy = y - box.y
  const overX = box.w + w - Math.abs(dx), overY = box.h + h - Math.abs(dy)
  if (overX <= 0 || overY <= 0) return [x, y]
  return overX < overY ? [x + overX * (dx < 0 ? -1 : 1), y] : [x, y + overY * (dy < 0 ? -1 : 1)]
}

/** On a phone there is no room beside the text, so books pass above it one way and below it the other. */
export function lanes(turn: number, width: number, book: number, top: number, bottom: number): [number, number] {
  const t = ((turn % 1) + 1) % 1
  const way = width + book * 1.6
  return t < 0.5 ? [t * 2 * way - book * 0.8, top] : [width + book * 0.8 - (t - 0.5) * 2 * way, bottom]
}
