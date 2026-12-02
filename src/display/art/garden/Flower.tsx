import { outlineColour } from '../drawing';
import type { PetalColours } from './flowerColours';

// How many petals a flower has, each a long oval from its middle.
const petalCount = 8;

/*
 * A garden flower of eight long petals round an orange middle, centred on the place given, each
 * petal the length given: the petals on the right in shade. Flat, so no glint.
 */
export const FlowerDrawing = ({
	cx,
	cy,
	petalLength,
	colours,
}: {
	cx: number;
	cy: number;
	petalLength: number;
	colours: PetalColours;
}) => {
	const petals = Array.from({ length: petalCount }, (_, place) => ({
		angle: (place * 360) / petalCount,
		isShaded: place >= 1 && place <= 3,
	}));
	const petalShape = (
		<ellipse
			cx={cx}
			cy={cy - petalLength * 0.55}
			rx={petalLength * 0.28}
			ry={petalLength * 0.55}
		/>
	);
	return (
		<g>
			{petals.map(({ angle }) => (
				<g
					key={angle}
					transform={`rotate(${angle} ${cx} ${cy})`}
					fill="none"
					stroke={outlineColour}
					strokeWidth={petalLength * 0.12}
				>
					{petalShape}
				</g>
			))}
			{petals.map(({ angle, isShaded }) => (
				<g
					key={angle}
					transform={`rotate(${angle} ${cx} ${cy})`}
					fill={isShaded ? colours.shade : colours.lit}
				>
					{petalShape}
				</g>
			))}
			<circle
				cx={cx}
				cy={cy}
				r={petalLength * 0.32}
				fill="#f29a1f"
				stroke={outlineColour}
				strokeWidth={petalLength * 0.08}
			/>
			<circle
				cx={cx + petalLength * 0.08}
				cy={cy + petalLength * 0.08}
				r={petalLength * 0.14}
				fill="#c96f10"
			/>
		</g>
	);
};
