import { flagColours } from './colours';
import { StarDrawing } from './Star';

/*
 * The Fourth of July's ring motif: a white star, drawn in the countdown ring's own units, centred
 * in the ring's hole. Turned a quarter back, since the ring is turned a quarter so it fills from
 * the top, so its top point is up.
 */
export const RingStar = () => (
	<g transform="rotate(90 18 18)">
		<StarDrawing
			cx={18}
			cy={18.6}
			reach={6.8}
			lit={flagColours.white.lit}
			shade={flagColours.white.shade}
		/>
	</g>
);
