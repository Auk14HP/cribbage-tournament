import type { MovingProps } from '../artwork';
import { describeTwinkle, outlineColour } from '../drawing';
import { Garland, hangingClass, type HangingProps } from '../Garland';
import { partyColoursInTurn } from './partyColours';

// How many dips the streamers make along the top of the TV, whatever its width.
const dipCount = 24;

/*
 * The confetti falling from the dip at the place given: a round sequin, glossy so it has a glint,
 * twinkling when allowed to move, and two flat paper pieces tumbling either side of it.
 */
const Confetti = ({ place, isMoving }: HangingProps) => {
	const sequin = partyColoursInTurn[(place + 1) % partyColoursInTurn.length];
	const paperLeft = partyColoursInTurn[(place + 2) % partyColoursInTurn.length];
	const paperRight = partyColoursInTurn[(place + 3) % partyColoursInTurn.length];
	const { className, style } = describeTwinkle({ isMoving, place, glowColour: sequin });
	return (
		<svg viewBox="0 0 20 30" className={hangingClass}>
			<rect
				x="-2"
				y="5"
				width="8"
				height="5"
				fill={paperLeft}
				stroke={outlineColour}
				strokeWidth="0.8"
				transform="rotate(-30 2 7.5)"
			/>
			<rect
				x="14"
				y="20"
				width="8"
				height="5"
				fill={paperRight}
				stroke={outlineColour}
				strokeWidth="0.8"
				transform="rotate(25 18 22.5)"
			/>
			<g className={className} style={style}>
				<circle cx="10" cy="15" r="7" fill={sequin} />
				<path
					d="M10 8 A 7 7 0 0 1 10 22 A 3.8 7 0 0 0 10 8 Z"
					fill="#000000"
					opacity="0.18"
				/>
				<circle
					cx="10"
					cy="15"
					r="7"
					fill="none"
					stroke={outlineColour}
					strokeWidth="0.9"
				/>
				<ellipse cx="7.6" cy="12.4" rx="1.4" ry="2.4" fill="#ffffff" opacity="0.7" />
			</g>
		</svg>
	);
};

/*
 * New Year's border: streamers looped along the top of the TV in party colours, confetti falling
 * from each loop.
 */
export const Streamers = ({ isMoving }: MovingProps) => (
	<Garland
		dipCount={dipCount}
		wireColours={partyColoursInTurn}
		wireClass="border-b-[0.4cqh]"
		Hanging={Confetti}
		isMoving={isMoving}
	/>
);
