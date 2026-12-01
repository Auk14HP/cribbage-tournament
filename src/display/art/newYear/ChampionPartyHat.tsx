import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { PartyHatDrawing } from './PartyHat';

// The pink of the sparkles round the champion's party hat.
const sparkleColour = '#ffd1e0';

/*
 * New Year's motif for the Losers Bracket's champion: the party hat, large, sparkles twinkling
 * round it.
 */
export const ChampionPartyHat = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 104" className="h-full overflow-visible">
		<PartyHatDrawing />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
