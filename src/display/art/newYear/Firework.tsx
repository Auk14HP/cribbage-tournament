import type { MovingProps } from '../artwork';
import { outlineColour } from '../drawing';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { partyColoursInTurn } from './partyColours';

// How many rays the firework bursts into.
const rayCount = 12;

// The firework's rays from its centre, each with a spark at its end, in party colours in turn.
const rays = Array.from({ length: rayCount }, (_, ray) => {
	const angle = (ray * 2 * Math.PI) / rayCount;
	const reach = ray % 2 === 0 ? 38 : 30;
	const at = (radius: number) => ({
		x: Number((50 + radius * Math.sin(angle)).toFixed(2)),
		y: Number((50 - radius * Math.cos(angle)).toFixed(2)),
	});
	return {
		start: at(10),
		end: at(reach),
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
		{rays.map(({ start, end }) => (
			<path
				key={`${end.x} ${end.y}`}
				d={`M${start.x} ${start.y} L${end.x} ${end.y}`}
				stroke={outlineColour}
				strokeWidth="6"
				strokeLinecap="round"
			/>
		))}
		{rays.map(({ start, end, colour }) => (
			<g key={`${end.x} ${end.y}`}>
				<path
					d={`M${start.x} ${start.y} L${end.x} ${end.y}`}
					stroke={colour}
					strokeWidth="3.6"
					strokeLinecap="round"
				/>
				<circle
					cx={end.x}
					cy={end.y}
					r="4"
					fill={colour}
					stroke={outlineColour}
					strokeWidth="1.2"
				/>
			</g>
		))}
		<circle cx="50" cy="50" r="7" fill="#fff3c4" stroke={outlineColour} strokeWidth="1.4" />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
