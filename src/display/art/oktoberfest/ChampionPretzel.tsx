import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { sparkleColour } from './ChampionStein';
import { PretzelDrawing } from './Pretzel';

/*
 * Oktoberfest's motif for the Losers Bracket's champion: the pretzel, large, sparkles twinkling
 * round it.
 */
export const ChampionPretzel = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<g transform="translate(5 5) scale(0.82)">
			<PretzelDrawing />
		</g>
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
