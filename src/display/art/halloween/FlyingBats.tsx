import type { MovingProps, PlacedProps } from '../artwork';
import { describeAnimationDelay } from '../drawing';
import { ScatteredBorder } from '../ScatteredBorder';
import { BatDrawing } from './Bat';
import { halloweenColours } from './colours';

// How many bats fly along the top of the TV, whatever its width.
const batCount = 22;

/*
 * How far down the band each bat flies in turn, in cqh: high enough that its bob stays inside the
 * band, with 0.2cqh to spare.
 */
const batDepths = [0.2, 0.8, 0.45, 0.9, 0.3, 0.65, 0.55];

// The bats' colours in turn, each with its bones: pumpkin orange and witching violet.
const batColours = [
	{ bodyColour: halloweenColours.pumpkin, boneColour: halloweenColours.pumpkinShade },
	{ bodyColour: halloweenColours.violet, boneColour: halloweenColours.violetShade },
];

/*
 * One beat of a bat's wings, and one bob up and down: as --animate-flap and --animate-bob in
 * style.css.
 */
const flapSeconds = 0.7;
const bobSeconds = 2.8;

/*
 * A bat in flight, coloured in turn. When allowed to move it flaps its wings and bobs, each at its
 * own place in the beat, so the bats don't flap together.
 */
const FlyingBat = ({ place, isMoving }: PlacedProps) => (
	<div
		className={isMoving ? 'motion-safe:animate-bob' : ''}
		style={{
			animationDelay: describeAnimationDelay({
				place,
				stepSeconds: 0.9,
				cycleSeconds: bobSeconds,
			}),
		}}
	>
		<svg
			viewBox="0 -2 60 26"
			className={`block h-[1.5cqh] overflow-visible ${isMoving ? 'motion-safe:animate-flap' : ''}`}
			style={{
				animationDelay: describeAnimationDelay({
					place,
					stepSeconds: 0.23,
					cycleSeconds: flapSeconds,
				}),
			}}
		>
			<BatDrawing {...batColours[place % batColours.length]} />
		</svg>
	</div>
);

/*
 * Halloween's border: orange and violet bats flying along the top of the TV, each at its own
 * depth.
 */
export const FlyingBats = ({ isMoving }: MovingProps) => (
	<ScatteredBorder
		pieceCount={batCount}
		depths={batDepths}
		Piece={FlyingBat}
		isMoving={isMoving}
	/>
);
