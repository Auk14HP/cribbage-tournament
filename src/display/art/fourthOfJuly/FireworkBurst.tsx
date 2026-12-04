import { outlineColour } from '../drawing';
import { flagColours } from './colours';

// How many trails the burst throws out, red, white and blue in turn.
const trailCount = 15;

/*
 * The colours of the trails in turn: red, white and a sky blue, since the flag's own blue would be
 * lost against the TV's blue ground.
 */
const trailColours = [flagColours.red.lit, flagColours.white.lit, flagColours.skyBlue];

/*
 * Returns the trails of a burst centred on the place given, reaching the radius given: each a
 * line of shrinking sparks curling a little as it falls, in red, white and blue in turn.
 */
const listTrails = (cx: number, cy: number, radius: number) =>
	Array.from({ length: trailCount }, (_, trail) => {
		const angle = (trail * 2 * Math.PI) / trailCount;
		const sparks = [0.35, 0.55, 0.75, 0.95].map((share, spark) => {
			const bend = share * 0.12;
			return {
				x: Number((cx + radius * share * Math.sin(angle + bend)).toFixed(2)),
				y: Number(
					(
						cy -
						radius * share * Math.cos(angle + bend) +
						share * share * radius * 0.12
					).toFixed(2),
				),
				r: Number((radius * (0.045 + spark * 0.012)).toFixed(2)),
			};
		});
		return { sparks, colour: trailColours[trail % trailColours.length] };
	});

/*
 * A fireworks burst centred on the place given, the radius given: trails of sparks in red, white
 * and blue, each outlined, round a bright white heart. Sparks are round and catch the light, but
 * too small for a glint.
 */
export const FireworkBurstDrawing = ({
	cx,
	cy,
	radius,
}: {
	cx: number;
	cy: number;
	radius: number;
}) => {
	const trails = listTrails(cx, cy, radius);
	return (
		<g>
			{trails.map(({ sparks, colour }) =>
				sparks.map(({ x, y, r }) => (
					<circle
						key={`${x} ${y}`}
						cx={x}
						cy={y}
						r={r}
						fill={colour}
						stroke={outlineColour}
						strokeWidth={radius * 0.018}
					/>
				)),
			)}
			<circle
				cx={cx}
				cy={cy}
				r={radius * 0.14}
				fill="#fff6c9"
				stroke={outlineColour}
				strokeWidth={radius * 0.025}
			/>
		</g>
	);
};

// Two bursts beside a title, a large one high and a small one low, the box's full height.
export const FireworkBursts = () => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<FireworkBurstDrawing cx={42} cy={40} radius={38} />
		<FireworkBurstDrawing cx={84} cy={80} radius={16} />
	</svg>
);
