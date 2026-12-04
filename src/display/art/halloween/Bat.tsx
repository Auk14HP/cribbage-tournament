import { moonlight } from './colours';

// The bat's body, near black, rimmed in moonlight so it shows on the violet, and its eyes.
const batColours = { body: '#140a22', rim: moonlight, eye: '#ffb43a' };

// A bat with its wings spread, scalloped along their lower edges, in a picture 60 wide and 24 high.
const batOutline =
	'M30 8 C 26 2, 20 2, 18 6 C 14 2, 6 2, 0 8 C 6 8, 10 12, 12 16 C 16 12, 22 12, 26 16 L30 20 L34 16 C 38 12, 44 12, 48 16 C 50 12, 54 8, 60 8 C 54 2, 46 2, 42 6 C 40 2, 34 2, 30 8 Z';

/*
 * A bat in flight, placed and sized by the transform given: near black with a moonlit rim, two
 * small ears and orange eyes.
 */
export const BatDrawing = ({ transform }: { transform: string }) => (
	<g transform={transform}>
		<path d="M27 6 L28 1 L30 5 L32 1 L33 6 Z" fill={batColours.body} />
		<path
			d={batOutline}
			fill={batColours.body}
			stroke={batColours.rim}
			strokeWidth="1"
			strokeLinejoin="round"
		/>
		<circle cx="28.4" cy="8.4" r="0.9" fill={batColours.eye} />
		<circle cx="31.6" cy="8.4" r="0.9" fill={batColours.eye} />
	</g>
);
