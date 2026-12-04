import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { sparkleColour } from './ChampionStein';
import { PretzelDrawing } from './Pretzel';

/*
 * Oktoberfest's motif for the Losers Bracket's champion: the pretzel, large, sparkles twinkling
 * round it.
 */
export const ChampionPretzel = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={110} sparkleColour={sparkleColour} isMoving={isMoving}>
		<g transform="translate(5 5) scale(0.82)">
			<PretzelDrawing />
		</g>
	</ChampionFrame>
);
