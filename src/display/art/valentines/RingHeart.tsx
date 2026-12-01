import { heartReds } from './heartReds';
import { HeartDrawing } from './Heart';

/*
 * Valentine's ring motif: a red heart, drawn in the countdown ring's own units, centred in the
 * ring's hole. Turned a quarter back, since the ring is turned a quarter so it fills from the top,
 * so its point is down.
 */
export const RingHeart = () => (
	<g transform="rotate(90 18 18) translate(11.5 12) scale(0.13)">
		<HeartDrawing lit={heartReds.red.lit} shade={heartReds.red.shade} />
	</g>
);
