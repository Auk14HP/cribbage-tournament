import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { sparkleColour } from './ChampionJackOLantern';
import { GhostDrawing } from './Ghost';

/*
 * Halloween's motif for the Losers Bracket's champion: the ghost and its bat, large, sparkles
 * twinkling round them.
 */
export const ChampionGhost = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={110} sparkleColour={sparkleColour} isMoving={isMoving}>
		<g transform="translate(4 0)">
			<GhostDrawing />
		</g>
	</ChampionFrame>
);
