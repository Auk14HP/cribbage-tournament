import { describeRightShade, outlineColour } from '../drawing';

// The sun's yellow, lit and in shade, and its rays' orange.
const sunColours = { lit: '#ffd84d', shade: '#f2b72a', ray: '#ff9f2e' };

// How many rays the sun has, alternately long and short.
const rayCount = 12;

// Returns the rays round a sun of the radius given, centred on the place given, as one path.
const describeRays = (cx: number, cy: number, radius: number) =>
	Array.from({ length: rayCount }, (_, ray) => {
		const angle = (ray * 2 * Math.PI) / rayCount;
		const reach = radius * (ray % 2 === 0 ? 1.55 : 1.35);
		const halfBase = Math.PI / rayCount / 1.6;
		const baseDistance = radius * 0.9;
		const describePoint = ({ distance, turn }: { distance: number; turn: number }) =>
			`${(cx + distance * Math.sin(turn)).toFixed(2)} ${(cy - distance * Math.cos(turn)).toFixed(2)}`;
		const baseStart = describePoint({ distance: baseDistance, turn: angle - halfBase });
		const tip = describePoint({ distance: reach, turn: angle });
		const baseEnd = describePoint({ distance: baseDistance, turn: angle + halfBase });
		return `M${baseStart} L${tip} L${baseEnd} Z`;
	}).join(' ');

/*
 * The sun: a yellow disc, its right side in shade, ringed by pointed orange rays, centred on the
 * place given at the radius given, wearing sunglasses whose glossy lenses catch a glint.
 */
export const SunDrawing = ({ cx, cy, radius }: { cx: number; cy: number; radius: number }) => {
	const outlineWidth = radius * 0.06;
	return (
		<g>
			<path
				d={describeRays(cx, cy, radius)}
				fill={sunColours.ray}
				stroke={outlineColour}
				strokeWidth={outlineWidth}
				strokeLinejoin="round"
			/>
			<circle cx={cx} cy={cy} r={radius} fill={sunColours.lit} />
			<path d={describeRightShade({ cx, cy, radius })} fill={sunColours.shade} />
			<circle
				cx={cx}
				cy={cy}
				r={radius}
				fill="none"
				stroke={outlineColour}
				strokeWidth={outlineWidth}
			/>
			<g transform={`translate(${cx} ${cy}) scale(${radius / 30})`}>
				<path d="M-22 -6 H22" stroke={outlineColour} strokeWidth="2.4" />
				<path
					d="M-20 -6 H-3 C -3 6, -18 8, -20 -6 Z M3 -6 H20 C 20 8, 4 6, 3 -6 Z"
					fill="#1c1f24"
				/>
				<path
					d="M-16 -3 L-11 -3 M7 -3 L12 -3"
					stroke="#ffffff"
					strokeWidth="1.8"
					strokeLinecap="round"
					opacity="0.7"
				/>
				<path
					d="M-10 12 Q 0 19 10 12"
					fill="none"
					stroke={outlineColour}
					strokeWidth="2.4"
					strokeLinecap="round"
				/>
			</g>
		</g>
	);
};

// The sun beside a title, the box's full height.
export const Sun = () => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<SunDrawing cx={50} cy={50} radius={30} />
	</svg>
);
