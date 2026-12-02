import type { MovingProps } from '../artwork';
import { Garland, hangingClass } from '../Garland';
import { ShamrockDrawing } from './Shamrock';

// How many shamrocks hang along the top of the TV, whatever its width.
const shamrockCount = 26;

/*
 * The shamrock hanging in a dip of the garland. Flat leaves have no glint or glow, so the
 * shamrocks stay still; the garland is the one border that doesn't twinkle.
 */
const HangingShamrock = () => (
	<svg viewBox="0 0 100 100" className={hangingClass}>
		<ShamrockDrawing cx={50} cy={46} scale={0.5} />
	</svg>
);

// St. Patrick's border: a garland of shamrocks along the top of the TV, one in each dip of a vine.
export const ShamrockGarland = ({ isMoving }: MovingProps) => (
	<Garland
		dipCount={shamrockCount}
		wireColours={['#2a8a45']}
		wireClass="border-b-[0.3cqh]"
		Hanging={HangingShamrock}
		isMoving={isMoving}
	/>
);
