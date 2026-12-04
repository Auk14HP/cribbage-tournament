import { outlineColour } from '../drawing';
import { Garland, hangingClass, type HangingProps } from '../Garland';
import { BatDrawing } from './Bat';
import { moonlight } from './colours';

// How many pennants hang along the top of the TV, whatever its width.
const pennantCount = 20;

// The pennants' colours in turn: pumpkin orange and ghostly white.
const pennantColours = ['#ff8a1f', '#f3eefa'];

/*
 * A pennant hanging in a dip of the string, twice as wide as it is long so the bat across it
 * reads from across the room. Still: bunting doesn't twinkle.
 */
const Pennant = ({ place }: HangingProps) => (
	<svg viewBox="0 0 220 100" className={hangingClass}>
		<polygon
			points="4,2 216,2 110,98"
			fill={pennantColours[place % pennantColours.length]}
			stroke={outlineColour}
			strokeWidth="4"
			strokeLinejoin="round"
		/>
		<BatDrawing transform="translate(44 4) scale(2.2)" />
	</svg>
);

// Halloween's border: bunting along the top of the TV, orange and white pennants, each with a bat.
export const BatBunting = ({ isMoving }: { isMoving: boolean }) => (
	<Garland
		dipCount={pennantCount}
		wireColours={[moonlight]}
		wireClass="border-b-[0.25cqh]"
		Hanging={Pennant}
		isMoving={isMoving}
	/>
);
