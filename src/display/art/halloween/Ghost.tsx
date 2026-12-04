import { outlineColour } from '../drawing';
import { BatDrawing } from './Bat';
import { halloweenColours } from './colours';

// The ghost's sheet, lit and in shade, and its face.
const ghostColours = { sheet: '#f3eefa', shade: '#cdbfe2', face: '#1b0f26' };

// The sheet: a round top, and a hem in points.
const sheet = 'M10 102 V50 a30 30 0 0 1 60 0 V102 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 Z';

/*
 * A friendly ghost: a white sheet with a pointed hem, its right side in shade, one arm raised in
 * a wave, two dark eyes and a round "boo", and a violet bat flying past above. Drawn in a picture
 * 100 wide and 110 high.
 */
export const GhostDrawing = () => (
	<>
		<ellipse cx="40" cy="107" rx="26" ry="3" fill="#000000" opacity="0.3" />
		<path
			d="M68 58 C 78 54, 84 46, 86 38 C 88 34, 82 32, 80 36 C 78 42, 74 48, 68 50 Z"
			fill={ghostColours.sheet}
			stroke={outlineColour}
			strokeWidth="2"
			strokeLinejoin="round"
		/>
		<path d={sheet} fill={ghostColours.sheet} />
		<path
			d="M54 22 C 64 28, 70 38, 70 50 V102 l-10 -8 L52 100 C 60 80, 62 50, 54 22 Z"
			fill={ghostColours.shade}
		/>
		<path
			d={sheet}
			fill="none"
			stroke={outlineColour}
			strokeWidth="2.4"
			strokeLinejoin="round"
		/>
		<ellipse cx="30" cy="50" rx="4" ry="6" fill={ghostColours.face} />
		<ellipse cx="50" cy="50" rx="4" ry="6" fill={ghostColours.face} />
		<ellipse cx="40" cy="67" rx="5" ry="7" fill={ghostColours.face} />
		<BatDrawing
			bodyColour={halloweenColours.violet}
			boneColour={halloweenColours.violetShade}
			transform="translate(66 4) scale(0.55)"
		/>
	</>
);

// The ghost beside a title, the box's full height.
export const Ghost = () => (
	<svg viewBox="0 0 100 110" className="h-full overflow-visible">
		<GhostDrawing />
	</svg>
);
