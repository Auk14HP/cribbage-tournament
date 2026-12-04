import { FireworkBursts } from './FireworkBurst';
import { Flag } from './Flag';

// The Fourth of July's motifs beside a title: the flag on its pole and fireworks bursting.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<Flag />
		<FireworkBursts />
	</span>
);
