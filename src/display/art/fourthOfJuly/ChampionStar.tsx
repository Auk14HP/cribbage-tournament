import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { sparkleColour } from './ChampionFireworks';
import { flagColours } from './colours';
import { StarDrawing } from './Star';

/*
 * The Fourth of July's motif for the Losers Bracket's champion: a large white star, as the flag's
 * stars are, sparkles twinkling round it.
 */
export const ChampionStar = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={100} sparkleColour={sparkleColour} isMoving={isMoving}>
		<StarDrawing
			cx={50}
			cy={54}
			reach={40}
			lit={flagColours.white.lit}
			shade={flagColours.white.shade}
		/>
	</ChampionFrame>
);
