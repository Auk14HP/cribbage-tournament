import { Sunflower } from './Sunflower';
import { Wheat } from './Wheat';

// Late Summer's motifs beside a title: the sunflower and the sheaf of wheat, on the box's floor.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<Sunflower />
		<Wheat />
	</span>
);
