import { outlineColour } from '../drawing';

// The pinks of a blossom's petals, lit and in shade, and the yellow of its middle.
const blossomColours = { lit: '#ffc1d9', shade: '#f08fb5', middle: '#ffd84d' };

/*
 * A five-petalled blossom centred on the place given, each petal the radius given: the petals on
 * the right in shade, a yellow middle. Flat, so no glint.
 */
export const BlossomDrawing = ({ cx, cy, petal }: { cx: number; cy: number; petal: number }) => {
	const petals = Array.from({ length: 5 }, (_, place) => {
		const angle = (place * 2 * Math.PI) / 5;
		return {
			x: Number((cx + petal * Math.sin(angle)).toFixed(2)),
			y: Number((cy - petal * Math.cos(angle)).toFixed(2)),
			isShaded: place === 1 || place === 2,
		};
	});
	return (
		<g>
			{petals.map(({ x, y }) => (
				<circle
					key={`${x} ${y}`}
					cx={x}
					cy={y}
					r={petal}
					fill="none"
					stroke={outlineColour}
					strokeWidth={petal * 0.18}
				/>
			))}
			{petals.map(({ x, y, isShaded }) => (
				<circle
					key={`${x} ${y}`}
					cx={x}
					cy={y}
					r={petal}
					fill={isShaded ? blossomColours.shade : blossomColours.lit}
				/>
			))}
			<circle
				cx={cx}
				cy={cy}
				r={petal * 0.55}
				fill={blossomColours.middle}
				stroke={outlineColour}
				strokeWidth={petal * 0.12}
			/>
		</g>
	);
};
