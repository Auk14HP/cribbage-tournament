import type { MovingProps } from '../artwork';
import { describeTwinkle, outlineColour } from '../drawing';

// The pumpkin's oranges, lit, in between and in shade, its stem, and the candlelight inside.
const pumpkinColours = {
	lit: '#ff9a3d',
	face: '#ff8a1f',
	side: '#e8730f',
	shade: '#c25a0a',
	stem: '#3d7a2a',
	glow: '#ffe08a',
	glowDeep: '#ffb43a',
};

// The carved face: two triangle eyes, a nose and a jagged grin.
const carvings = [
	'30,46 42,46 36,34',
	'58,46 70,46 64,34',
	'47,57 53,57 50,51',
	'28,62 35,68 42,63 50,70 58,63 65,68 72,62 65,77 50,82 35,77',
];

/*
 * A jack-o'-lantern: a ribbed orange pumpkin, its right lobe in shade and each rib outlined, a
 * green stem, and a carved face lit by the candle inside. The candlelight flickers when allowed
 * to move. Drawn in a picture 100 wide and 90 high.
 */
export const JackOLanternDrawing = ({ isMoving }: MovingProps) => {
	const candlelight = describeTwinkle({ isMoving, place: 0, glowColour: pumpkinColours.glow });
	return (
		<>
			<path
				d="M47 24 C 46 16, 48 10, 54 8 L56 12 C 52 14, 52 18, 53 24 Z"
				fill={pumpkinColours.stem}
				stroke={outlineColour}
				strokeWidth="2"
				strokeLinejoin="round"
			/>
			{[
				{ cx: 28, fill: pumpkinColours.side },
				{ cx: 72, fill: pumpkinColours.shade },
			].map(({ cx, fill }) => (
				<ellipse
					key={cx}
					cx={cx}
					cy="55"
					rx="22"
					ry="31"
					fill={fill}
					stroke={outlineColour}
					strokeWidth="2.2"
				/>
			))}
			<ellipse
				cx="50"
				cy="55"
				rx="30"
				ry="33"
				fill={pumpkinColours.face}
				stroke={outlineColour}
				strokeWidth="2.2"
			/>
			<ellipse cx="44" cy="55" rx="11" ry="31" fill={pumpkinColours.lit} opacity="0.7" />
			<g className={candlelight.className} style={candlelight.style}>
				{carvings.map((points) => (
					<polygon
						key={points}
						points={points}
						fill={pumpkinColours.glow}
						stroke={pumpkinColours.glowDeep}
						strokeWidth="2"
						strokeLinejoin="round"
					/>
				))}
			</g>
		</>
	);
};

// The jack-o'-lantern beside a title, the box's full height, on its floor.
export const JackOLantern = ({ isMoving }: MovingProps) => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<ellipse cx="50" cy="106" rx="36" ry="3" fill="#000000" opacity="0.3" />
		<g transform="translate(0 16)">
			<JackOLanternDrawing isMoving={isMoving} />
		</g>
	</svg>
);
