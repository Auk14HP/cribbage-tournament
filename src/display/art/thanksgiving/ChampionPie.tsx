import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { sparkleColour } from './ChampionTurkey';
import { PieDrawing } from './Pie';

/*
 * Thanksgiving's motif for the Losers Bracket's champion: the pie, large, sparkles twinkling
 * round it.
 */
export const ChampionPie = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<g transform="translate(5 5) scale(0.82)">
			<PieDrawing />
		</g>
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
