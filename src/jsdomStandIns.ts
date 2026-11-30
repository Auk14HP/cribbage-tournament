/*
 * Stand-ins for the browser features jsdom lacks, so every route test can render a screen that
 * uses them. Loaded through Vitest's setupFiles before each test file. The core's tests run in
 * plain Node, with no window, so there is nothing to stand in for there.
 *
 * A test file that imports setLaptopScheme gets this same module, already loaded, so the laptop
 * it sets is the one matchMedia below answers for.
 */
import { act } from '@testing-library/react';
import { afterEach } from 'vitest';

/*
 * jsdom has no media queries, so this stands in for the laptop's light or dark setting, which a
 * test can change while the screen is open, as the laptop does at dusk.
 */
let isLaptopDark = false;
const laptopSchemeListeners = new Set<() => void>();

// Sets the laptop light or dark, telling the screen open, as the laptop does at dusk.
export const setLaptopScheme = (scheme: 'light' | 'dark') => {
	isLaptopDark = scheme === 'dark';
	act(() => laptopSchemeListeners.forEach((listener) => listener()));
};

if (typeof window !== 'undefined') {
	// jsdom lays out no page, so scrolling a row into view does nothing here; e2e/ covers it.
	Element.prototype.scrollIntoView = () => {};
	/*
	 * jsdom has no modal dialogs, so these open and close a dialog only. Escape and moving focus
	 * are the browser's, covered in e2e/.
	 */
	HTMLDialogElement.prototype.showModal = function () {
		this.open = true;
	};
	HTMLDialogElement.prototype.close = function () {
		this.open = false;
	};
	/*
	 * The browser's `window.matchMedia(query)` answers whether a CSS media query fits the page now,
	 * such as `(prefers-color-scheme: dark)` while the laptop is set dark, and tells listeners when
	 * the answer changes. `matches` is a getter, so each read answers for the laptop's setting at
	 * that moment, as the browser's does.
	 */
	window.matchMedia = (query: string) =>
		({
			media: query,
			get matches() {
				return query === '(prefers-color-scheme: dark)' && isLaptopDark;
			},
			addEventListener: (_type: string, listener: () => void) => {
				laptopSchemeListeners.add(listener);
			},
			removeEventListener: (_type: string, listener: () => void) => {
				laptopSchemeListeners.delete(listener);
			},
		}) as unknown as MediaQueryList;
}

// Each test starts with the laptop set light.
afterEach(() => {
	isLaptopDark = false;
});
