import { outlineColour } from '../drawing';
import { heartShade, heartShape } from '../heartShape';

/*
 * A glossy heart in the colours given, outlined, a glint on its left lobe: drawn in a picture 100
 * wide and 92 high. The garland's hearts, the title's, the ring's and the champion's are all this
 * heart, scaled.
 */
export const HeartDrawing = ({ lit, shade }: { lit: string; shade: string }) => (
	<>
		<path d={heartShape} fill={lit} />
		<path d={heartShade} fill={shade} />
		<path
			d={heartShape}
			fill="none"
			stroke={outlineColour}
			strokeWidth="2.4"
			strokeLinejoin="round"
		/>
		<ellipse
			cx="26"
			cy="22"
			rx="6"
			ry="10"
			fill="#ffffff"
			opacity="0.6"
			transform="rotate(35 26 22)"
		/>
	</>
);
