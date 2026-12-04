import { outlineColour } from '../drawing';

// The bee's yellow, lit and in shade, its dark stripes, and its wings' pale blue.
const beeColours = { lit: '#ffcc33', shade: '#e0a51a', stripe: '#2a2118', wing: '#dff3ff' };

/*
 * A bee in flight, facing left: a round striped body with a sting behind, two wings raised over
 * its back, a dark head with a bright eye, and a looping trail behind it. Furry, so no glint on
 * the body; only the eye shines. Drawn in a picture 100 wide and 80 high.
 */
export const BeeDrawing = () => (
	<>
		<path
			d="M82 62 C 96 58, 98 44, 90 42 C 82 40, 80 52, 92 54"
			fill="none"
			stroke={beeColours.wing}
			strokeWidth="2"
			strokeDasharray="3 4"
			strokeLinecap="round"
			opacity="0.8"
		/>
		<path
			d="M72 52 L84 56 L72 60 Z"
			fill={beeColours.stripe}
			stroke={outlineColour}
			strokeWidth="1.2"
			strokeLinejoin="round"
		/>
		<ellipse cx="50" cy="56" rx="26" ry="18" fill={beeColours.lit} />
		<path d="M50 38 A 26 18 0 0 1 50 74 C 64 68, 66 46, 50 38 Z" fill={beeColours.shade} />
		<path
			d="M40 39.5 C 36 48, 36 64, 40 72.5 L 48 74 C 44 64, 44 48, 48 38 Z M58 38.4 C 62 48, 62 64, 58 73.6 L 65 71 C 68 62, 68 50, 65 41 Z"
			fill={beeColours.stripe}
		/>
		<ellipse
			cx="50"
			cy="56"
			rx="26"
			ry="18"
			fill="none"
			stroke={outlineColour}
			strokeWidth="1.8"
		/>
		<ellipse
			cx="46"
			cy="26"
			rx="10"
			ry="16"
			fill={beeColours.wing}
			opacity="0.9"
			stroke={outlineColour}
			strokeWidth="1.4"
			transform="rotate(-22 46 26)"
		/>
		<ellipse
			cx="60"
			cy="28"
			rx="9"
			ry="14"
			fill={beeColours.wing}
			opacity="0.75"
			stroke={outlineColour}
			strokeWidth="1.4"
			transform="rotate(18 60 28)"
		/>
		<path
			d="M22 42 C 18 34, 14 30, 10 30 M26 40 C 26 32, 24 26, 20 24"
			fill="none"
			stroke={outlineColour}
			strokeWidth="1.6"
			strokeLinecap="round"
		/>
		<circle
			cx="24"
			cy="52"
			r="12"
			fill={beeColours.stripe}
			stroke={outlineColour}
			strokeWidth="1.6"
		/>
		<circle cx="20" cy="49" r="3.4" fill="#ffffff" />
		<circle cx="19.2" cy="49.4" r="1.8" fill="#1c1f24" />
	</>
);

// The bee beside a title, flying in the top of the box, three fifths of its height.
export const Bee = () => (
	<svg viewBox="0 0 100 80" className="h-[60%] self-start overflow-visible">
		<BeeDrawing />
	</svg>
);
