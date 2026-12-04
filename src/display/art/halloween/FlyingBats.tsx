import type { MovingProps } from '../artwork';
import { ScatteredBorder, type ScatteredProps } from '../ScatteredBorder';
import { BatDrawing } from './Bat';
import { halloweenColours } from './colours';

// How many bats fly along the top of the TV, whatever its width.
const batCount = 22;

/*
 * How far down the band each bat flies in turn, in cqh: short enough that its bob stays inside
 * the band.
 */
const batHeights = [0.2, 0.9, 0.5, 1.1, 0.35, 0.75, 0.6];

// The bats' colours in turn, each with its bones: pumpkin orange and witching violet.
const batColours = [
	{ colour: halloweenColours.pumpkin, boneColour: halloweenColours.pumpkinShade },
	{ colour: halloweenColours.violet, boneColour: halloweenColours.violetShade },
];

/*
 * A bat in flight, coloured in turn. When allowed to move it flaps its wings and bobs, each at its
 * own place in the beat, so the bats don't flap together.
 */
const FlyingBat = ({ place, isMoving }: ScatteredProps) => (
	<div
		className={isMoving ? 'motion-safe:animate-bob' : ''}
		style={{ animationDelay: `${-((place * 0.9) % 2.8)}s` }}
	>
		<svg
			viewBox="0 -2 60 26"
			className={`block h-[1.5cqh] overflow-visible ${isMoving ? 'motion-safe:animate-flap' : ''}`}
			style={{ animationDelay: `${-((place * 0.23) % 0.7)}s` }}
		>
			<BatDrawing {...batColours[place % batColours.length]} />
		</svg>
	</div>
);

/*
 * Halloween's border: orange and violet bats flying along the top of the TV, each at its own
 * height.
 */
export const FlyingBats = ({ isMoving }: MovingProps) => (
	<ScatteredBorder
		pieceCount={batCount}
		heights={batHeights}
		Piece={FlyingBat}
		isMoving={isMoving}
	/>
);
