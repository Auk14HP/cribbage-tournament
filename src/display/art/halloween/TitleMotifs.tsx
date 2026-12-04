import type { MovingProps } from '../artwork';
import { Ghost } from './Ghost';
import { JackOLantern } from './JackOLantern';

/*
 * Halloween's motifs beside a title: the jack-o'-lantern and the ghost with its bat, on the box's
 * floor.
 */
export const TitleMotifs = ({ isMoving }: MovingProps) => (
	<span className="flex h-full items-end gap-[0.4cqh]">
		<JackOLantern isMoving={isMoving} />
		<Ghost />
	</span>
);
