import { outlineColour } from '../drawing';
import { OutlinedLines } from '../OutlinedLines';
import { oktoberfestColours } from './colours';

// Where the dimples of the glass sit: three across and four down, catching the light.
const dimples = [0, 1, 2].flatMap((column) =>
	[0, 1, 2, 3].map((row) => ({ cx: 22 + column * 16, cy: 46 + row * 14 })),
);

// The rounds of foam heaped on top, left to right, the rightmost in shade.
const foamRounds = [
	{ cx: 18, cy: 30, r: 10, fill: oktoberfestColours.foam },
	{ cx: 33, cy: 23, r: 12, fill: oktoberfestColours.foam },
	{ cx: 50, cy: 25, r: 11, fill: oktoberfestColours.foam },
	{ cx: 63, cy: 31, r: 8, fill: oktoberfestColours.foamShade },
];

/*
 * A dimpled glass stein of beer: gold beer behind dimpled glass, its right side in shade, a
 * glass handle, a thick glass foot, foam heaped over the rim and running down one side, and a
 * white glint down the glass, which is glossy. Drawn in a picture 90 wide and 110 high.
 */
export const SteinDrawing = () => (
	<>
		<ellipse cx="42" cy="106" rx="34" ry="3" fill="#000000" opacity="0.3" />
		<OutlinedLines
			lines={[
				{
					d: 'M66 46 h8 a10 10 0 0 1 10 10 v20 a10 10 0 0 1 -10 10 h-8',
					colour: oktoberfestColours.glass,
				},
			]}
			width={7}
			outlineWidth={11}
		/>
		<rect x="12" y="30" width="56" height="70" rx="6" fill={oktoberfestColours.beer} />
		<path
			d="M50 30 H62 a6 6 0 0 1 6 6 V94 a6 6 0 0 1 -6 6 H50 Z"
			fill={oktoberfestColours.beerShade}
		/>
		{dimples.map(({ cx, cy }) => (
			<ellipse
				key={`${cx} ${cy}`}
				cx={cx}
				cy={cy}
				rx="5"
				ry="5.5"
				fill={oktoberfestColours.beerBubble}
				opacity="0.55"
			/>
		))}
		<rect
			x="10"
			y="96"
			width="60"
			height="8"
			rx="3"
			fill={oktoberfestColours.glass}
			stroke={outlineColour}
			strokeWidth="2"
		/>
		<rect
			x="12"
			y="30"
			width="56"
			height="70"
			rx="6"
			fill="none"
			stroke={outlineColour}
			strokeWidth="2.4"
		/>
		<rect x="16" y="40" width="4" height="50" rx="2" fill="#ffffff" opacity="0.6" />
		{foamRounds.map(({ cx, cy, r, fill }) => (
			<circle
				key={cx}
				cx={cx}
				cy={cy}
				r={r}
				fill={fill}
				stroke={outlineColour}
				strokeWidth="2"
			/>
		))}
		<path d="M10 30 h56 v6 H22 v8 a4 4 0 0 1 -8 0 v-8 h-4 Z" fill={oktoberfestColours.foam} />
		<path
			d="M22 36 v8 a4 4 0 0 1 -8 0 v-8"
			fill="none"
			stroke={outlineColour}
			strokeWidth="2"
			strokeLinecap="round"
		/>
	</>
);

// The stein beside a title, the box's full height.
export const Stein = () => (
	<svg viewBox="0 0 90 110" className="h-full overflow-visible">
		<SteinDrawing />
	</svg>
);
