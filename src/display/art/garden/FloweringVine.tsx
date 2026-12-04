import type { MovingProps } from '../artwork';
import { outlineColour } from '../drawing';
import { Garland, hangingClass, type HangingProps } from '../Garland';
import { FlowerDrawing } from './Flower';
import { flowerColours } from './flowerColours';

// How many flowers hang along the top of the TV, whatever its width.
const flowerCount = 24;

// The vine's green, and the leaves' green lit and in shade.
const vineGreens = { vine: '#3f8a3a', leaf: '#5cb85c', leafShade: '#3f8f45' };

// A leaf pointing out from the flower's stalk, toward the side given.
const Leaf = ({ side }: { side: 1 | -1 }) => (
	<g transform={`translate(50 30) scale(${side} 1)`}>
		<path
			d="M0 0 C 14 -12, 34 -8, 42 4 C 30 12, 12 12, 0 0 Z"
			fill={vineGreens.leaf}
			stroke={outlineColour}
			strokeWidth="2.4"
			strokeLinejoin="round"
		/>
		<path d="M0 0 C 14 6, 28 8, 42 4 C 30 12, 12 12, 0 0 Z" fill={vineGreens.leafShade} />
	</g>
);

/*
 * The flower in a dip of the vine, still: a flower doesn't twinkle. A leaf either side of its
 * stalk; the flowers take the garden's colours in turn.
 */
const HangingFlower = ({ place }: HangingProps) => (
	<svg viewBox="0 0 100 100" className={hangingClass}>
		<Leaf side={place % 2 === 0 ? 1 : -1} />
		<FlowerDrawing
			cx={50}
			cy={56}
			petalLength={40}
			colours={flowerColours[place % flowerColours.length]}
		/>
	</svg>
);

// Garden's border: a flowering vine along the top of the TV, a flower in each dip.
export const FloweringVine = ({ isMoving }: MovingProps) => (
	<Garland
		dipCount={flowerCount}
		wireColours={[vineGreens.vine]}
		wireClass="border-b-[0.35cqh]"
		Hanging={HangingFlower}
		isMoving={isMoving}
	/>
);
