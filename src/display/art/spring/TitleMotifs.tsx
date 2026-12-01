import { Robin } from './Robin';
import { Tulips } from './Tulips';

// Spring's motifs beside a title: the tulips and the robin, on the box's floor.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<Tulips />
		<Robin />
	</span>
);
