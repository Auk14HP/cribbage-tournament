import { outlineColour } from './drawing';

// A line the artwork outlines: its path, its own colour, and how it is turned, if at all.
export interface OutlinedLine {
	readonly d: string;
	readonly colour: string;
	readonly transform?: string;
}

/*
 * Lines drawn as the artwork draws a stem, a leg, a spout or a ray: each first as a wider dark
 * line, its outline, then in its own colour on top, both with round ends and corners. Every
 * outline is drawn before any colour, so where lines meet, as stems do at their root, no outline
 * crosses a colour.
 */
export const OutlinedLines = ({
	lines,
	width,
	outlineWidth,
}: {
	lines: readonly OutlinedLine[];
	width: number;
	outlineWidth: number;
}) => (
	<>
		{lines.map(({ d, transform }) => (
			<path
				key={`outline ${d} ${transform}`}
				d={d}
				transform={transform}
				fill="none"
				stroke={outlineColour}
				strokeWidth={outlineWidth}
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		))}
		{lines.map(({ d, colour, transform }) => (
			<path
				key={`colour ${d} ${transform}`}
				d={d}
				transform={transform}
				fill="none"
				stroke={colour}
				strokeWidth={width}
				strokeLinecap="round"
				strokeLinejoin="round"
			/>
		))}
	</>
);
