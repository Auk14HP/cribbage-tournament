import { BlossomDrawing } from './Blossom';

/*
 * Spring's ring motif: a blossom, drawn in the countdown ring's own units, centred in the ring's
 * hole. Turned a quarter back, since the ring is turned a quarter so it fills from the top.
 */
export const RingBlossom = () => (
	<g transform="rotate(90 18 18)">
		<BlossomDrawing cx={18} cy={18.4} petal={3.4} />
	</g>
);
