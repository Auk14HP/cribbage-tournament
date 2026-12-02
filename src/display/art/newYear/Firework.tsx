import type { MovingProps } from '../artwork';
import { outlineColour } from '../drawing';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { partyColoursInTurn } from './partyColours';
import { OutlinedLines } from '../OutlinedLines';

// How many rays the firework bursts into.
const rayCount = 12;

// The firework's rays from its centre, each with a spark at its end, in party colours in turn.
const rays = Array.from({ length: rayCount }, (_, ray) => {
	const angle = (ray * 2 * Math.PI) / rayCount;
	const reach = ray % 2 === 0 ? 38 : 30;
	const findPointAtRadius = (radius: number) => ({
		x: Number((50 + radius * Math.sin(angle)).toFixed(2)),
		y: Number((50 - radius * Math.cos(angle)).toFixed(2)),
	});
	return {
		start: findPointAtRadius(10),
		end: findPointAtRadius(reach),
		colour: partyColoursInTurn[ray % partyColoursInTurn.length],
	};
});

// The champagne gold of the sparkles round the firework.
const sparkleColour = '#fff3c4';

/*
 * New Year's motif for the Winners Bracket's champion: a firework bursting in party colours, each
 * ray outlined and ending in a spark, sparkles twinkling round it.
 */
export const Firework = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<OutlinedLines
			lines={rays.map(({ start, end, colour }) => ({
				d: `M${start.x} ${start.y} L${end.x} ${end.y}`,
				colour,
			}))}
			width={3.6}
			outlineWidth={6}
		/>
		{rays.map(({ end, colour }) => (
			<circle
				key={`${end.x} ${end.y}`}
				cx={end.x}
				cy={end.y}
				r="4"
				fill={colour}
				stroke={outlineColour}
				strokeWidth="1.2"
			/>
		))}
		<circle cx="50" cy="50" r="7" fill="#fff3c4" stroke={outlineColour} strokeWidth="1.4" />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
