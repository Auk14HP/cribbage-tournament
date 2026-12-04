import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { TulipsDrawing } from './Tulips';

// The pale yellow of the sparkles round the champions' motifs.
export const sparkleColour = '#fff6c9';

/*
 * Spring's motif for the Winners Bracket's champion: the tulips, large, sparkles twinkling round
 * them.
 */
export const ChampionTulips = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={110} sparkleColour={sparkleColour} isMoving={isMoving}>
		<TulipsDrawing />
	</ChampionFrame>
);
