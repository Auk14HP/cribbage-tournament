import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { BeeDrawing } from './Bee';
import { sparkleColour } from './ChampionFlower';

// Garden's motif for the Losers Bracket's champion: the bee, large, sparkles twinkling round it.
export const ChampionBee = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={80} sparkleColour={sparkleColour} isMoving={isMoving}>
		<BeeDrawing />
	</ChampionFrame>
);
