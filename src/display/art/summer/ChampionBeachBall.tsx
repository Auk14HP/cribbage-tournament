import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { BeachBallDrawing } from './BeachBall';
import { sparkleColour } from './ChampionSun';

/*
 * Summer's motif for the Losers Bracket's champion: the beach ball, large, sparkles twinkling
 * round it.
 */
export const ChampionBeachBall = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={100} sparkleColour={sparkleColour} isMoving={isMoving}>
		<g transform="translate(10 10) scale(0.8)">
			<BeachBallDrawing />
		</g>
	</ChampionFrame>
);
