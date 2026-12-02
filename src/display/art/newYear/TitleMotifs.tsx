import { MidnightClock } from './MidnightClock';
import { PartyBlower } from './PartyBlower';

// New Year's motifs beside a title: the clock at midnight and the party blower, on the box's floor.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<MidnightClock />
		<PartyBlower />
	</span>
);
