import { describeRightShade, outlineColour } from '../drawing';
import { OutlinedLines } from '../OutlinedLines';

// The turkey's browns, its feathers' colours in turn, and its face.
const turkeyColours = {
	body: '#8a5a2b',
	bodyShade: '#6b4220',
	wing: '#6b4220',
	head: '#b07a44',
	beak: '#f2b632',
	wattle: '#d63a2a',
	feet: '#f2a032',
	eye: '#ffffff',
	pupil: '#1b0f0a',
};

// The tail's feathers in turn, back row then front: red, orange, gold and brown.
const featherColours = ['#c8321e', '#f07a1c', '#f2b632', '#8a5a2b'];

// Where the tail fans from, and how far each row of feathers reaches.
const tailRoot = { x: 55, y: 66 };

/*
 * Returns the feathers of one row of the tail, fanned across the angles given, each a long oval
 * from the tail's root, the length given.
 */
const listFeathers = (angles: readonly number[], length: number) =>
	angles.map((angle, feather) => ({
		angle,
		length,
		fill: featherColours[feather % featherColours.length],
	}));

const backFeathers = listFeathers([-75, -50, -25, 0, 25, 50, 75], 50);
const frontFeathers = listFeathers([-60, -30, 0, 30, 60], 38);

/*
 * A turkey facing the room: a fanned tail of red, orange, gold and brown feathers in two rows, a
 * round brown body, its right side in shade, a wing either side, a head with a gold beak and red
 * wattle, and orange feet. Flat, so no glint. Drawn in a picture 110 wide and 110 high.
 */
export const TurkeyDrawing = () => (
	<>
		<ellipse cx="55" cy="106" rx="30" ry="3" fill="#000000" opacity="0.3" />
		{[...backFeathers, ...frontFeathers].map(({ angle, length, fill }) => (
			<ellipse
				key={`${angle} ${length}`}
				cx={tailRoot.x}
				cy={tailRoot.y - length / 2}
				rx={length * 0.2}
				ry={length / 2}
				transform={`rotate(${angle} ${tailRoot.x} ${tailRoot.y})`}
				fill={fill}
				stroke={outlineColour}
				strokeWidth="2"
			/>
		))}
		<OutlinedLines
			lines={[
				{ d: 'M46 90 V102 M42 103 L46 102 L50 103', colour: turkeyColours.feet },
				{ d: 'M64 90 V102 M60 103 L64 102 L68 103', colour: turkeyColours.feet },
			]}
			width={2.6}
			outlineWidth={5}
		/>
		<circle cx="55" cy="72" r="24" fill={turkeyColours.body} />
		<path
			d={describeRightShade({ cx: 55, cy: 72, radius: 24 })}
			fill={turkeyColours.bodyShade}
		/>
		<circle cx="55" cy="72" r="24" fill="none" stroke={outlineColour} strokeWidth="2.4" />
		{[
			{ cx: 35, turn: 20 },
			{ cx: 75, turn: -20 },
		].map(({ cx, turn }) => (
			<ellipse
				key={cx}
				cx={cx}
				cy="76"
				rx="8"
				ry="14"
				transform={`rotate(${turn} ${cx} 76)`}
				fill={turkeyColours.wing}
				stroke={outlineColour}
				strokeWidth="2"
			/>
		))}
		<circle
			cx="55"
			cy="46"
			r="12"
			fill={turkeyColours.head}
			stroke={outlineColour}
			strokeWidth="2.2"
		/>
		{[50, 60].map((cx) => (
			<g key={cx}>
				<circle cx={cx} cy="43" r="3" fill={turkeyColours.eye} />
				<circle cx={cx} cy="43.6" r="1.6" fill={turkeyColours.pupil} />
			</g>
		))}
		<path
			d="M55 54 C 51 56, 51 64, 54 66 C 57 64, 58 58, 56 54 Z"
			fill={turkeyColours.wattle}
			stroke={outlineColour}
			strokeWidth="1.6"
		/>
		<polygon
			points="50,48 60,48 55,55"
			fill={turkeyColours.beak}
			stroke={outlineColour}
			strokeWidth="1.6"
			strokeLinejoin="round"
		/>
	</>
);

// The turkey beside a title, the box's full height.
export const Turkey = () => (
	<svg viewBox="0 0 110 110" className="h-full overflow-visible">
		<TurkeyDrawing />
	</svg>
);
