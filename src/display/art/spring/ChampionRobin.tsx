import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { sparkleColour } from './ChampionTulips';
import { RobinDrawing } from './Robin';

/*
 * Spring's motif for the Losers Bracket's champion: the robin, large, sparkles twinkling round
 * it.
 */
export const ChampionRobin = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={92} sparkleColour={sparkleColour} isMoving={isMoving}>
		<RobinDrawing />
	</ChampionFrame>
);
