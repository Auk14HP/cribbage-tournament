import type { MovingProps } from '../artwork';
import { ScatteredBorder, type ScatteredProps } from '../ScatteredBorder';
import { MapleLeafDrawing } from './Leaf';
import { autumnLeafColours } from './leafColours';

// How many leaves fall along the top of the TV, whatever its width.
const leafCount = 40;

/*
 * How far down the band each leaf sits in turn, in cqh: far enough that its swing never tips
 * above the band and short enough that its drift stays inside it.
 */
const leafHeights = [0.3, 0.6, 0.4, 0.55, 0.3, 0.5, 0.35];

/*
 * How long a leaf takes to rock from one side to the other and back, as --animate-drift in
 * style.css: each leaf sets its own, a little longer.
 */
const driftSeconds = 5;

/*
 * A leaf in the air, coloured and tilted in turn. When allowed to move it rocks from side to side
 * and dips, as a falling leaf does, hanging from its top so it swings rather than spins, each at
 * its own pace and place in the swing.
 */
const FallingLeaf = ({ place, isMoving }: ScatteredProps) => (
	<svg
		viewBox="0 0 100 100"
		className={`block h-[1.8cqh] origin-top overflow-visible ${isMoving ? 'motion-safe:animate-drift' : ''}`}
		style={{
			animationDelay: `${-((place * 1.3) % driftSeconds)}s`,
			animationDuration: `${driftSeconds + (place % 3) * 0.8}s`,
		}}
	>
		<g transform={`rotate(${((place * 37) % 70) - 35} 50 50)`}>
			<MapleLeafDrawing colours={autumnLeafColours[place % autumnLeafColours.length]} />
		</g>
	</svg>
);

/*
 * Thanksgiving's border: autumn leaves falling along the top of the TV, each at its own height and
 * tilt, red, gold and orange in turn.
 */
export const FallingLeaves = ({ isMoving }: MovingProps) => (
	<ScatteredBorder
		pieceCount={leafCount}
		heights={leafHeights}
		Piece={FallingLeaf}
		isMoving={isMoving}
	/>
);
