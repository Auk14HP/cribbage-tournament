import { outlineColour } from '../drawing';

// The sunflower's petals, front and back, and its seed head, lit and its seeds.
const sunflowerColours = {
	petal: '#ffc928',
	petalBack: '#e89a14',
	head: '#6b3f1d',
	seed: '#3f2410',
};

// How many petals are in each of the sunflower's two rings.
const petalCount = 14;

/*
 * Returns the petals of one ring, each a pointed oval round the place given, turned by the share
 * given.
 */
const listPetals = (cx: number, cy: number, length: number, turn: number) =>
	Array.from({ length: petalCount }, (_, petal) => ({
		angle: ((petal + turn) * 360) / petalCount,
		d: `M${cx} ${cy} C ${cx - length * 0.22} ${cy - length * 0.4}, ${cx - length * 0.14} ${cy - length * 0.85}, ${cx} ${cy - length} C ${cx + length * 0.14} ${cy - length * 0.85}, ${cx + length * 0.22} ${cy - length * 0.4}, ${cx} ${cy} Z`,
	}));

/*
 * A sunflower's head, centred on the place given, its petals the length given: a back ring of
 * deeper petals, a front ring of yellow ones, and a brown seed head speckled with seeds, its right
 * side in shade. Flat, so no glint.
 */
export const SunflowerHeadDrawing = ({
	cx,
	cy,
	petal,
}: {
	cx: number;
	cy: number;
	petal: number;
}) => {
	const line = petal * 0.06;
	const headRadius = petal * 0.48;
	const seeds = [0.2, 0.55, 0.8].flatMap((share, ring) =>
		Array.from({ length: 4 + ring * 4 }, (_, seed) => {
			const angle = ((seed + ring * 0.5) * 2 * Math.PI) / (4 + ring * 4);
			return {
				x: Number((cx + headRadius * share * Math.sin(angle)).toFixed(2)),
				y: Number((cy - headRadius * share * Math.cos(angle)).toFixed(2)),
			};
		}),
	);
	return (
		<g>
			{[
				{ turn: 0.5, fill: sunflowerColours.petalBack },
				{ turn: 0, fill: sunflowerColours.petal },
			].map(({ turn, fill }) =>
				listPetals(cx, cy, petal, turn).map(({ angle, d }) => (
					<path
						key={`${turn} ${angle}`}
						d={d}
						transform={`rotate(${angle} ${cx} ${cy})`}
						fill={fill}
						stroke={outlineColour}
						strokeWidth={line}
						strokeLinejoin="round"
					/>
				)),
			)}
			<circle cx={cx} cy={cy} r={headRadius} fill={sunflowerColours.head} />
			<path
				d={`M${cx} ${cy - headRadius} A ${headRadius} ${headRadius} 0 0 1 ${cx} ${cy + headRadius} A ${headRadius * 0.6} ${headRadius} 0 0 0 ${cx} ${cy - headRadius} Z`}
				fill={sunflowerColours.seed}
				opacity="0.6"
			/>
			{seeds.map(({ x, y }) => (
				<circle
					key={`${x} ${y}`}
					cx={x}
					cy={y}
					r={headRadius * 0.08}
					fill={sunflowerColours.seed}
				/>
			))}
			<circle
				cx={cx}
				cy={cy}
				r={headRadius}
				fill="none"
				stroke={outlineColour}
				strokeWidth={line}
			/>
		</g>
	);
};

// The greens of the sunflower's stem and leaves, lit and in shade.
const stemGreens = { stem: '#4f8f32', leaf: '#6cb446', leafShade: '#4f8f32' };

/*
 * A sunflower standing tall: its head, turned a little toward the light, on a thick stem with a
 * broad leaf either side. Drawn in a picture 80 wide and 110 high.
 */
export const SunflowerDrawing = () => (
	<>
		<ellipse cx="40" cy="106" rx="20" ry="3" fill="#000000" opacity="0.3" />
		<path
			d="M40 40 Q 36 76 40 104"
			fill="none"
			stroke={outlineColour}
			strokeWidth="8"
			strokeLinecap="round"
		/>
		<path
			d="M40 40 Q 36 76 40 104"
			fill="none"
			stroke={stemGreens.stem}
			strokeWidth="5"
			strokeLinecap="round"
		/>
		<path
			d="M39 78 C 26 64, 8 66, 4 72 C 14 82, 28 84, 39 78 Z"
			fill={stemGreens.leaf}
			stroke={outlineColour}
			strokeWidth="1.6"
			strokeLinejoin="round"
		/>
		<path
			d="M39 70 C 52 56, 70 58, 76 64 C 66 74, 52 76, 39 70 Z"
			fill={stemGreens.leafShade}
			stroke={outlineColour}
			strokeWidth="1.6"
			strokeLinejoin="round"
		/>
		<SunflowerHeadDrawing cx={40} cy={36} petal={34} />
	</>
);

// The sunflower beside a title, the box's full height.
export const Sunflower = () => (
	<svg viewBox="0 0 80 110" className="h-full overflow-visible">
		<SunflowerDrawing />
	</svg>
);
