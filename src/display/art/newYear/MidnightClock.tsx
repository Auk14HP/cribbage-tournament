import { outlineColour } from '../drawing';

// The marks round a clock face, one for each hour, the quarter hours longer, from the centre given.
const describeHourMarks = ({ cx, cy, outer, short, long }: Record<string, number>) =>
	Array.from({ length: 12 }, (_, hour) => {
		const angle = (hour * Math.PI) / 6;
		const inner = outer - (hour % 3 === 0 ? long : short);
		const point = (radius: number) =>
			`${(cx + radius * Math.sin(angle)).toFixed(2)} ${(cy - radius * Math.cos(angle)).toFixed(2)}`;
		return `M${point(outer)} L${point(inner)}`;
	}).join(' ');

/*
 * New Year's clock at midnight: a round gold clock on little feet, both hands pointing up to
 * twelve, the glass over its face glinting.
 */
export const MidnightClock = () => (
	<svg viewBox="0 0 100 108" className="h-full overflow-visible">
		<ellipse cx="50" cy="104" rx="30" ry="3.5" fill="#000000" opacity="0.3" />
		<path
			d="M28 86 L22 100 M72 86 L78 100"
			stroke={outlineColour}
			strokeWidth="5"
			strokeLinecap="round"
		/>
		<path
			d="M28 86 L22 100 M72 86 L78 100"
			stroke="#c99a12"
			strokeWidth="3"
			strokeLinecap="round"
		/>
		{/* The bell on top, then the rim: lit on the left, shaded on the right. */}
		<circle cx="50" cy="10" r="6" fill="#ffd76a" stroke={outlineColour} strokeWidth="1.6" />
		<circle cx="50" cy="56" r="42" fill="#ffd76a" />
		<path d="M50 14 A 42 42 0 0 1 50 98 A 24 42 0 0 0 50 14 Z" fill="#d9a91a" />
		<circle cx="50" cy="56" r="42" fill="none" stroke={outlineColour} strokeWidth="1.8" />
		<circle cx="50" cy="56" r="33" fill="#fbf6e6" stroke={outlineColour} strokeWidth="1.4" />
		<path
			d={describeHourMarks({ cx: 50, cy: 56, outer: 30, short: 3, long: 6 })}
			stroke="#0b1230"
			strokeWidth="2"
			strokeLinecap="round"
		/>
		{/* Both hands at twelve: the hour hand broad and short, the minute hand long and thin. */}
		<path d="M50 56 L50 34" stroke="#0b1230" strokeWidth="4.5" strokeLinecap="round" />
		<path d="M50 56 L50 28" stroke="#0b1230" strokeWidth="2" strokeLinecap="round" />
		<circle cx="50" cy="56" r="3.2" fill="#d9a91a" stroke={outlineColour} strokeWidth="1" />
		<ellipse
			cx="38"
			cy="42"
			rx="4"
			ry="8"
			fill="#ffffff"
			opacity="0.55"
			transform="rotate(40 38 42)"
		/>
	</svg>
);
