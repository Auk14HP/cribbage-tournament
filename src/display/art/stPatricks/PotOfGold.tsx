import { outlineColour } from '../drawing';

// The golds of a coin, lit and in shade.
const gold = { lit: '#ffcc33', shade: '#d9a10f' };

// The coins heaped above the pot's rim, back row first, so each in front overlaps those behind.
const coins = [
	{ cx: 36, cy: 34 },
	{ cx: 52, cy: 30 },
	{ cx: 66, cy: 35 },
	{ cx: 28, cy: 42 },
	{ cx: 44, cy: 40 },
	{ cx: 60, cy: 41 },
	{ cx: 74, cy: 43 },
];

// One gold coin, round and glossy, so it has a glint.
const Coin = ({ cx, cy }: { cx: number; cy: number }) => (
	<g>
		<circle cx={cx} cy={cy} r="8" fill={gold.lit} />
		<path
			d={`M${cx} ${cy - 8} A 8 8 0 0 1 ${cx} ${cy + 8} A 4.5 8 0 0 0 ${cx} ${cy - 8} Z`}
			fill={gold.shade}
		/>
		<circle cx={cx} cy={cy} r="8" fill="none" stroke={outlineColour} strokeWidth="1.2" />
		<circle cx={cx - 2.6} cy={cy - 2.8} r="1.5" fill="#ffffff" opacity="0.7" />
	</g>
);

/*
 * A black pot heaped with gold coins, on three short legs: the pot glossy, with a glint, its right
 * side in shade. Drawn in a picture 100 wide and 100 high.
 */
export const PotOfGoldDrawing = () => (
	<>
		<ellipse cx="50" cy="96" rx="34" ry="3.5" fill="#000000" opacity="0.3" />
		<path
			d="M30 84 L26 94 M70 84 L74 94 M50 90 L50 96"
			stroke={outlineColour}
			strokeWidth="5"
			strokeLinecap="round"
		/>
		{coins.map(({ cx, cy }) => (
			<Coin key={`${cx} ${cy}`} cx={cx} cy={cy} />
		))}
		<path d="M18 50 C 14 72, 28 90, 50 90 C 72 90, 86 72, 82 50 Z" fill="#2b3036" />
		<path d="M60 50 H82 C 86 72, 72 90, 50 90 C 66 84, 70 66, 60 50 Z" fill="#1a1d21" />
		<path
			d="M18 50 C 14 72, 28 90, 50 90 C 72 90, 86 72, 82 50 Z"
			fill="none"
			stroke={outlineColour}
			strokeWidth="1.8"
			strokeLinejoin="round"
		/>
		<rect
			x="12"
			y="44"
			width="76"
			height="10"
			rx="5"
			fill="#3a4047"
			stroke={outlineColour}
			strokeWidth="1.8"
		/>
		<ellipse
			cx="30"
			cy="66"
			rx="3.5"
			ry="8"
			fill="#ffffff"
			opacity="0.35"
			transform="rotate(20 30 66)"
		/>
	</>
);

// The pot of gold beside a title, four fifths of the box's height.
export const PotOfGold = () => (
	<svg viewBox="0 0 100 100" className="h-[80%] overflow-visible">
		<PotOfGoldDrawing />
	</svg>
);
