import type { MovingProps } from '../artwork';
import { outlineColour } from '../drawing';
import { Garland, hangingClass, type HangingProps } from '../Garland';

// The pennants' colours in turn, each with the darker shade of its right half.
const pennantColours = [
	{ lit: '#ffd84d', shade: '#f2b72a' },
	{ lit: '#ff9f2e', shade: '#e07d14' },
	{ lit: '#2ec4d6', shade: '#1a9fb0' },
];

// How many pennants hang along the top of the TV, whatever its width.
const pennantCount = 26;

/*
 * The pennant at the place given along the bunting: a triangle pointing down, its right half in
 * shade, with a small sun's rays fanning down from its top. Flat cloth, so no glint, and still.
 */
const Pennant = ({ place }: HangingProps) => {
	const { lit, shade } = pennantColours[place % pennantColours.length];
	return (
		<svg viewBox="0 0 40 50" className={hangingClass}>
			<path d="M2 2 H38 L20 46 Z" fill={lit} />
			<path d="M20 2 H38 L20 46 Z" fill={shade} />
			<path
				d="M20 4 L14 26 M20 4 L20 30 M20 4 L26 26"
				stroke="#fff6c9"
				strokeWidth="2.4"
				strokeLinecap="round"
				opacity="0.85"
			/>
			<path d="M13 2 A 7 7 0 0 0 27 2 Z" fill="#fff6c9" />
			<path
				d="M2 2 H38 L20 46 Z"
				fill="none"
				stroke={outlineColour}
				strokeWidth="1.6"
				strokeLinejoin="round"
			/>
		</svg>
	);
};

/*
 * Summer's border: sun-ray bunting along the top of the TV, a pennant in yellow, orange or sea
 * blue in each dip of the string, a sun rising in its top edge.
 */
export const SunRayBunting = ({ isMoving }: MovingProps) => (
	<Garland
		dipCount={pennantCount}
		wireColours={['#f4e3c1']}
		wireClass="border-b-[0.22cqh]"
		Hanging={Pennant}
		isMoving={isMoving}
	/>
);
