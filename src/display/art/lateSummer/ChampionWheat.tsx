import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { sparkleColour } from './ChampionSunflower';
import { WheatDrawing } from './Wheat';

/*
 * Late Summer's motif for the Losers Bracket's champion: the sheaf of wheat, large, sparkles
 * twinkling round it.
 */
export const ChampionWheat = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={110} sparkleColour={sparkleColour} isMoving={isMoving}>
		<WheatDrawing />
	</ChampionFrame>
);
