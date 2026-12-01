import { outlineColour } from '../drawing';
import { partyColours } from './partyColours';

// The blower's paper tube, from the mouthpiece, unrolled up to the right and curling at its tip.
const tube = 'M24 76 L60 50 C 78 37, 94 46, 88 60 C 84 69, 72 66, 75 58';

// The confetti flying off the tube's tip: flat paper, so no glint, each in a party colour.
const confetti = [
	{ x: 70, y: 22, turn: -25, colour: partyColours[1] },
	{ x: 86, y: 18, turn: 30, colour: partyColours[0] },
	{ x: 52, y: 30, turn: 15, colour: partyColours[3] },
	{ x: 95, y: 34, turn: -40, colour: partyColours[2] },
	{ x: 62, y: 12, turn: 50, colour: partyColours[2] },
];

/*
 * New Year's party blower: a pink paper tube striped in lilac, blown out straight and curling at
 * its tip, on a gold mouthpiece, confetti flying off the tip. Drawn in a picture 100 wide and 104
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
			stroke="#ff8fb3"
			strokeWidth="11"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
		<path d={tube} fill="none" stroke="#c7b3ff" strokeWidth="11" strokeDasharray="5 7" />
		{/* The tube's underside, in shade. */}
		<path
			d="M24 79.5 L61.5 52.8"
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
			fill="#ffd76a"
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
