import { outlineColour } from '../drawing';

// The wheat's gold, lit and in shade, and the ribbon tying the sheaf.
const wheatColours = { lit: '#f2c45a', shade: '#cf9a2e', ribbon: '#c0622a' };

// Each stalk of the sheaf: where its ear's tip sits and how far it leans.
const stalks = [
	{ tipX: 26, tipY: 10, lean: -22 },
	{ tipX: 50, tipY: 4, lean: 0 },
	{ tipX: 74, tipY: 10, lean: 22 },
];

// How many pairs of grains each ear has, from its tip down.
const grainPairs = 6;

/*
 * One ear of wheat, its tip at the place given and leaning by the angle given: pairs of grains
 * either side of the stalk, those on the right in shade, and fine whiskers from the tip.
 */
const Ear = ({ tipX, tipY, lean }: { tipX: number; tipY: number; lean: number }) => (
	<g transform={`rotate(${lean} ${tipX} ${tipY + 30})`}>
		<path
			d={`M${tipX} ${tipY + 2} L${tipX - 4} ${tipY - 8} M${tipX} ${tipY + 2} L${tipX + 4} ${tipY - 8} M${tipX} ${tipY + 2} V${tipY - 9}`}
			stroke={wheatColours.lit}
			strokeWidth="1"
			strokeLinecap="round"
		/>
		{Array.from({ length: grainPairs }, (_, pair) => {
			const y = tipY + 5 + pair * 5.6;
			return [
				{ side: -1, fill: wheatColours.lit },
				{ side: 1, fill: wheatColours.shade },
			].map(({ side, fill }) => (
				<ellipse
					key={`${pair} ${side}`}
					cx={tipX + side * 4}
					cy={y}
					rx="4.2"
					ry="6"
					fill={fill}
					stroke={outlineColour}
					strokeWidth="1"
					transform={`rotate(${side * 22} ${tipX + side * 4} ${y})`}
				/>
			));
		})}
		<ellipse
			cx={tipX}
			cy={tipY + 3}
			rx="2.6"
			ry="4.4"
			fill={wheatColours.lit}
			stroke={outlineColour}
			strokeWidth="1"
		/>
	</g>
);

/*
 * A sheaf of wheat: three golden ears on long stalks fanning out above a rust ribbon tied round
 * their middle. Drawn in a picture 100 wide and 110 high.
 */
export const WheatDrawing = () => (
	<>
		<ellipse cx="50" cy="106" rx="24" ry="3" fill="#000000" opacity="0.3" />
		{stalks.map(({ tipX, tipY, lean }) => (
			<path
				key={tipX}
				d={`M50 104 L50 70 L${tipX} ${tipY + 36}`}
				fill="none"
				stroke={outlineColour}
				strokeWidth="6"
				strokeLinejoin="round"
				strokeLinecap="round"
				transform={`rotate(${lean * 0.15} 50 70)`}
			/>
		))}
		{stalks.map(({ tipX, tipY, lean }) => (
			<path
				key={tipX}
				d={`M50 104 L50 70 L${tipX} ${tipY + 36}`}
				fill="none"
				stroke={wheatColours.shade}
				strokeWidth="3.6"
				strokeLinejoin="round"
				strokeLinecap="round"
				transform={`rotate(${lean * 0.15} 50 70)`}
			/>
		))}
		{stalks.map((stalk) => (
			<Ear key={stalk.tipX} {...stalk} />
		))}
		<path
			d="M42 74 H58 V80 H42 Z M42 77 C 34 70, 28 76, 32 82 Z M58 77 C 66 70, 72 76, 68 82 Z"
			fill={wheatColours.ribbon}
			stroke={outlineColour}
			strokeWidth="1.4"
			strokeLinejoin="round"
		/>
	</>
);

// The sheaf of wheat beside a title, the box's full height.
export const Wheat = () => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<WheatDrawing />
	</svg>
);
