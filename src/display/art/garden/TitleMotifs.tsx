import { Bee } from './Bee';
import { WateringCan } from './WateringCan';

// Garden's motifs beside a title: the watering can on the box's floor, the bee flying above it.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<WateringCan />
		<Bee />
	</span>
);
