import type { MovingProps } from '../artwork';
import { Garland, hangingClass, type HangingProps } from '../Garland';
import { MapleLeafDrawing } from './Leaf';
import { autumnLeafColours } from './leafColours';

// How many leaves hang along the top of the TV, whatever its width.
const leafCount = 26;

/*
 * The leaf in a dip of the twine, its colour taken in turn and each tilted its own way, as if
 * caught mid-fall. Still: a leaf doesn't twinkle.
 */
const HangingLeaf = ({ place }: HangingProps) => (
	<svg viewBox="0 0 100 100" className={hangingClass}>
		<g transform={`rotate(${((place * 37) % 60) - 30} 50 50)`}>
			<MapleLeafDrawing colours={autumnLeafColours[place % autumnLeafColours.length]} />
		</g>
	</svg>
);

/*
 * Thanksgiving's border: falling leaves along the top of the TV, one in each dip of a length of
 * twine.
 */
export const FallingLeaves = ({ isMoving }: MovingProps) => (
	<Garland
		dipCount={leafCount}
		wireColours={['#c9a06a']}
		wireClass="border-b-[0.3cqh]"
		Hanging={HangingLeaf}
		isMoving={isMoving}
	/>
);
