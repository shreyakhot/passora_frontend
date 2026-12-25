import Image from "next/image";
import { Check } from "lucide-react";

const PHOTO_CHECKS = ["Background replaced", "Face centred", "Head size checked"];

/**
 * Drawing area of the guides. 1 mm = 9 units, so the 35 × 45 mm photo is
 * 315 × 405 and the guide lines stay to scale.
 */
const VIEW = { width: 448, height: 485 };
const PHOTO = { x: 60, y: 52, width: 315, height: 405 };
/** Crown and chin of the person in the photo (33 mm apart). */
const CROWN_Y = 79;
const CHIN_Y = 377;

const percent = (value: number, total: number) => `${(value / total) * 100}%`;

/** Homepage sample photo with size guides drawn in the brand colour. */
export default function HeroPhoto() {
  const right = PHOTO.x + PHOTO.width;
  const bottom = PHOTO.y + PHOTO.height;
  const centreX = PHOTO.x + PHOTO.width / 2;
  const centreY = PHOTO.y + PHOTO.height / 2;
  const headY = (CROWN_Y + CHIN_Y) / 2;

  return (
    <figure className="m-0 overflow-hidden rounded-2xl border border-brand-200 bg-white">
      <div
        className="relative bg-brand-50"
        style={{ aspectRatio: `${VIEW.width} / ${VIEW.height}` }}
      >
        <div
          className="absolute overflow-hidden rounded-sm bg-white ring-1 ring-brand-200"
          style={{
            left: percent(PHOTO.x, VIEW.width),
            top: percent(PHOTO.y, VIEW.height),
            width: percent(PHOTO.width, VIEW.width),
            height: percent(PHOTO.height, VIEW.height),
          }}
        >
          <Image
            src="/images/passport-photo-example-35x45.webp"
            alt="Example 35 × 45 mm passport photo on a plain white background, with the head measuring between 32 and 36 mm"
            fill
            priority
            sizes="(max-width: 1024px) 270px, 315px"
            className="object-cover"
          />
        </div>

        <svg
          viewBox={`0 0 ${VIEW.width} ${VIEW.height}`}
          className="absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <defs>
            <marker
              id="hero-photo-arrow"
              viewBox="0 0 8 8"
              refX="8"
              refY="4"
              markerWidth="8"
              markerHeight="8"
              markerUnits="userSpaceOnUse"
              orient="auto-start-reverse"
            >
              <path d="M0 0.5 8 4 0 7.5Z" className="fill-brand-600" />
            </marker>
          </defs>

          {/* Extension lines at the photo edges */}
          <g className="stroke-brand-400" strokeWidth="1">
            <path d={`M${PHOTO.x} 20V${PHOTO.y - 5}M${right} 20V${PHOTO.y - 5}`} />
            <path d={`M20 ${PHOTO.y}H${PHOTO.x - 5}M20 ${bottom}H${PHOTO.x - 5}`} />
          </g>

          {/* Crown and chin guides across the photo */}
          <path
            d={`M${centreX} ${CROWN_Y}H424M${centreX} ${CHIN_Y}H424`}
            className="stroke-brand-500"
            strokeWidth="1.5"
            strokeDasharray="6 4"
          />

          {/* Dimension lines */}
          <g
            className="stroke-brand-600"
            strokeWidth="1.5"
            markerStart="url(#hero-photo-arrow)"
            markerEnd="url(#hero-photo-arrow)"
          >
            <path d={`M${PHOTO.x} 28H${right}`} />
            <path d={`M28 ${PHOTO.y}V${bottom}`} />
            <path d={`M412 ${CROWN_Y}V${CHIN_Y}`} />
          </g>

          {/* Labels, each on a gap in its line */}
          <g className="fill-brand-50">
            <rect x={centreX - 36} y="18" width="72" height="20" />
            <rect x="18" y={centreY - 36} width="20" height="72" />
            <rect x="402" y={headY - 78} width="20" height="156" />
          </g>
          <g
            className="fill-brand-700 font-sans text-[14px] font-bold"
            textAnchor="middle"
            dominantBaseline="central"
          >
            <text x={centreX} y="28">
              35 mm
            </text>
            <text transform={`translate(28 ${centreY}) rotate(-90)`}>45 mm</text>
            <text transform={`translate(412 ${headY}) rotate(-90)`}>
              Head 32–36 mm
            </text>
          </g>
        </svg>
      </div>

      <figcaption className="border-t border-brand-200 px-3 py-3">
        <ul className="m-0 flex list-none justify-between gap-x-2 p-0 text-center text-[11px] font-semibold leading-tight text-ink-800 sm:justify-center sm:gap-x-5 sm:text-xs">
          {PHOTO_CHECKS.map((label) => (
            <li
              key={label}
              className="flex flex-1 flex-col items-center gap-1 sm:flex-none sm:flex-row sm:gap-1.5"
            >
              <Check
                className="h-4 w-4 shrink-0 text-brand-600"
                aria-hidden="true"
              />
              {label}
            </li>
          ))}
        </ul>
      </figcaption>
    </figure>
  );
}
