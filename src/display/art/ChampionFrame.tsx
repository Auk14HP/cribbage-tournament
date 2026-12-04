import type { ReactNode } from 'react';
import { cornerSparkles } from './sparklePlaces';
import { Sparkles } from './Sparkles';

/*
 * The picture a champion's motif is drawn in, the height of the box given: 100 wide and the
 * height given, its drawing as given, and sparkles in its corners in the colour given, twinkling
 * when allowed to move.
 */
export const ChampionFrame = ({
	height,
	sparkleColour,
	isMoving,
	children,
}: {
	height: number;
	sparkleColour: string;
	isMoving: boolean;
	children: ReactNode;
}) => (
	<svg viewBox={`0 0 100 ${height}`} className="h-full overflow-visible">
		{children}
		<Sparkles places={cornerSparkles} colour={sparkleColour} isMoving={isMoving} />
	</svg>
);
