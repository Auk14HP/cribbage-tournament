import { outlineColour } from '../drawing';
import { OutlinedLines } from '../OutlinedLines';
import type { LeafColours } from './leafColours';

// A maple leaf's five pointed lobes, in a picture 100 wide and 100 high, its stem's root at 50, 78.
const mapleLeaf =
	'50,4 58,26 72,18 68,40 92,34 82,52 96,58 70,70 74,82 54,74 50,78 46,74 26,82 30,70 4,58 18,52 8,34 32,40 28,18 42,26';

// The leaf's right half, from its tip down to its stem's root, drawn in shade.
const rightHalf = '50,4 58,26 72,18 68,40 92,34 82,52 96,58 70,70 74,82 54,74 50,78';

// The veins, from the stem's root out to each lobe's point.
const veins = 'M50 76 L50 10 M50 62 L86 38 M50 62 L14 38 M50 70 L78 64 M50 70 L22 64';

/*
 * A maple leaf in its autumn colours, its right half in shade, its veins drawn darker and its
 * stem below. Flat, so no glint. Drawn in a picture 100 wide and 100 high.
 */
export const MapleLeafDrawing = ({ colours }: { colours: LeafColours }) => (
	<>
		<OutlinedLines
			lines={[{ d: 'M50 76 Q 50 88 56 97', colour: colours.shade }]}
			width={3}
			outlineWidth={6}
		/>
		<polygon points={mapleLeaf} fill={colours.face} />
		<polygon points={rightHalf} fill={colours.shade} />
		<path d={veins} fill="none" stroke={colours.vein} strokeWidth="2" strokeLinecap="round" />
		<polygon
			points={mapleLeaf}
			fill="none"
			stroke={outlineColour}
			strokeWidth="3"
			strokeLinejoin="round"
		/>
	</>
);
