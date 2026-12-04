import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { SteinDrawing } from './Stein';

// The pale gold of the sparkles round the champions' motifs.
export const sparkleColour = '#fff3c4';

/*
 * Oktoberfest's motif for the Winners Bracket's champion: the stein, full and large, sparkles
 * twinkling round it.
 */
export const ChampionStein = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<g transform="translate(5 0)">
			<SteinDrawing />
		</g>
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
