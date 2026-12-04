import type { CSSProperties, FC } from 'react';
import type { MovingProps } from './artwork';

// A piece scattered along the border, by its place along it.
export interface ScatteredProps extends MovingProps {
	readonly place: number;
}

// How far off its share's middle each piece sits in turn, as a share of its share's width.
const offsets = [-0.3, 0.2, -0.1, 0.35, 0.05, -0.25, 0.3];

/*
 * A border along the top of the TV of pieces scattered through the band rather than hung in a
 * row: each takes an equal share of the width, so the border spans any TV, and sits off its
 * share's middle and at its own height, taken in turn from the heights given, in cqh, so
 * neighbours don't line up. The piece draws itself at its own size, and moves if it may. The row
 * is padded at either end so no piece drifts past the safe area's sides.
 */
export const ScatteredBorder = ({
	pieceCount,
	heights,
	Piece,
	isMoving,
}: {
	pieceCount: number;
	heights: readonly number[];
	Piece: FC<ScatteredProps>;
	isMoving: boolean;
}) => (
	<div className="flex h-[3cqh] px-[1.5cqh]">
		{Array.from({ length: pieceCount }, (_, place) => (
			<div key={place} className="relative h-full flex-1">
				<div
					className="absolute"
					style={
						{
							top: `${heights[place % heights.length]}cqh`,
							left: `${50 + offsets[place % offsets.length] * 100}%`,
							translate: '-50% 0',
						} as CSSProperties
					}
				>
					<Piece place={place} isMoving={isMoving} />
				</div>
			</div>
		))}
	</div>
);
