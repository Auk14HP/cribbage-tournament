import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { TulipsDrawing } from './Tulips';

// The pale yellow of the sparkles round the champions' motifs.
export const sparkleColour = '#fff6c9';

/*
 * Spring's motif for the Winners Bracket's champion: the tulips, large, sparkles twinkling round
 * them.
 */
export const ChampionTulips = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<TulipsDrawing />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
