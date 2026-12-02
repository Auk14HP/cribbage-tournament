import { BeachBall } from './BeachBall';
import { Sun } from './Sun';

// Summer's motifs beside a title: the sun in its sunglasses and the beach ball, on the box's floor.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<Sun />
		<BeachBall />
	</span>
);
