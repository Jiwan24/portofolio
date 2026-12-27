import { cn } from "@/lib/utils";

type ContourVariant = "hero" | "a" | "b" | "c";

interface ContoursProps {
  variant?: ContourVariant;
  className?: string;
}

const VIEW_WIDTH = 1440;
const VIEW_HEIGHT = 900;

const RING_CONFIG: Record<
  ContourVariant,
  {
    centers: Array<{ x: number; y: number; from: number; to: number; step: number }>;
    seed: number;
  }
> = {
  hero: {
    centers: [{ x: 90, y: 905, from: 110, to: 1500, step: 48 }],
    seed: 1.3,
  },
  a: {
    centers: [{ x: 1390, y: 170, from: 90, to: 1650, step: 52 }],
    seed: 2.1,
  },
  b: {
    centers: [{ x: 70, y: 840, from: 100, to: 1620, step: 54 }],
    seed: 0.7,
  },
  c: {
    centers: [
      { x: 720, y: -160, from: 120, to: 980, step: 56 },
      { x: 60, y: 920, from: 160, to: 640, step: 56 },
    ],
    seed: 3.4,
  },
};

function ringPath(
  cx: number,
  cy: number,
  radius: number,
  seed: number,
  ringIndex: number,
): string {
  const points: Array<[number, number]> = [];
  const count = 64;
  const phase = seed + ringIndex * 0.08;

  for (let index = 0; index < count; index += 1) {
    const angle = (index / count) * Math.PI * 2;
    const wobble =
      1 +
      0.1 * Math.sin(3 * angle + phase) +
      0.06 * Math.sin(5 * angle - phase * 1.4) +
      0.04 * Math.cos(2 * angle + phase * 0.7);
    const currentRadius = radius * wobble;
    points.push([
      cx + Math.cos(angle) * currentRadius * 1.14,
      cy + Math.sin(angle) * currentRadius * 0.9,
    ]);
  }

  const format = (value: number) => value.toFixed(1);
  let path = `M${format(points[0][0])} ${format(points[0][1])}`;

  for (let index = 0; index < count; index += 1) {
    const previous = points[(index - 1 + count) % count];
    const current = points[index];
    const next = points[(index + 1) % count];
    const afterNext = points[(index + 2) % count];

    const control1X = current[0] + (next[0] - previous[0]) / 6;
    const control1Y = current[1] + (next[1] - previous[1]) / 6;
    const control2X = next[0] - (afterNext[0] - current[0]) / 6;
    const control2Y = next[1] - (afterNext[1] - current[1]) / 6;

    path += ` C${format(control1X)} ${format(control1Y)} ${format(control2X)} ${format(control2Y)} ${format(next[0])} ${format(next[1])}`;
  }

  return `${path} Z`;
}

function buildPaths(variant: ContourVariant): string[] {
  const config = RING_CONFIG[variant];
  const paths: string[] = [];
  let ringIndex = 0;

  for (const center of config.centers) {
    for (let radius = center.from; radius <= center.to; radius += center.step) {
      paths.push(
        ringPath(center.x, center.y, radius, config.seed, ringIndex),
      );
      ringIndex += 1;
    }
  }

  return paths;
}

const PATHS: Record<ContourVariant, string[]> = {
  hero: buildPaths("hero"),
  a: buildPaths("a"),
  b: buildPaths("b"),
  c: buildPaths("c"),
};

export function Contours({ variant = "a", className }: ContoursProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={cn("contours", className)}
      viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`}
      preserveAspectRatio="xMidYMid slice"
    >
      {PATHS[variant].map((path, index) => (
        <path key={index} d={path} />
      ))}
    </svg>
  );
}
