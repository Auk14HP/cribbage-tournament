import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { sparkleColour } from './ChampionFireworks';
import { flagColours } from './colours';
import { StarDrawing } from './Star';

/*
 * The Fourth of July's motif for the Losers Bracket's champion: a large blue star, sparkles
 * twinkling round it.
 */
export const ChampionStar = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<StarDrawing
			cx={50}
			cy={54}
			reach={40}
			lit={flagColours.blue.lit}
			shade={flagColours.blue.shade}
		/>
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
