import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { PartyBlowerDrawing } from './PartyBlower';

// The pink of the sparkles round the champion's party blower.
const sparkleColour = '#ffd1e0';

/*
 * New Year's motif for the Losers Bracket's champion: the party blower, large, sparkles twinkling
 * round it.
 */
export const ChampionPartyBlower = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={104} sparkleColour={sparkleColour} isMoving={isMoving}>
		<PartyBlowerDrawing />
	</ChampionFrame>
);
