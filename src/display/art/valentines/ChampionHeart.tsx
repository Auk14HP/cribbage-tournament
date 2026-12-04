import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { heartReds } from './heartReds';
import { HeartDrawing } from './Heart';

// The pale pink of the sparkles round the champions' motifs.
export const sparkleColour = '#ffe0ea';

/*
 * Valentine's motif for the Winners Bracket's champion: a large red heart, sparkles twinkling
 * round it.
 */
export const ChampionHeart = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={100} sparkleColour={sparkleColour} isMoving={isMoving}>
		<g transform="translate(14 18) scale(0.72)">
			<HeartDrawing lit={heartReds.red.lit} shade={heartReds.red.shade} />
		</g>
	</ChampionFrame>
);
