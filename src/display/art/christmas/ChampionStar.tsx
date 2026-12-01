import type { MovingProps } from '../artwork';
import { outlineColour } from '../drawing';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';

// The champion's star: a point of light and a point of shade on each of its five arms.
const championStar = {
	outline:
		'50,8 60.6,37.4 91.8,38.4 67.1,57.6 75.9,87.6 50,70 24.1,87.6 32.9,57.6 8.2,38.4 39.4,37.4',
	shade: 'M50 52 L50 8 L60.6 37.4 Z M50 52 L91.8 38.4 L67.1 57.6 Z M50 52 L75.9 87.6 L50 70 Z M50 52 L24.1 87.6 L32.9 57.6 Z M50 52 L8.2 38.4 L39.4 37.4 Z',
};

// The pale gold of the sparkles round the champion's star.
const sparkleColour = '#fff6cf';

/*
 * Christmas's motif for the Winners Bracket's champion: a large gold star,
 * sparkles twinkling round it.
 */
export const ChampionStar = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<polygon points={championStar.outline} fill="#ffd23f" />
		<path d={championStar.shade} fill="#e0a800" />
		<polygon
			points={championStar.outline}
			fill="none"
			stroke={outlineColour}
			strokeWidth="2.4"
			strokeLinejoin="round"
		/>
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
