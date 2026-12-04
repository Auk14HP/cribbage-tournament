import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { SunflowerDrawing } from './Sunflower';

// The pale gold of the sparkles round the champions' motifs.
export const sparkleColour = '#fff3c4';

/*
 * Late Summer's motif for the Winners Bracket's champion: the sunflower, large, sparkles
 * twinkling round it.
 */
export const ChampionSunflower = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={110} sparkleColour={sparkleColour} isMoving={isMoving}>
		<g transform="translate(10 0)">
			<SunflowerDrawing />
		</g>
	</ChampionFrame>
);
