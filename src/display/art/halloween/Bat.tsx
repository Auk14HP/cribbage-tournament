import { outlineColour } from '../drawing';

// A bat's eyes, pale gold on either colour.
const eyeColour = '#fff3c4';

// A bat with its wings spread, scalloped along their lower edges, in a picture 60 wide and 24 high.
const batOutline =
	'M30 8 C 26 2, 20 2, 18 6 C 14 2, 6 2, 0 8 C 6 8, 10 12, 12 16 C 16 12, 22 12, 26 16 L30 20 L34 16 C 38 12, 44 12, 48 16 C 50 12, 54 8, 60 8 C 54 2, 46 2, 42 6 C 40 2, 34 2, 30 8 Z';

// Each wing's bones, darker lines fanning from the body to the scallops' points.
const wingBones = 'M28 9 L12 16 M28 9 L18 6 M32 9 L48 16 M32 9 L42 6';

/*
 * A bat in flight, placed and sized by the transform given: its body in the colour given and its
 * bones darker, two small ears, its wings spread, outlined dark so it reads on the violet, and
 * pale eyes.
 */
export const BatDrawing = ({
	bodyColour,
	boneColour,
	transform,
}: {
	bodyColour: string;
	boneColour: string;
	transform?: string;
}) => (
	<g transform={transform}>
		<path
			d="M27 6 L28 1 L30 5 L32 1 L33 6 Z"
			fill={bodyColour}
			stroke={outlineColour}
			strokeWidth="1.2"
			strokeLinejoin="round"
		/>
		<path d={batOutline} fill={bodyColour} />
		<path d={wingBones} stroke={boneColour} strokeWidth="1.2" strokeLinecap="round" />
		<path
			d={batOutline}
			fill="none"
			stroke={outlineColour}
			strokeWidth="1.6"
			strokeLinejoin="round"
		/>
		<circle cx="28.4" cy="8.4" r="1.1" fill={eyeColour} />
		<circle cx="31.6" cy="8.4" r="1.1" fill={eyeColour} />
	</g>
);
