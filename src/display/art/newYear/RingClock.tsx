import { outlineColour } from '../drawing';

// The marks at twelve, three, six and nine on the ring's clock face.
const quarterMarks = 'M18 12.6 V13.9 M23.4 18 H22.1 M18 23.4 V22.1 M12.6 18 H13.9';

/*
 * New Year's ring motif: a clock face at midnight, drawn in the countdown ring's own units,
 * centred in the ring's hole. Turned a quarter back, since the ring is turned a quarter so it
 * fills from the top, so its hands point up.
 */
export const RingClock = () => (
	<g transform="rotate(90 18 18)">
		<circle cx="18" cy="18" r="6.6" fill="#ffd76a" />
		<path d="M18 11.4 A 6.6 6.6 0 0 1 18 24.6 A 3.8 6.6 0 0 0 18 11.4 Z" fill="#d9a91a" />
		<circle cx="18" cy="18" r="6.6" fill="none" stroke={outlineColour} strokeWidth="0.5" />
		<circle cx="18" cy="18" r="5.2" fill="#fbf6e6" stroke={outlineColour} strokeWidth="0.4" />
		<path d={quarterMarks} stroke="#0b1230" strokeWidth="0.6" strokeLinecap="round" />
		<path d="M18 18 V14.6" stroke="#0b1230" strokeWidth="1" strokeLinecap="round" />
		<path d="M18 18 V13.2" stroke="#0b1230" strokeWidth="0.5" strokeLinecap="round" />
		<circle cx="18" cy="18" r="0.7" fill="#d9a91a" />
		<ellipse
			cx="15.8"
			cy="15.4"
			rx="0.8"
			ry="1.6"
			fill="#ffffff"
			opacity="0.6"
			transform="rotate(40 15.8 15.4)"
		/>
	</g>
);
