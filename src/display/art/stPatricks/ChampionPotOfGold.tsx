import type { MovingProps } from '../artwork';
import { cornerSparkles } from '../sparklePlaces';
import { Sparkles } from '../Sparkles';
import { PotOfGoldDrawing } from './PotOfGold';

// The pale gold of the sparkles round the champions' motifs.
export const sparkleColour = '#fff2c2';

/*
 * St. Patrick's motif for the Winners Bracket's champion: the pot of gold, large, sparkles
 * twinkling round it.
 */
export const ChampionPotOfGold = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 100" className="h-full overflow-visible">
		<PotOfGoldDrawing />
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
