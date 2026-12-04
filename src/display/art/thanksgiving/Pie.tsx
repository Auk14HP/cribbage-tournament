import { outlineColour } from '../drawing';

// The pie's crust, lit and in shade, its apple filling, and the tin it is baked in.
const pieColours = {
	crust: '#e8b77a',
	crustShade: '#c98a4a',
	filling: '#f0b847',
	fillingShade: '#c98a14',
	tin: '#a9b4bf',
	tinShade: '#7d8893',
};

/*
 * Returns the half length of a chord across an oval of the radii given, the offset given from
 * its centre: how far a lattice strip runs either side of its middle.
 */
const findHalfChord = (radius: number, otherRadius: number, offset: number) =>
	radius * Math.sqrt(1 - (offset / otherRadius) ** 2);

/*
 * The lattice over a pie's filling, an oval centred on the place given at the radii given: three
 * strips one way and two the other, each running to the filling's edge.
 */
const describeLattice = ({
	cx,
	cy,
	rx,
	ry,
}: {
	cx: number;
	cy: number;
	rx: number;
	ry: number;
}) => {
	const across = [-0.55, 0, 0.55].map((share) => {
		const x = cx + rx * share;
		const half = findHalfChord(ry, rx, x - cx);
		return `M${x.toFixed(2)} ${(cy - half).toFixed(2)} V${(cy + half).toFixed(2)}`;
	});
	const along = [-0.45, 0.45].map((share) => {
		const y = cy + ry * share;
		const half = findHalfChord(rx, ry, y - cy);
		return `M${(cx - half).toFixed(2)} ${y.toFixed(2)} H${(cx + half).toFixed(2)}`;
	});
	return [...across, ...along].join(' ');
};

// How many scallops crimp the crust's edge.
const crimpCount = 18;

/*
 * A lattice-topped apple pie, centred on the place given at the radii given, seen from above at
 * the slant the radii give: a crimped crust round its edge, golden apple filling and a lattice
 * of crust strips over it, the strips outlined first so they read as laid on top. Baked, not
 * glossy, so no glint.
 */
export const PieTopDrawing = ({
	cx,
	cy,
	rx,
	ry,
	outlineWidth,
}: {
	cx: number;
	cy: number;
	rx: number;
	ry: number;
	outlineWidth: number;
}) => {
	const filling = { cx, cy, rx: rx * 0.8, ry: ry * 0.8 };
	const lattice = describeLattice(filling);
	const stripWidth = rx * 0.13;
	return (
		<>
			{Array.from({ length: crimpCount }, (_, crimp) => {
				const angle = (crimp * 2 * Math.PI) / crimpCount;
				return (
					<circle
						key={crimp}
						cx={(cx + rx * Math.cos(angle)).toFixed(2)}
						cy={(cy + ry * Math.sin(angle)).toFixed(2)}
						r={rx * 0.12}
						fill={Math.cos(angle) > 0.3 ? pieColours.crustShade : pieColours.crust}
						stroke={outlineColour}
						strokeWidth={outlineWidth}
					/>
				);
			})}
			<ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={pieColours.crust} />
			<ellipse
				{...filling}
				fill={pieColours.filling}
				stroke={outlineColour}
				strokeWidth={outlineWidth}
			/>
			<ellipse
				cx={cx + filling.rx * 0.35}
				cy={cy + filling.ry * 0.25}
				rx={filling.rx * 0.5}
				ry={filling.ry * 0.55}
				fill={pieColours.fillingShade}
				opacity="0.5"
			/>
			<path
				d={lattice}
				fill="none"
				stroke={outlineColour}
				strokeWidth={stripWidth + outlineWidth * 2}
				strokeLinecap="round"
			/>
			<path
				d={lattice}
				fill="none"
				stroke={pieColours.crust}
				strokeWidth={stripWidth}
				strokeLinecap="round"
			/>
		</>
	);
};

/*
 * A lattice-topped apple pie in its tin, seen from the side and a little above: the tin's
 * sloping side, then the pie's top. Drawn in a picture 110 wide and 110 high, on its floor.
 */
export const PieDrawing = () => (
	<>
		<ellipse cx="55" cy="104" rx="46" ry="4" fill="#000000" opacity="0.3" />
		<path
			d="M7 74 L15 94 A 40 10 0 0 0 95 94 L103 74 Z"
			fill={pieColours.tin}
			stroke={outlineColour}
			strokeWidth="2.2"
			strokeLinejoin="round"
		/>
		<path d="M70 74 L103 74 L95 94 A 40 10 0 0 1 72 102 Z" fill={pieColours.tinShade} />
		<PieTopDrawing cx={55} cy={72} rx={48} ry={20} outlineWidth={2} />
	</>
);

// The pie beside a title, the box's full height.
export const Pie = () => (
	<svg viewBox="0 0 110 110" className="h-full overflow-visible">
		<PieDrawing />
	</svg>
);
