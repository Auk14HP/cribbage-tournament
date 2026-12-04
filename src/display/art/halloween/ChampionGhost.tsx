import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { sparkleColour } from './ChampionJackOLantern';
import { GhostDrawing } from './Ghost';

/*
 * Halloween's motif for the Losers Bracket's champion: the ghost and its bat, large, sparkles
 * twinkling round them.
 */
export const ChampionGhost = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<g transform="translate(4 0)">
			<GhostDrawing />
		</g>
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
