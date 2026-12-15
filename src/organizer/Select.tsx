// A dropdown for the Organizer screen, with its chevron inset from the right edge.
import type { ComponentProps } from 'react';
import { textInput, textInputInk } from './classes';

/*
 * The dropdown's box and the chevron drawn over its right end, which change together. The box is
 * a text box without the browser's caret, which sits against the edge whatever the padding. The
 * chevron's right end is 0.75rem in, as far as the text is from the left, and it is 0.75rem wide;
 * the box's right padding (2rem) leaves 0.5rem more between it and the longest option. Both draw
 * in the text box's colour, so the chevron reads in every theme, and both fade when the dropdown
 * is disabled. The pointer passes through the chevron to the dropdown. In rem, like the text's own
 * padding, so they scale together.
 */
const dropdown = {
	box: `${textInput} peer min-w-0 flex-1 appearance-none pr-8 disabled:opacity-50`,
	chevron: `${textInputInk} pointer-events-none absolute top-1/2 right-3 h-2 w-3 -translate-y-1/2 peer-disabled:opacity-50`,
};

/*
 * A `<select>` with the chevron above. `className` places the whole dropdown in its row, such as
 * `flex-1` to fill it; every other prop goes to the `<select>`.
 */
export const Select = ({ className = '', ...props }: ComponentProps<'select'>) => (
	<span className={`relative inline-flex ${className}`}>
		<select {...props} className={dropdown.box} />
		<svg
			aria-hidden="true"
			className={dropdown.chevron}
			viewBox="0 0 12 8"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		>
			<path d="M1 1.5l5 5 5-5" />
		</svg>
	</span>
);
