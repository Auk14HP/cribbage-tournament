// What every TV Theme's artwork shares: its outline, shade, and how lights and sparkles twinkle.
import type { CSSProperties } from 'react';

// The colour of the dark line round every shape, so the artwork reads as drawn rather than cut out.
export const outlineColour = '#08180f';

// One twinkle, dim to bright and back: slow, so nothing flashes. As --animate-twinkle in style.css.
const twinkleSeconds = 3.2;

/*
 * Returns the delay that starts a repeating animation part-way through, so pieces side by side
 * don't move together and none waits, unmoving, before it begins: the piece at the place given is
 * the step given further on in the cycle given than the piece before it.
 */
export const describeAnimationDelay = ({
	place,
	stepSeconds,
	cycleSeconds,
}: {
	place: number;
	stepSeconds: number;
	cycleSeconds: number;
}) => `-${((place * stepSeconds) % cycleSeconds).toFixed(2)}s`;

/*
 * Returns the class that makes a light twinkle, when the artwork may move, and its style: where
 * in the twinkle the light given by its place is from the start, so neighbouring lights don't
 * peak together and none waits, unmoving, before it begins, and the colour of its glow at the
 * peak, the light's own colour.
 */
export const describeTwinkle = ({
	isMoving,
	place,
	glowColour,
}: {
	isMoving: boolean;
	place: number;
	glowColour: string;
}) => ({
	className: isMoving ? 'motion-safe:animate-twinkle' : '',
	style: {
		animationDelay: describeAnimationDelay({
			place,
			stepSeconds: 0.77,
			cycleSeconds: twinkleSeconds,
		}),
		'--twinkle-glow': glowColour,
	} as CSSProperties,
});

/*
 * Returns the path of the right side of a disc in shade, centred on the place given at the radius
 * given: a crescent from the disc's top round its right edge to its bottom, and back by a
 * narrower curve.
 */
export const describeRightShade = ({
	cx,
	cy,
	radius,
}: {
	cx: number;
	cy: number;
	radius: number;
}) =>
	`M${cx} ${cy - radius} A ${radius} ${radius} 0 0 1 ${cx} ${cy + radius} A ${radius * 0.6} ${radius} 0 0 0 ${cx} ${cy - radius} Z`;
