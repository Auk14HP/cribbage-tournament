import { Pie } from './Pie';
import { Turkey } from './Turkey';

// Thanksgiving's motifs beside a title: the turkey and the pie, on the box's floor.
export const TitleMotifs = () => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<Turkey />
		<Pie />
	</span>
);
