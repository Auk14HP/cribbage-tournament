import type { MovingProps } from '../artwork';
import { describeTwinkle, outlineColour } from '../drawing';
import { Garland, hangingClass, type HangingProps } from '../Garland';

// The colours of the lights in turn, each with the darker shade of its far side.
const lightColours = [
	{ glass: '#ff5a5a', shade: '#cc3b3b' },
	{ glass: '#ffd23f', shade: '#d9a91a' },
	{ glass: '#5ad17a', shade: '#33a457' },
	{ glass: '#6fa8ff', shade: '#4d82d6' },
];

// How many lights hang along the top of the TV, whatever its width.
const lightCount = 28;

// The bulb's glass, round at the bottom and narrowing to its socket.
const glassShape = 'M10 6 C 17 10, 17 22, 10 28 C 3 22, 3 10, 10 6 Z';

// The bulb at the place given along the string, hanging from its socket in a soft glow.
const Bulb = ({ place, isMoving }: HangingProps) => {
	const { glass, shade } = lightColours[place % lightColours.length];
	const { className, style } = describeTwinkle({ isMoving, place, glowColour: glass });
	return (
		<svg viewBox="0 0 20 30" className={hangingClass}>
			<g className={className} style={style}>
				<circle cx="10" cy="18" r="10" fill={glass} opacity="0.16" />
				<path d={glassShape} fill={glass} />
				<path d="M10 6 C 17 10, 17 22, 10 28 C 13 22, 14 12, 10 6 Z" fill={shade} />
				<path d={glassShape} fill="none" stroke={outlineColour} strokeWidth="0.9" />
				<ellipse cx="7.3" cy="14" rx="1.4" ry="3.4" fill="#ffffff" opacity="0.7" />
				<circle cx="7.6" cy="19.6" r="0.7" fill="#ffffff" opacity="0.5" />
			</g>
			<rect
				x="6"
				y="0"
				width="8"
				height="7"
				rx="1.5"
				fill="#8c9a90"
				stroke={outlineColour}
				strokeWidth="0.9"
			/>
			<path d="M6.5 2.5 H13.5 M6.5 4.6 H13.5" stroke="#5f6d63" strokeWidth="0.8" />
		</svg>
	);
};

/*
 * Christmas's border: a string of lights along the top of the TV, a bulb hanging in each dip of
 * the wire.
 */
export const StringOfLights = ({ isMoving }: MovingProps) => (
	<Garland
		dipCount={lightCount}
		wireColours={['#3d5a45']}
		wireClass="border-b-[0.22cqh]"
		Hanging={Bulb}
		isMoving={isMoving}
	/>
);
