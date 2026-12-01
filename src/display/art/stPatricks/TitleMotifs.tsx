import { PotOfGold } from './PotOfGold';
import { ShamrockDrawing } from './Shamrock';

// St. Patrick's motifs beside a title: a shamrock and the pot of gold, on the box's floor.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<svg viewBox="0 0 100 100" className="h-full overflow-visible">
			<ShamrockDrawing cx={48} cy={48} scale={0.42} />
		</svg>
		<PotOfGold />
	</span>
);
