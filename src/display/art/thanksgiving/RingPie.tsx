import type { CSSProperties } from 'react';
import { outlineColour } from '../drawing';
import { PieTopDrawing } from './Pie';

// How many slices the pie is cut into, one eaten at each such share of the screen's time.
const sliceCount = 6;

// The pie's place in the ring's hole, how far its crust reaches, and its tin's rim beyond it.
const pie = { cx: 18, cy: 18, radius: 9.2, tinRadius: 10.1 };

// The tin's metal, and its floor where a slice has been eaten.
const tinColours = { rim: '#a9b4bf', floor: '#7d8893' };

/*
 * Returns the place at the distance given from the pie's middle, the share of a turn given
 * clockwise from the top.
 */
const findPoint = (radius: number, turn: number) => {
	const angle = turn * 2 * Math.PI;
	return {
		x: Number((pie.cx + radius * Math.sin(angle)).toFixed(2)),
		y: Number((pie.cy - radius * Math.cos(angle)).toFixed(2)),
	};
};

// Returns a wedge of the radius given, over the slice given, counted clockwise from the top.
const describeWedge = (slice: number, radius: number) => {
	const start = findPoint(radius, slice / sliceCount);
	const end = findPoint(radius, (slice + 1) / sliceCount);
	return `M${pie.cx} ${pie.cy} L${start.x} ${start.y} A ${radius} ${radius} 0 0 1 ${end.x} ${end.y} Z`;
};

// The cuts between the slices, from the pie's middle out through its crust.
const cuts = Array.from({ length: sliceCount }, (_, cut) => {
	const end = findPoint(pie.radius, cut / sliceCount);
	return `M${pie.cx} ${pie.cy} L${end.x} ${end.y}`;
}).join(' ');

/*
 * Thanksgiving's ring motif: a lattice pie seen from above in its tin, cut into six slices and
 * eaten a slice at a time, clockwise from the top, one gone at each sixth of the screen's time.
 * Each eaten slice is a wedge of bare tin laid over the pie at its time, a hairline of its own
 * colour closing the seam beside the last, timed from the ring's own start by the times the ring
 * sets (--countdown-duration and --countdown-elapsed), so a TV reloaded mid-screen shows as many
 * slices eaten as the ring has filled sixths. Under reduced
 * motion the pie stays whole. Drawn in the countdown ring's own units, centred in the ring's hole,
 * and turned a quarter back, since the ring is turned a quarter so it fills from the top.
 */
export const RingPie = () => (
	<g transform={`rotate(90 ${pie.cx} ${pie.cy})`}>
		<circle cx={pie.cx} cy={pie.cy} r={pie.tinRadius} fill={tinColours.rim} />
		<PieTopDrawing
			cx={pie.cx}
			cy={pie.cy}
			rx={pie.radius - 1}
			ry={pie.radius - 1}
			outlineWidth={0.4}
		/>
		<path d={cuts} stroke={outlineColour} strokeWidth="0.4" strokeLinecap="round" />
		{Array.from({ length: sliceCount }, (_, slice) => (
			// Named for the browser tests, which count the slices eaten.
			<g
				key={slice}
				data-testid="ring pie slice eaten"
				className="motion-safe:animate-eat-slice opacity-0"
				style={{ '--slice-share': (slice + 1) / sliceCount } as CSSProperties}
			>
				<path
					d={describeWedge(slice, pie.tinRadius)}
					fill={tinColours.rim}
					stroke={tinColours.rim}
					strokeWidth="0.2"
				/>
				<path
					d={describeWedge(slice, pie.radius - 1)}
					fill={tinColours.floor}
					stroke={tinColours.floor}
					strokeWidth="0.2"
				/>
			</g>
		))}
		<circle
			cx={pie.cx}
			cy={pie.cy}
			r={pie.tinRadius}
			fill="none"
			stroke={outlineColour}
			strokeWidth="0.4"
		/>
	</g>
);
