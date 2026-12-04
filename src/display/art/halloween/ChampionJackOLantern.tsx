import type { MovingProps } from '../artwork';
import { ChampionFrame } from '../ChampionFrame';
import { JackOLanternDrawing } from './JackOLantern';

// The candlelit gold of the sparkles round the champions' motifs.
export const sparkleColour = '#ffe0a8';

/*
 * Halloween's motif for the Winners Bracket's champion: the jack-o'-lantern, large, its
 * candlelight flickering and sparkles twinkling round it.
 */
export const ChampionJackOLantern = ({ isMoving }: MovingProps) => (
	<ChampionFrame height={110} sparkleColour={sparkleColour} isMoving={isMoving}>
		<g transform="translate(0 14)">
			<JackOLanternDrawing isMoving={isMoving} />
		</g>
	</ChampionFrame>
);
