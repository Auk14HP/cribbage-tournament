import { JackOLanternDrawing } from './JackOLantern';

/*
 * Halloween's ring motif: a jack-o'-lantern, drawn in the countdown ring's own units, centred in
 * the ring's hole, its candlelight still. Turned a quarter back, since the ring is turned a
 * quarter so it fills from the top, so its stem is up.
 */
export const RingPumpkin = () => (
	<g transform="rotate(90 18 18) translate(8 7.6) scale(0.2)">
		<JackOLanternDrawing isMoving={false} />
	</g>
);
