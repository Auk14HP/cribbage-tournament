import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { sparkleColour } from './ChampionSunflower';
import { WheatDrawing } from './Wheat';

/*
 * Late Summer's motif for the Losers Bracket's champion: the sheaf of wheat, large, sparkles
 * twinkling round it.
 */
export const ChampionWheat = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<WheatDrawing />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
