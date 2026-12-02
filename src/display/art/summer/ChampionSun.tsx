import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { SunDrawing } from './Sun';

// The pale yellow of the sparkles round the champions' motifs.
export const sparkleColour = '#fff6c9';

/*
 * Summer's motif for the Winners Bracket's champion: the sun in its sunglasses, large, sparkles
 * twinkling round it.
 */
export const ChampionSun = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<SunDrawing cx={50} cy={50} radius={28} />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
