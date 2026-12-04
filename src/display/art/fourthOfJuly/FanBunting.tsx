import type { MovingProps } from '../artwork';
import { outlineColour } from '../drawing';
import { Garland, hangingClass } from '../Garland';
import { flagColours } from './colours';
import { describeStarPoints } from './starShape';

// How many fans hang along the top of the TV, whatever its width.
const fanCount = 20;

// How many pleats each fan is gathered into, red and white in turn.
const pleatCount = 8;

// The radius of the fan, and of its blue middle, which its pleats ring.
const fanRadius = 46;
const middleRadius = 20;

// The fan's pleats, each a wedge of its lower half, red and white in turn, every other in shade.
const pleats = Array.from({ length: pleatCount }, (_, pleat) => {
	const describePoint = ({ share, radius }: { share: number; radius: number }) => {
		const angle = Math.PI * share;
		return `${(50 - radius * Math.cos(angle)).toFixed(2)} ${(4 + radius * Math.sin(angle)).toFixed(2)}`;
	};
	const from = pleat / pleatCount;
	const to = (pleat + 1) / pleatCount;
	const colour = pleat % 2 === 0 ? flagColours.red : flagColours.white;
	const innerFrom = describePoint({ share: from, radius: middleRadius });
	const outerFrom = describePoint({ share: from, radius: fanRadius });
	const outerTo = describePoint({ share: to, radius: fanRadius });
	const innerTo = describePoint({ share: to, radius: middleRadius });
	return {
		d: `M${innerFrom} L${outerFrom} A ${fanRadius} ${fanRadius} 0 0 0 ${outerTo} L${innerTo} Z`,
		fill: pleat < pleatCount / 2 ? colour.lit : colour.shade,
	};
});

/*
 * A pleated fan hanging in a dip of the string: half a circle, its flat edge up, a blue middle
 * with three white stars and red and white pleats round it, those on the right in shade. Cloth,
 * so no glint, and still.
 */
const Fan = () => (
	<svg viewBox="0 0 100 54" className={hangingClass}>
		{pleats.map(({ d, fill }) => (
			<path
				key={d}
				d={d}
				fill={fill}
				stroke={outlineColour}
				strokeWidth="1.2"
				strokeLinejoin="round"
			/>
		))}
		<path d="M30 4 A 20 20 0 0 0 70 4 Z" fill={flagColours.blue.lit} />
		<path d="M50 4 H70 A 20 20 0 0 1 50 24 Z" fill={flagColours.blue.shade} />
		{[
			[40, 10],
			[50, 16],
			[60, 10],
		].map(([cx, cy]) => (
			<polygon
				key={cx}
				points={describeStarPoints({ cx, cy, reach: 4.4 })}
				fill={flagColours.white.lit}
			/>
		))}
		<path
			d="M4 4 A 46 46 0 0 0 96 4 Z"
			fill="none"
			stroke={outlineColour}
			strokeWidth="2"
			strokeLinejoin="round"
		/>
		<path d="M30 4 A 20 20 0 0 0 70 4" fill="none" stroke={outlineColour} strokeWidth="1.4" />
	</svg>
);

/*
 * The Fourth of July's border: stars-and-stripes bunting along the top of the TV, a pleated fan in
 * each dip of a string.
 */
export const FanBunting = ({ isMoving }: MovingProps) => (
	<Garland
		dipCount={fanCount}
		wireColours={['#c9d3e8']}
		wireClass="border-b-[0.22cqh]"
		Hanging={Fan}
		isMoving={isMoving}
	/>
);
