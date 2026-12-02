import { outlineColour } from '../drawing';
import { heartReds } from './heartReds';

// A small heart pip, its point down, centred on the place given, in the card's own units.
const describePip = (x: number, y: number, size: number) => {
	const s = size / 10;
	return `M${x} ${y + 4 * s} C ${x - 2 * s} ${y + 2.4 * s}, ${x - 5 * s} ${y + 0.6 * s}, ${x - 5 * s} ${y - 1.8 * s} C ${x - 5 * s} ${y - 3.8 * s}, ${x - 3 * s} ${y - 5 * s}, ${x - 1.6 * s} ${y - 5 * s} C ${x - 0.6 * s} ${y - 5 * s}, ${x} ${y - 4.2 * s}, ${x} ${y - 3.4 * s} C ${x} ${y - 4.2 * s}, ${x + 0.6 * s} ${y - 5 * s}, ${x + 1.6 * s} ${y - 5 * s} C ${x + 3 * s} ${y - 5 * s}, ${x + 5 * s} ${y - 3.8 * s}, ${x + 5 * s} ${y - 1.8 * s} C ${x + 5 * s} ${y + 0.6 * s}, ${x + 2 * s} ${y + 2.4 * s}, ${x} ${y + 4 * s} Z`;
};

// The five of hearts' pips: one in each corner of its face and one in the middle.
const pips = [
	{ x: 38, y: 40 },
	{ x: 64, y: 40 },
	{ x: 51, y: 62 },
	{ x: 38, y: 84 },
	{ x: 64, y: 84 },
];

/*
 * A card from the hearts suit, the five, the card every cribbage player hopes for: white, its
 * right edge in shade, a 5 and a pip in its top-left corner, tilted a little. Drawn in a picture
 * 100 wide and 124 high.
 */
export const FiveOfHeartsDrawing = () => (
	<g transform="rotate(8 50 62)">
		<ellipse cx="50" cy="120" rx="34" ry="3" fill="#000000" opacity="0.3" />
		<rect x="14" y="6" width="72" height="106" rx="7" fill="#fbf7f8" />
		<path d="M76 6 H79 A 7 7 0 0 1 86 13 V105 A 7 7 0 0 1 79 112 H76 Z" fill="#e3d6db" />
		<rect
			x="14"
			y="6"
			width="72"
			height="106"
			rx="7"
			fill="none"
			stroke={outlineColour}
			strokeWidth="1.8"
		/>
		{/* The 5 in the corner, a stroke rather than text, so it is artwork like the rest. */}
		<path
			d="M30 11 H21 L20 18.5 C 24 16.5, 30 18, 30 23 C 30 28, 24 30, 19.5 27.5"
			fill="none"
			stroke={heartReds.red.shade}
			strokeWidth="2.8"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<path d={describePip(25, 37, 7)} fill={heartReds.red.lit} />
		{pips.map(({ x, y }) => (
			<path
				key={`${x} ${y}`}
				d={describePip(x, y, 12)}
				fill={heartReds.red.lit}
				stroke={outlineColour}
				strokeWidth="0.6"
			/>
		))}
	</g>
);

// The five of hearts beside a title, four fifths of the box's height.
export const FiveOfHearts = () => (
	<svg viewBox="0 0 100 124" className="h-[80%] overflow-visible">
		<FiveOfHeartsDrawing />
	</svg>
);
