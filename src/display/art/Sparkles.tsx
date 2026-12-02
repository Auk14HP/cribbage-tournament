import { describeTwinkle } from './drawing';
import type { SparklePlace } from './sparklePlaces';

// The points of a four-pointed sparkle, narrow at the waist, as an SVG polygon's points.
const describeSparklePoints = ({ x, y, reach }: SparklePlace) => {
	const waist = reach / 4;
	const points = [
		[x, y - reach],
		[x + waist, y - waist],
		[x + reach, y],
		[x + waist, y + waist],
		[x, y + reach],
		[x - waist, y + waist],
		[x - reach, y],
		[x - waist, y - waist],
	];
	return points.map((point) => point.join(',')).join(' ');
};

/*
 * Four-pointed sparkles round a champion's motif, in the colour given, each twinkling in turn
 * when allowed to move. Drawn inside the motif's own picture.
 */
export const Sparkles = ({
	places,
	colour,
	isMoving,
}: {
	places: readonly SparklePlace[];
	colour: string;
	isMoving: boolean;
}) =>
	places.map((sparkle, place) => {
		const { className, style } = describeTwinkle({ isMoving, place, glowColour: colour });
		return (
			<polygon
				key={`${sparkle.x} ${sparkle.y}`}
				className={className}
				style={style}
				points={describeSparklePoints(sparkle)}
				fill={colour}
			/>
		);
	});
