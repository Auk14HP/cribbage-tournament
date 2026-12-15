// A dropdown for the Organizer screen, with its chevron inset from the right edge.
import type { ComponentProps } from 'react';
import { select } from './classes';

/*
 * A `<select>` in the shared `select` style, with a chevron drawn over its right end in place of
 * the browser's caret, which sits against the edge whatever the padding. The chevron's right end
 * is 0.75rem in, as far as the text is from the left, and it draws in the text's colour, so it
 * reads in every theme; it fades with the dropdown when it's disabled. The pointer passes through
 * it to the dropdown. `className` places the whole dropdown in its row, such as `flex-1` to fill
 * it; every other prop goes to the `<select>`.
 */
export const Select = ({ className = '', ...props }: ComponentProps<'select'>) => (
	<span className={`relative inline-flex ${className}`}>
		<select {...props} className={`${select} peer min-w-0 flex-1`} />
		<svg
			aria-hidden="true"
			className="text-ink pointer-events-none absolute top-1/2 right-3 h-2 w-3 -translate-y-1/2 peer-disabled:opacity-50"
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
