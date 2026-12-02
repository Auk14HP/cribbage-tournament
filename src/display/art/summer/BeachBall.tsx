import { outlineColour } from '../drawing';

// The beach ball's panels, left to right: red, white, blue, yellow, white.
const panelColours = ['#e8453c', '#f6f2e8', '#2f7fd8', '#ffd23f', '#f6f2e8'];

/*
 * Where each seam between panels crosses the ball's middle, from its left edge to its right, as
 * a share of its radius: seams evenly round the ball, seen side on.
 */
const seamReaches = [-1, -0.81, -0.31, 0.31, 0.81, 1];

/*
 * Returns the path of one panel, between the seams reaching the two shares given, on a ball of
 * the radius given centred on 50, 50. Each seam is half an ellipse from pole to pole.
 */
const describePanel = ({
	radius,
	left,
	right,
}: {
	radius: number;
	left: number;
	right: number;
}) => {
	const top = 50 - radius;
	const bottom = 50 + radius;
	const down = right > 0 ? 1 : 0;
	const up = left > 0 ? 0 : 1;
	return `M50 ${top} A ${Math.abs(right * radius)} ${radius} 0 0 ${down} 50 ${bottom} A ${Math.abs(left * radius)} ${radius} 0 0 ${up} 50 ${top} Z`;
};

/*
 * A beach ball: five panels in bright colours, a white cap at its top, its right side in shade,
 * and a glint, since it is round and glossy. Drawn in a picture 100 wide and 100 high, centred on
 * 50, 50, radius 40, with its shadow on the ground below unless told not to.
 */
export const BeachBallDrawing = ({ hasShadow = true }: { hasShadow?: boolean }) => (
	<>
		{hasShadow && <ellipse cx="52" cy="94" rx="30" ry="3.5" fill="#000000" opacity="0.3" />}
		{panelColours.map((colour, panel) => (
			<path
				key={panel}
				d={describePanel({
					radius: 40,
					left: seamReaches[panel],
					right: seamReaches[panel + 1],
				})}
				fill={colour}
				stroke={outlineColour}
				strokeWidth="1"
			/>
		))}
		<ellipse
			cx="50"
			cy="12"
			rx="7"
			ry="3.2"
			fill="#f6f2e8"
			stroke={outlineColour}
			strokeWidth="1.2"
		/>
		<path d="M50 10 A 40 40 0 0 1 50 90 A 26 40 0 0 0 50 10 Z" fill="#000000" opacity="0.16" />
		<circle cx="50" cy="50" r="40" fill="none" stroke={outlineColour} strokeWidth="1.8" />
		<ellipse
			cx="34"
			cy="30"
			rx="5"
			ry="9"
			fill="#ffffff"
			opacity="0.7"
			transform="rotate(35 34 30)"
		/>
	</>
);

// The beach ball beside a title, four fifths of the box's height.
export const BeachBall = () => (
	<svg viewBox="0 0 100 100" className="h-[80%] overflow-visible">
		<BeachBallDrawing />
	</svg>
);
