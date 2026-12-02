import type { MovingProps } from '../artwork';
import { outlineColour } from '../drawing';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { FlowerDrawing } from './Flower';
import { flowerColours } from './flowerColours';

// The pale yellow of the sparkles round the champions' motifs.
export const sparkleColour = '#fff6c9';

/*
 * Garden's motif for the Winners Bracket's champion: a large violet flower in full bloom on its
 * stem, sparkles twinkling round it.
 */
export const ChampionFlower = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<path
			d="M50 60 Q 46 80 52 98"
			fill="none"
			stroke={outlineColour}
			strokeWidth="7"
			strokeLinecap="round"
		/>
		<path
			d="M50 60 Q 46 80 52 98"
			fill="none"
			stroke="#3f8a3a"
			strokeWidth="4.4"
			strokeLinecap="round"
		/>
		<path
			d="M49 84 C 60 72, 76 74, 80 80 C 70 88, 58 88, 49 84 Z"
			fill="#5cb85c"
			stroke={outlineColour}
			strokeWidth="1.6"
			strokeLinejoin="round"
		/>
		<FlowerDrawing cx={50} cy={42} petal={30} colours={flowerColours[0]} />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
