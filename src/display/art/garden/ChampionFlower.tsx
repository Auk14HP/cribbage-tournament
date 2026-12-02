import type { MovingProps } from '../artwork';
import { outlineColour } from '../drawing';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { FlowerDrawing } from './Flower';
import { flowerColours } from './flowerColours';
import { OutlinedLines } from '../OutlinedLines';

// The pale yellow of the sparkles round the champions' motifs.
export const sparkleColour = '#fff6c9';

/*
 * Garden's motif for the Winners Bracket's champion: a large violet flower in full bloom on its
 * stem, sparkles twinkling round it.
 */
export const ChampionFlower = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<OutlinedLines
			lines={[{ d: 'M50 60 Q 46 80 52 98', colour: '#3f8a3a' }]}
			width={4.4}
			outlineWidth={7}
		/>
		<path
			d="M49 84 C 60 72, 76 74, 80 80 C 70 88, 58 88, 49 84 Z"
			fill="#5cb85c"
			stroke={outlineColour}
			strokeWidth="1.6"
			strokeLinejoin="round"
		/>
		<FlowerDrawing cx={50} cy={42} petalLength={30} colours={flowerColours[0]} />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
