import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { SunDrawing } from './Sun';

// The pale yellow of the sparkles round the champions' motifs.
export const sparkleColour = '#fff6c9';

/*
 * Summer's motif for the Winners Bracket's champion: the sun in its sunglasses, large, sparkles
 * twinkling round it.
 */
export const ChampionSun = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={100} sparkleColour={sparkleColour} isMoving={isMoving}>
		<SunDrawing cx={50} cy={50} radius={28} />
	</ChampionFrame>
);
