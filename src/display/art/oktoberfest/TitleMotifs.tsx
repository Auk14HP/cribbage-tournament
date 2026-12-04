import { Pretzel } from './Pretzel';
import { Stein } from './Stein';

// Oktoberfest's motifs beside a title: the stein and the pretzel, on the box's floor.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<Stein />
		<Pretzel />
	</span>
);
