import type { FC } from 'react';
import type { MovingProps } from './artwork';

// What hangs at the bottom of one dip of a garland: the piece at its place along it.
export interface HangingProps extends MovingProps {
	readonly place: number;
}

/*
 * The class that hangs a piece at the bottom of a dip: centred under it, from just below the
 * wire, and short enough to stay inside the border band.
 */
export const hangingClass =
	'absolute top-[0.9cqh] left-1/2 h-[2.1cqh] -translate-x-1/2 overflow-visible';

/*
 * A border along the top of the TV: a wire, or a streamer, dipping between hooks, with a piece
 * hanging at the bottom of each dip. Each dip takes an equal share of the width, so the garland
 * spans any TV. The wire takes its colours in turn from those given, and its thickness from the
 * class given, a bottom border's width.
 */
export const Garland = ({
	dipCount,
	wireColours,
	wireClass,
	Hanging,
	isMoving,
}: {
	dipCount: number;
	wireColours: readonly string[];
	wireClass: string;
	Hanging: FC<HangingProps>;
	isMoving: boolean;
}) => (
	<div className="flex h-[3cqh]">
		{Array.from({ length: dipCount }, (_, place) => (
			<div key={place} className="relative h-full flex-1">
				<div
					className={`absolute inset-x-0 top-0 h-[1.2cqh] rounded-b-[50%] ${wireClass}`}
					style={{ borderColor: wireColours[place % wireColours.length] }}
				/>
				<Hanging place={place} isMoving={isMoving} />
			</div>
		))}
	</div>
);
