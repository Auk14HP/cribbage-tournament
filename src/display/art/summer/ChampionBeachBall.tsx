import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { BeachBallDrawing } from './BeachBall';
import { sparkleColour } from './ChampionSun';

/*
 * Summer's motif for the Losers Bracket's champion: the beach ball, large, sparkles twinkling
 * round it.
 */
export const ChampionBeachBall = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<g transform="translate(10 10) scale(0.8)">
			<BeachBallDrawing />
		</g>
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
