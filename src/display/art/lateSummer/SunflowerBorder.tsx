import type { MovingProps } from '../artwork';
import { Garland, hangingClass } from '../Garland';
import { SunflowerHeadDrawing } from './Sunflower';

// How many sunflowers hang along the top of the TV, whatever its width.
const sunflowerCount = 24;

// The sunflower in a dip of the twine, still: a flower doesn't twinkle.
const HangingSunflower = () => (
	<svg viewBox="0 0 100 100" className={hangingClass}>
		<SunflowerHeadDrawing cx={50} cy={50} petalLength={46} />
	</svg>
);

// Late Summer's border: sunflowers along the top of the TV, one in each dip of a length of twine.
export const SunflowerBorder = ({ isMoving }: MovingProps) => (
	<Garland
		dipCount={sunflowerCount}
		wireColours={['#b08a4a']}
		wireClass="border-b-[0.3cqh]"
		Hanging={HangingSunflower}
		isMoving={isMoving}
	/>
);
