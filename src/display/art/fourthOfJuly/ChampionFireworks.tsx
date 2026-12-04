import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { FireworkBurstDrawing } from './FireworkBurst';

// The pale gold of the sparkles round the champions' motifs.
export const sparkleColour = '#fff3c4';

/*
 * The Fourth of July's motif for the Winners Bracket's champion: a large fireworks burst,
 * sparkles twinkling round it.
 */
export const ChampionFireworks = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={100} sparkleColour={sparkleColour} isMoving={isMoving}>
		<FireworkBurstDrawing cx={50} cy={48} radius={40} />
	</ChampionFrame>
);
