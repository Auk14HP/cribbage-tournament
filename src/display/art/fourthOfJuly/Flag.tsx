import { outlineColour } from '../drawing';
import { flagColours } from './colours';
import { describeStarPoints } from './starShape';

// How many stripes the flag has, red and white in turn: fewer than the real one's, to read small.
const stripeCount = 7;

// The flag's cloth: from its pole at 16 out to 92, from 10 to 52, waving.
const cloth = { left: 16, right: 92, top: 10, height: 42 };

// How far the wave lifts the cloth at the place given along it, from the pole out.
const findLift = (x: number) => 4 * Math.sin(((x - cloth.left) / 38) * Math.PI);

// Where along the cloth its wave dips, and is in shade.
const waveTrough = { left: 58, right: 88 };

/*
 * Returns the path of the waving band of cloth between the two heights given, from the left and to
 * the right given: by default the whole width, from the pole out.
 */
const describeBand = ({
	from,
	to,
	left = cloth.left,
	right = cloth.right,
}: {
	from: number;
	to: number;
	left?: number;
	right?: number;
}) => {
	const steps = 12;
	const xs = Array.from(
		{ length: steps + 1 },
		(_, step) => left + ((right - left) * step) / steps,
	);
	const listEdgePoints = (height: number) =>
		xs.map((x) => `${x.toFixed(2)} ${(height - findLift(x)).toFixed(2)}`);
	return `M${listEdgePoints(from).join(' L')} L${listEdgePoints(to).reverse().join(' L')} Z`;
};

const stripeHeight = cloth.height / stripeCount;
const cantonRight = cloth.left + 32;
const cantonHeight = stripeHeight * 4;

/*
 * A flag waving from its pole: red and white stripes, a blue corner with white stars, the dips of
 * its wave in shade, and a gold knob on the pole. Cloth, so no glint. Drawn in a picture 100 wide
 * and 100 high.
 */
export const FlagDrawing = () => (
	<>
		<ellipse cx="16" cy="96" rx="12" ry="3" fill="#000000" opacity="0.3" />
		<rect
			x="12"
			y="6"
			width="6"
			height="90"
			rx="2"
			fill="#b0703a"
			stroke={outlineColour}
			strokeWidth="1.4"
		/>
		<circle cx="15" cy="6" r="5" fill="#ffd23f" stroke={outlineColour} strokeWidth="1.4" />
		{Array.from({ length: stripeCount }, (_, stripe) => (
			<path
				key={stripe}
				d={describeBand({
					from: cloth.top + stripe * stripeHeight,
					to: cloth.top + (stripe + 1) * stripeHeight,
				})}
				fill={stripe % 2 === 0 ? flagColours.red.lit : flagColours.white.lit}
			/>
		))}
		<path
			d={describeBand({ from: cloth.top, to: cloth.top + cantonHeight, right: cantonRight })}
			fill={flagColours.blue.lit}
		/>
		{[
			[24, 16],
			[34, 18],
			[44, 16],
			[29, 23],
			[39, 25],
		].map(([cx, cy]) => (
			<polygon
				key={`${cx} ${cy}`}
				points={describeStarPoints({ cx, cy: cy - findLift(cx), reach: 3 })}
				fill={flagColours.white.lit}
			/>
		))}
		<path
			d={describeBand({ from: cloth.top, to: cloth.top + cloth.height, ...waveTrough })}
			fill="#000000"
			opacity="0.16"
		/>
		<path
			d={describeBand({ from: cloth.top, to: cloth.top + cloth.height })}
			fill="none"
			stroke={outlineColour}
			strokeWidth="1.8"
			strokeLinejoin="round"
		/>
	</>
);

// The flag beside a title, the box's full height.
export const Flag = () => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<FlagDrawing />
	</svg>
);
