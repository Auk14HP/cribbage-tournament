import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { SteinDrawing } from './Stein';

// The pale gold of the sparkles round the champions' motifs.
export const sparkleColour = '#fff3c4';

/*
 * Oktoberfest's motif for the Winners Bracket's champion: the stein, full and large, sparkles
 * twinkling round it.
 */
export const ChampionStein = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={110} sparkleColour={sparkleColour} isMoving={isMoving}>
		<g transform="translate(5 0)">
			<SteinDrawing />
		</g>
	</ChampionFrame>
);
