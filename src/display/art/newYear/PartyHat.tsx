import { outlineColour } from '../drawing';

// The hat's cone, from its point to the brim, and its right side in shade.
const cone = 'M50 14 L80 92 Q 50 100 20 92 Z';
const coneShade = 'M50 14 L80 92 Q 66 96 54 97 Z';

/*
 * New Year's party hat: a lilac cone with gold stripes, a gold band at the brim and a pink pompom
 * on its point. Drawn in the picture given: a viewBox 100 wide, 104 high.
 */
export const PartyHatDrawing = () => (
	<>
		<ellipse cx="50" cy="100" rx="32" ry="3.5" fill="#000000" opacity="0.3" />
		<path d={cone} fill="#b49cff" />
		<path d={coneShade} fill="#8f74e6" />
		<path
			d="M43.1 32 L60 40 M36.2 50 L68.5 62 M29.2 68 L76.2 82"
			stroke="#ffd76a"
			strokeWidth="5"
		/>
		<path
			d={cone}
			fill="none"
			stroke={outlineColour}
			strokeWidth="1.8"
			strokeLinejoin="round"
		/>
		<path
			d="M20 92 Q 50 100 80 92"
			fill="none"
			stroke="#ffd76a"
			strokeWidth="6"
			strokeLinecap="round"
		/>
		<path
			d="M20 92 Q 50 100 80 92"
			fill="none"
			stroke={outlineColour}
			strokeWidth="1.2"
			strokeLinecap="round"
			transform="translate(0 3.4)"
		/>
		<circle cx="50" cy="12" r="9" fill="#ff8fb3" stroke={outlineColour} strokeWidth="1.6" />
		<path
			d="M50 5 L50 19 M43 12 L57 12 M45 7 L55 17 M55 7 L45 17"
			stroke="#e0628e"
			strokeWidth="1.4"
			strokeLinecap="round"
		/>
	</>
);

// New Year's party hat beside a title, four fifths of the box's height, as Christmas's present is.
export const PartyHat = () => (
	<svg viewBox="0 0 100 104" className="h-[80%] overflow-visible">
		<PartyHatDrawing />
	</svg>
);
