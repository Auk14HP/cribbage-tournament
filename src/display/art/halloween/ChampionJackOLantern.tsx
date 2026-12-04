import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { JackOLanternDrawing } from './JackOLantern';

// The candlelit gold of the sparkles round the champions' motifs.
export const sparkleColour = '#ffe0a8';

/*
 * Halloween's motif for the Winners Bracket's champion: the jack-o'-lantern, large, its
 * candlelight flickering and sparkles twinkling round it.
 */
export const ChampionJackOLantern = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<g transform="translate(0 14)">
			<JackOLanternDrawing isMoving={isMoving} />
		</g>
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
