/*
 * How tall an element may be and still end inside the window: the window's height below the
 * element's top, less a margin, so an element that scrolls inside itself, such as a menu, shows
 * its last line above the window's bottom wherever it starts.
 */
import { useLayoutEffect, useState, type RefObject } from 'react';

// The room kept between the element and the window's bottom, and the least room it is ever given.
const windowMarginRem = 1;
const leastRoomRem = 10;

// Returns the size of a rem in px, from the screen's root font size.
const measureRemPx = () => parseFloat(getComputedStyle(document.documentElement).fontSize);

/*
 * Returns how tall the element may be: the window's height below its top, less the margin, but
 * never less than the least room, so in a window far too short the element is still usable
 * rather than a sliver.
 */
const findRoomInWindow = (element: HTMLElement) => {
	const remPx = measureRemPx();
	const roomBelowTop = window.innerHeight - element.getBoundingClientRect().top;
	return Math.max(roomBelowTop - windowMarginRem * remPx, leastRoomRem * remPx);
};

/*
 * Returns how tall the element may be while it is shown, measured as it appears, before it is
 * drawn, and again whenever the window is resized.
 */
export const useRoomInWindow = (isShown: boolean, element: RefObject<HTMLElement | null>) => {
	const [roomInWindow, setRoomInWindow] = useState<number>();
	useLayoutEffect(() => {
		if (!isShown || !element.current) {
			return undefined;
		}
		const measuredElement = element.current;
		const measureRoomInWindow = () => setRoomInWindow(findRoomInWindow(measuredElement));
		measureRoomInWindow();
		window.addEventListener('resize', measureRoomInWindow);
		return () => window.removeEventListener('resize', measureRoomInWindow);
	}, [isShown, element]);
	return roomInWindow;
};
