import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { PotOfGoldDrawing } from './PotOfGold';

// The pale gold of the sparkles round the champions' motifs.
export const sparkleColour = '#fff2c2';

/*
 * St. Patrick's motif for the Winners Bracket's champion: the pot of gold, large, sparkles
 * twinkling round it.
 */
export const ChampionPotOfGold = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={100} sparkleColour={sparkleColour} isMoving={isMoving}>
		<PotOfGoldDrawing />
	</ChampionFrame>
);
