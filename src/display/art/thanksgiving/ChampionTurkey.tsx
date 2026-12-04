import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { TurkeyDrawing } from './Turkey';

// The pale gold of the sparkles round the champions' motifs.
export const sparkleColour = '#fff0c4';

/*
 * Thanksgiving's motif for the Winners Bracket's champion: the turkey, large, sparkles twinkling
 * round it.
 */
export const ChampionTurkey = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={110} sparkleColour={sparkleColour} isMoving={isMoving}>
		<g transform="translate(5 5) scale(0.82)">
			<TurkeyDrawing />
		</g>
	</ChampionFrame>
);
