import { outlineColour } from '../drawing';
import { partyColours } from './partyColours';

/*
 * The blower's paper tube, from the mouthpiece, unrolled up to the right and curling up and back
 * over itself at its tip, as a blower is held.
 */
const tube = 'M24 76 L58 52 C 74 41, 86 30, 80 19 C 75 10, 62 13, 66 23';

/*
 * The confetti flying off the tube's tip: flat paper, so no glint, each in a party colour, all
 * inside the picture, so none reaches past the motif into the TV's margin.
 */
const confetti = [
	{ x: 88, y: 8, turn: -25, colour: partyColours.lilac },
	{ x: 92, y: 32, turn: 30, colour: partyColours.gold },
	{ x: 48, y: 14, turn: 15, colour: partyColours.pink },
	{ x: 88, y: 46, turn: -40, colour: partyColours.sky },
	{ x: 60, y: 6, turn: 50, colour: partyColours.gold },
];

/*
 * New Year's party blower: a pink paper tube striped in lilac, unrolled and curling up at its
 * tip, on a gold mouthpiece, confetti flying off the tip. Drawn in a picture 100 wide and 104
 * high.
 */
export const PartyBlowerDrawing = () => (
	<>
		<ellipse cx="44" cy="100" rx="32" ry="3.5" fill="#000000" opacity="0.3" />
		<path
			d={tube}
			fill="none"
			stroke={outlineColour}
			strokeWidth="14"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<path
			d={tube}
			fill="none"
			stroke={partyColours.pink}
			strokeWidth="11"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<path
			d={tube}
			fill="none"
			stroke={partyColours.lilac}
			strokeWidth="11"
			strokeDasharray="5 7"
		/>
		{/* The underside of the tube's straight run from the mouthpiece, in shade. */}
		<path
			d="M25.5 79 L59.5 55"
			fill="none"
			stroke="#000000"
			strokeOpacity="0.18"
			strokeWidth="4"
		/>
		<rect
			x="6"
			y="76"
			width="24"
			height="12"
			rx="4"
			fill={partyColours.gold}
			stroke={outlineColour}
			strokeWidth="1.8"
			transform="rotate(-35 18 82)"
		/>
		<rect
			x="6"
			y="83"
			width="24"
			height="5"
			rx="2"
			fill="#d9a91a"
			transform="rotate(-35 18 82)"
		/>
		{confetti.map(({ x, y, turn, colour }) => (
			<rect
				key={`${x} ${y}`}
				x={x - 4}
				y={y - 2.5}
				width="8"
				height="5"
				fill={colour}
				stroke={outlineColour}
				strokeWidth="1"
				transform={`rotate(${turn} ${x} ${y})`}
			/>
		))}
	</>
);

// New Year's party blower beside a title, four fifths of the box's height.
export const PartyBlower = () => (
	<svg viewBox="0 0 100 104" className="h-[80%] overflow-visible">
		<PartyBlowerDrawing />
	</svg>
);
