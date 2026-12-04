import { OutlinedLines } from '../OutlinedLines';

// The pretzel's baked brown, its paler sheen along the top of the dough, and its salt.
const pretzelColours = { dough: '#a8642a', sheen: '#cf8a45', salt: '#ffffff' };

// The rope of dough: two loops from the bottom, their arms crossing to the ends.
const ropes = [
	'M55 92 C 14 92, 6 42, 32 28 C 52 18, 64 46, 44 66',
	'M55 92 C 96 92, 104 42, 78 28 C 58 18, 46 46, 66 66',
	'M44 66 L 66 92',
	'M66 66 L 44 92',
];

// Where the salt crystals sit on the dough, and how each is turned.
const saltCrystals = [
	{ x: 24, y: 40, turn: 20 },
	{ x: 36, y: 24, turn: -15 },
	{ x: 80, y: 32, turn: 35 },
	{ x: 92, y: 54, turn: 10 },
	{ x: 18, y: 62, turn: -30 },
	{ x: 30, y: 84, turn: 25 },
	{ x: 82, y: 82, turn: -20 },
	{ x: 55, y: 80, turn: 40 },
];

/*
 * A soft pretzel: a thick rope of brown dough knotted into its two loops, a paler sheen along
 * the dough, and white salt crystals. Baked, not glossy, so no glint. Drawn in a picture 110
 * wide and 110 high, on its floor.
 */
export const PretzelDrawing = () => (
	<>
		<ellipse cx="55" cy="106" rx="40" ry="3" fill="#000000" opacity="0.3" />
		<OutlinedLines
			lines={ropes.map((d) => ({ d, colour: pretzelColours.dough }))}
			width={13}
			outlineWidth={17}
		/>
		{ropes.map((d) => (
			<path
				key={d}
				d={d}
				transform="translate(-1 -2)"
				fill="none"
				stroke={pretzelColours.sheen}
				strokeWidth="4"
				strokeLinecap="round"
			/>
		))}
		{saltCrystals.map(({ x, y, turn }) => (
			<rect
				key={`${x} ${y}`}
				x={x - 1.6}
				y={y - 1.6}
				width="3.2"
				height="3.2"
				rx="0.6"
				fill={pretzelColours.salt}
				transform={`rotate(${turn} ${x} ${y})`}
			/>
		))}
	</>
);

// The pretzel beside a title, the box's full height.
export const Pretzel = () => (
	<svg viewBox="0 0 110 110" className="h-full overflow-visible">
		<PretzelDrawing />
	</svg>
);
