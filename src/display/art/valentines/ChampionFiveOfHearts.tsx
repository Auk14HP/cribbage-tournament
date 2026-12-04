import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { sparkleColour } from './ChampionHeart';
import { FiveOfHeartsDrawing } from './FiveOfHearts';

/*
 * Valentine's motif for the Losers Bracket's champion: the five of hearts, large, sparkles
 * twinkling round it.
 */
export const ChampionFiveOfHearts = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={124} sparkleColour={sparkleColour} isMoving={isMoving}>
		<FiveOfHeartsDrawing />
	</ChampionFrame>
);
