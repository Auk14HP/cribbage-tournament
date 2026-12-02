import { ShamrockDrawing } from './Shamrock';

/*
 * St. Patrick's ring motif: a shamrock, drawn in the countdown ring's own units, centred in the
 * ring's hole. Turned a quarter back, since the ring is turned a quarter so it fills from the top,
 * so its stem is down.
 */
export const RingShamrock = () => (
	<g transform="rotate(90 18 18)">
		<ShamrockDrawing cx={17.6} cy={17.4} scale={0.07} />
	</g>
);
