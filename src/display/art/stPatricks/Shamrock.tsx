import { outlineColour } from '../drawing';
import { heartShade, heartShape } from '../heartShape';

// The greens of a shamrock's leaves, lit and in shade, and of its stem.
const shamrockGreens = { lit: '#3fbf64', shade: '#2a9a4c', stem: '#2a8a45' };

/*
 * One leaf: a heart, its point at the shamrock's centre, turned to the angle given, the size of
 * the scale given.
 */
const Leaf = ({
	cx,
	cy,
	angle,
	scale,
}: {
	cx: number;
	cy: number;
	angle: number;
	scale: number;
}) => (
	<g transform={`translate(${cx} ${cy}) rotate(${angle}) scale(${scale}) translate(-50 -90)`}>
		<path d={heartShape} fill={shamrockGreens.lit} />
		<path d={heartShade} fill={shamrockGreens.shade} />
		<path
			d={heartShape}
			fill="none"
			stroke={outlineColour}
			strokeWidth={1.6 / scale}
			strokeLinejoin="round"
		/>
	</g>
);

/*
 * A shamrock, or with four leaves a four-leaf clover, on a curving stem, centred on the place
 * given, its leaves the size of the scale given (a leaf is 100 across at a scale of 1). Flat, so
 * no glint.
 */
export const ShamrockDrawing = ({
	cx,
	cy,
	scale,
	leafCount = 3,
}: {
	cx: number;
	cy: number;
	scale: number;
	leafCount?: 3 | 4;
}) => {
	const angles = leafCount === 3 ? [0, 120, 240] : [45, 135, 225, 315];
	const stemReach = 95 * scale;
	return (
		<g>
			<path
				d={`M${cx} ${cy} Q ${cx + stemReach * 0.15} ${cy + stemReach * 0.6} ${cx + stemReach * 0.45} ${cy + stemReach}`}
				fill="none"
				stroke={outlineColour}
				strokeWidth={14 * scale + 2.4}
				strokeLinecap="round"
			/>
			<path
				d={`M${cx} ${cy} Q ${cx + stemReach * 0.15} ${cy + stemReach * 0.6} ${cx + stemReach * 0.45} ${cy + stemReach}`}
				fill="none"
				stroke={shamrockGreens.stem}
				strokeWidth={14 * scale}
				strokeLinecap="round"
			/>
			{angles.map((angle) => (
				<Leaf key={angle} cx={cx} cy={cy} angle={angle} scale={scale} />
			))}
		</g>
	);
};
