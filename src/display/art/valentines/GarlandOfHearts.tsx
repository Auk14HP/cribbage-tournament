import type { MovingProps } from '../artwork';
import { describeTwinkle } from '../drawing';
import { Garland, hangingClass, type HangingProps } from '../Garland';
import { heartReds } from './heartReds';
import { HeartDrawing } from './Heart';

// How many hearts hang along the top of the TV, whatever its width.
const heartCount = 26;

// The heart at the place given along the garland, red and pink in turn, twinkling when it may.
const HangingHeart = ({ place, isMoving }: HangingProps) => {
	const { lit, shade } = place % 2 === 0 ? heartReds.red : heartReds.pink;
	const { className, style } = describeTwinkle({ isMoving, place, glowColour: lit });
	return (
		<svg viewBox="-2 -2 104 96" className={hangingClass}>
			<g className={className} style={style}>
				<HeartDrawing lit={lit} shade={shade} />
			</g>
		</svg>
	);
};

/*
 * Valentine's border: a garland of hearts along the top of the TV, a red or pink heart hanging in
 * each dip of a ribbon.
 */
export const GarlandOfHearts = ({ isMoving }: MovingProps) => (
	<Garland
		dipCount={heartCount}
		wireColours={['#c96a8a']}
		wireClass="border-b-[0.22cqh]"
		Hanging={HangingHeart}
		isMoving={isMoving}
	/>
);
