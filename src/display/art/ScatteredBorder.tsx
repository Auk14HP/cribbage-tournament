import type { FC } from 'react';
import type { PlacedProps } from './artwork';

// How far sideways each piece sits in turn from its share's middle, as a share of its width.
const sideShifts = [-0.3, 0.2, -0.1, 0.35, 0.05, -0.25, 0.3];

/*
 * A border along the top of the TV of pieces scattered through the band rather than hung in a
 * row: each takes an equal share of the width, so the border spans any TV, and sits shifted
 * sideways from its share's middle and at its own depth down the band, taken in turn from the
 * depths given, in cqh, so neighbours don't line up. The piece draws itself at its own size, and
 * moves if it may. The row is padded at either end so no piece drifts past the safe area's sides.
 */
export const ScatteredBorder = ({
	pieceCount,
	depths,
	Piece,
	isMoving,
}: {
	pieceCount: number;
	depths: readonly number[];
	Piece: FC<PlacedProps>;
	isMoving: boolean;
}) => (
	<div className="flex h-[3cqh] px-[1.5cqh]">
		{Array.from({ length: pieceCount }, (_, place) => (
			<div key={place} className="relative h-full flex-1">
				<div
					className="absolute"
					style={{
						top: `${depths[place % depths.length]}cqh`,
						left: `${50 + sideShifts[place % sideShifts.length] * 100}%`,
						translate: '-50% 0',
					}}
				>
					<Piece place={place} isMoving={isMoving} />
				</div>
			</div>
		))}
	</div>
);
