import { heartReds } from './heartReds';
import { HeartDrawing } from './Heart';
import { FiveOfHearts } from './FiveOfHearts';

// Valentine's motifs beside a title: a red heart and the five of hearts, on the box's floor.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<svg viewBox="-2 -2 104 104" className="h-[85%] overflow-visible">
			<ellipse cx="50" cy="99" rx="28" ry="3" fill="#000000" opacity="0.3" />
			<HeartDrawing lit={heartReds.red.lit} shade={heartReds.red.shade} />
		</svg>
		<FiveOfHearts />
	</span>
);
