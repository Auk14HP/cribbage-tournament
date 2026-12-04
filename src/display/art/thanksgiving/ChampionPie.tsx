import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { sparkleColour } from './ChampionTurkey';
import { PieDrawing } from './Pie';

/*
 * Thanksgiving's motif for the Losers Bracket's champion: the pie, large, sparkles twinkling
 * round it.
 */
export const ChampionPie = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={110} sparkleColour={sparkleColour} isMoving={isMoving}>
		<g transform="translate(5 5) scale(0.82)">
			<PieDrawing />
		</g>
	</ChampionFrame>
);
