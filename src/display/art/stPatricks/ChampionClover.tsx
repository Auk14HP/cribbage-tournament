import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { sparkleColour } from './ChampionPotOfGold';
import { ShamrockDrawing } from './Shamrock';

/*
 * St. Patrick's motif for the Losers Bracket's champion: a four-leaf clover, the luck it took to
 * come back through the Losers Bracket, sparkles twinkling round it.
 */
export const ChampionClover = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={100} sparkleColour={sparkleColour} isMoving={isMoving}>
		<ShamrockDrawing cx={50} cy={46} scale={0.36} leafCount={4} />
	</ChampionFrame>
);
