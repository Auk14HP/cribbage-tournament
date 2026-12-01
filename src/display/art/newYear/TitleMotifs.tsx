import { MidnightClock } from './MidnightClock';
import { PartyHat } from './PartyHat';

// New Year's motifs beside a title: the clock at midnight and the party hat, on the box's floor.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<MidnightClock />
		<PartyHat />
	</span>
);
