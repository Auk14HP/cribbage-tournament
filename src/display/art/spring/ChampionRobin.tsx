import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { sparkleColour } from './ChampionTulips';
import { RobinDrawing } from './Robin';

/*
 * Spring's motif for the Losers Bracket's champion: the robin, large, sparkles twinkling round
 * it.
 */
export const ChampionRobin = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 92" className="h-full overflow-visible">
		<RobinDrawing />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
