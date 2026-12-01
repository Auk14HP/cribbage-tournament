import type { MovingProps } from '../artwork';
import { Garland, hangingClass } from '../Garland';
import { BlossomDrawing } from './Blossom';

// How many blossoms hang along the top of the TV, whatever its width.
const blossomCount = 26;

// The blossom in a dip of the branch, still: a flower doesn't twinkle.
const HangingBlossom = () => (
	<svg viewBox="0 0 100 100" className={hangingClass}>
		<BlossomDrawing cx={50} cy={46} petal={20} />
	</svg>
);

// Spring's border: a blossom branch along the top of the TV, a blossom in each dip.
export const BlossomBranch = ({ isMoving }: MovingProps) => (
	<Garland
		dipCount={blossomCount}
		wireColours={['#8a5a3a']}
		wireClass="border-b-[0.35cqh]"
		Hanging={HangingBlossom}
		isMoving={isMoving}
	/>
);
