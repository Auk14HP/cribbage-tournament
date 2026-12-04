import { SunflowerHeadDrawing } from './Sunflower';

/*
 * Late Summer's ring motif: a sunflower's head, drawn in the countdown ring's own units, centred
 * in the ring's hole. Turned a quarter back, since the ring is turned a quarter so it fills from
 * the top.
 */
export const RingSunflower = () => (
	<g transform="rotate(90 18 18)">
		<SunflowerHeadDrawing cx={18} cy={18} petalLength={7} />
	</g>
);
