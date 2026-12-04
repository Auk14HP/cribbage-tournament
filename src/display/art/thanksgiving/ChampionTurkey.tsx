import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { TurkeyDrawing } from './Turkey';

// The pale gold of the sparkles round the champions' motifs.
export const sparkleColour = '#fff0c4';

/*
 * Thanksgiving's motif for the Winners Bracket's champion: the turkey, large, sparkles twinkling
 * round it.
 */
export const ChampionTurkey = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<g transform="translate(5 5) scale(0.82)">
			<TurkeyDrawing />
		</g>
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
