import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { FireworkBurstDrawing } from './FireworkBurst';

// The pale gold of the sparkles round the champions' motifs.
export const sparkleColour = '#fff3c4';

/*
 * The Fourth of July's motif for the Winners Bracket's champion: a large fireworks burst,
 * sparkles twinkling round it.
 */
export const ChampionFireworks = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<FireworkBurstDrawing cx={50} cy={48} radius={40} />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
