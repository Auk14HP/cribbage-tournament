import { FlowerDrawing } from './Flower';
import { flowerColours } from './flowerColours';

/*
 * Garden's ring motif: a violet flower, drawn in the countdown ring's own units, centred in the
 * ring's hole. Turned a quarter back, since the ring is turned a quarter so it fills from the top.
 */
export const RingFlower = () => (
	<g transform="rotate(90 18 18)">
		<FlowerDrawing cx={18} cy={18} petalLength={6.4} colours={flowerColours[0]} />
	</g>
);
