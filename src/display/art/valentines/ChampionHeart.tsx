import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { heartReds } from './heartReds';
import { HeartDrawing } from './Heart';

// The pale pink of the sparkles round the champions' motifs.
export const sparkleColour = '#ffe0ea';

/*
 * Valentine's motif for the Winners Bracket's champion: a large red heart, sparkles twinkling
 * round it.
 */
export const ChampionHeart = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<g transform="translate(14 18) scale(0.72)">
			<HeartDrawing lit={heartReds.red.lit} shade={heartReds.red.shade} />
		</g>
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
