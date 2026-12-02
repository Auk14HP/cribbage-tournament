import { outlineColour } from '../drawing';

// The watering can's painted blue, lit and in shade, and the water's blue.
const canColours = { lit: '#4aa8d8', shade: '#2f7fb0', water: '#9fdcff' };

/*
 * A watering can, facing left: a round-shouldered body, a handle arching over the back, a long
 * spout with a rose at its tip, and drops falling from the rose. Painted, so no glint. Drawn in a
 * picture 110 wide and 90 high.
 */
export const WateringCanDrawing = () => (
	<>
		<ellipse cx="64" cy="86" rx="32" ry="3.5" fill="#000000" opacity="0.3" />
		<path d="M50 36 L18 18" stroke={outlineColour} strokeWidth="9" strokeLinecap="round" />
		<path d="M50 36 L18 18" stroke={canColours.shade} strokeWidth="6" strokeLinecap="round" />
		<path
			d="M8 8 L22 12 L16 26 Z"
			fill={canColours.lit}
			stroke={outlineColour}
			strokeWidth="1.8"
			strokeLinejoin="round"
		/>
		<path
			d="M8 30 V36 M4 40 V46 M12 40 V46 M8 50 V56"
			stroke={canColours.water}
			strokeWidth="2.6"
			strokeLinecap="round"
		/>
		<path
			d="M66 30 C 66 12, 98 12, 98 34 C 98 44, 94 52, 88 56"
			fill="none"
			stroke={outlineColour}
			strokeWidth="9"
			strokeLinecap="round"
		/>
		<path
			d="M66 30 C 66 12, 98 12, 98 34 C 98 44, 94 52, 88 56"
			fill="none"
			stroke={canColours.shade}
			strokeWidth="5.6"
			strokeLinecap="round"
		/>
		<path d="M44 34 C 44 26, 92 26, 92 34 L 90 82 H 46 Z" fill={canColours.lit} />
		<path d="M74 28 C 86 28, 92 30, 92 34 L 90 82 H 74 Z" fill={canColours.shade} />
		<rect x="44" y="70" width="48" height="5" fill={canColours.shade} opacity="0.7" />
		<path
			d="M44 34 C 44 26, 92 26, 92 34 L 90 82 H 46 Z"
			fill="none"
			stroke={outlineColour}
			strokeWidth="1.8"
			strokeLinejoin="round"
		/>
		<ellipse
			cx="68"
			cy="31"
			rx="12"
			ry="3"
			fill={canColours.shade}
			stroke={outlineColour}
			strokeWidth="1.4"
		/>
	</>
);

// The watering can beside a title, the box's full height.
export const WateringCan = () => (
	<svg viewBox="0 0 110 90" className="h-full overflow-visible">
		<WateringCanDrawing />
	</svg>
);
