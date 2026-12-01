import { outlineColour } from '../drawing';

// The robin's colours: its brown back and wings, in light and shade, and its orange breast.
const robinColours = { back: '#7a5a44', backShade: '#5e4332', breast: '#f2793a', belly: '#f4ead8' };

/*
 * A robin, round and perched, facing left: a brown back, an orange breast, a cream belly, a
 * folded wing, a tail tipped up behind, a short beak and a bright eye with a glint, on thin legs.
 * Drawn in a picture 100 wide and 92 high.
 */
export const RobinDrawing = () => (
	<>
		<ellipse cx="52" cy="88" rx="26" ry="3" fill="#000000" opacity="0.3" />
		<path
			d="M46 74 L42 86 M58 74 L60 86 M38 86 H46 M56 86 H64"
			stroke="#b0703a"
			strokeWidth="2.4"
			strokeLinecap="round"
		/>
		<path
			d="M74 52 L96 30 L92 50 Z"
			fill={robinColours.backShade}
			stroke={outlineColour}
			strokeWidth="1.6"
			strokeLinejoin="round"
		/>
		<ellipse cx="52" cy="52" rx="30" ry="26" fill={robinColours.back} />
		<path
			d="M52 26 A 30 26 0 0 1 82 52 A 30 26 0 0 1 52 78 C 70 70, 76 44, 52 26 Z"
			fill={robinColours.backShade}
		/>
		<path
			d="M24 46 C 22 64, 34 78, 52 78 C 46 66, 44 54, 40 42 C 34 40, 28 40, 24 46 Z"
			fill={robinColours.breast}
		/>
		<path d="M38 74 C 44 78, 54 80, 60 77 C 54 72, 48 68, 44 62 Z" fill={robinColours.belly} />
		<ellipse
			cx="52"
			cy="52"
			rx="30"
			ry="26"
			fill="none"
			stroke={outlineColour}
			strokeWidth="1.8"
		/>
		<path
			d="M50 46 C 62 42, 74 48, 76 60 C 66 62, 56 58, 50 46 Z"
			fill={robinColours.backShade}
			stroke={outlineColour}
			strokeWidth="1.4"
			strokeLinejoin="round"
		/>
		<path
			d="M23 40 L12 44 L23 47 Z"
			fill="#f2b33a"
			stroke={outlineColour}
			strokeWidth="1.2"
			strokeLinejoin="round"
		/>
		<circle cx="34" cy="38" r="3.6" fill="#1c1f24" />
		<circle cx="33" cy="36.8" r="1.1" fill="#ffffff" opacity="0.85" />
	</>
);

// The robin beside a title, four fifths of the box's height.
export const Robin = () => (
	<svg viewBox="0 0 100 92" className="h-[80%] overflow-visible">
		<RobinDrawing />
	</svg>
);
