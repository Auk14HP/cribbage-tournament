import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { sparkleColour } from './ChampionHeart';
import { FiveOfHeartsDrawing } from './FiveOfHearts';

/*
 * Valentine's motif for the Losers Bracket's champion: the five of hearts, large, sparkles
 * twinkling round it.
 */
export const ChampionFiveOfHearts = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 124" className="h-full overflow-visible">
		<FiveOfHeartsDrawing />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
