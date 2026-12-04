import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { BeeDrawing } from './Bee';
import { sparkleColour } from './ChampionFlower';

// Garden's motif for the Losers Bracket's champion: the bee, large, sparkles twinkling round it.
export const ChampionBee = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 80" className="h-full overflow-visible">
		<BeeDrawing />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
