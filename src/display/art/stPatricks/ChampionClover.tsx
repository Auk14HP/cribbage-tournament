import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { sparkleColour } from './ChampionPotOfGold';
import { ShamrockDrawing } from './Shamrock';

/*
 * St. Patrick's motif for the Losers Bracket's champion: a four-leaf clover, the luck it took to
 * come back through the Losers Bracket, sparkles twinkling round it.
 */
export const ChampionClover = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<ShamrockDrawing cx={50} cy={46} scale={0.36} leafCount={4} />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
