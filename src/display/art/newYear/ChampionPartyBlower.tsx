import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { PartyBlowerDrawing } from './PartyBlower';

// The pink of the sparkles round the champion's party blower.
const sparkleColour = '#ffd1e0';

/*
 * New Year's motif for the Losers Bracket's champion: the party blower, large, sparkles twinkling
 * round it.
 */
export const ChampionPartyBlower = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 104" className="h-full overflow-visible">
		<PartyBlowerDrawing />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
