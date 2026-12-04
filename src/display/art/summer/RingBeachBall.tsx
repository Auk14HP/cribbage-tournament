import { BeachBallDrawing } from './BeachBall';

/*
 * Summer's ring motif: the beach ball, drawn in the countdown ring's own units, centred in the
 * ring's hole, with no shadow, since it floats there. Its bright panels read at this size, where
 * the sun reads as a plain yellow disc. Turned a quarter back, since the ring is turned a quarter
 * so it fills from the top, so its cap is up.
 */
export const RingBeachBall = () => (
	<g transform="rotate(90 18 18) translate(10 10) scale(0.16)">
		<BeachBallDrawing hasShadow={false} />
	</g>
);
