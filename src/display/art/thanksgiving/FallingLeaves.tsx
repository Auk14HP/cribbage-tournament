import type { MovingProps, PlacedProps } from '../artwork';
import { describeAnimationDelay } from '../drawing';
import { ScatteredBorder } from '../ScatteredBorder';
import { MapleLeafDrawing } from './Leaf';
import { autumnLeafColours } from './leafColours';

// How many leaves fall along the top of the TV, whatever its width.
const leafCount = 40;

/*
 * Each leaf in turn: how tall it is and how far down the band it sits, in cqh. Smaller leaves,
 * farther off, sit lower, so the leaves fill the band rather than lining up. Each sits far enough
 * down that its swing never tips above the band, and high enough that its dip stays inside it,
 * with 0.2cqh to spare at each.
 */
const leaves = [
	{ size: 1.6, depth: 0.45 },
	{ size: 1.2, depth: 1 },
	{ size: 1.4, depth: 0.7 },
	{ size: 1.3, depth: 0.5 },
	{ size: 1.5, depth: 0.6 },
	{ size: 1.2, depth: 0.85 },
	{ size: 1.6, depth: 0.55 },
];

/*
 * How long a leaf takes to rock from one side to the other and back, as --animate-drift in
 * style.css: each leaf sets its own, a little longer.
 */
const driftSeconds = 5;

/*
 * A leaf in the air, sized, coloured and tilted in turn. When allowed to move it rocks from side
 * to side and dips, as a falling leaf does, hanging from its top so it swings rather than spins,
 * each at its own pace and place in the swing.
 */
const FallingLeaf = ({ place, isMoving }: PlacedProps) => (
	<svg
		viewBox="0 0 100 100"
		className={`block origin-top overflow-visible ${isMoving ? 'motion-safe:animate-drift' : ''}`}
		style={{
			height: `${leaves[place % leaves.length].size}cqh`,
			animationDelay: describeAnimationDelay({
				place,
				stepSeconds: 1.3,
				cycleSeconds: driftSeconds,
			}),
			animationDuration: `${driftSeconds + (place % 3) * 0.8}s`,
		}}
	>
		<g transform={`rotate(${((place * 37) % 70) - 35} 50 50)`}>
			<MapleLeafDrawing colours={autumnLeafColours[place % autumnLeafColours.length]} />
		</g>
	</svg>
);

/*
 * Thanksgiving's border: autumn leaves falling along the top of the TV, each at its own size,
 * depth and tilt, red, gold and orange in turn.
 */
export const FallingLeaves = ({ isMoving }: MovingProps) => (
	<ScatteredBorder
		pieceCount={leafCount}
		depths={leaves.map(({ depth }) => depth)}
		Piece={FallingLeaf}
		isMoving={isMoving}
	/>
);
