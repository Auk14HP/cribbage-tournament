/*
 * How tall the theme menu may be, so it ends inside the window: the room the window has below its
 * button, which a narrow window's taller header leaves less of.
 */
import { useLayoutEffect, useState, type RefObject } from 'react';

// The gap between the button and the menu (the menu's mt-2), and the room kept below the menu.
const menuGapPx = 8;
const windowMarginPx = 16;

/*
 * Returns how tall the menu may be: the window's height below the button, less the gap above the
 * menu and a margin below it, so the menu ends inside the window however tall the header has grown.
 */
const findRoomBelow = (button: HTMLElement) =>
	window.innerHeight - button.getBoundingClientRect().bottom - menuGapPx - windowMarginPx;

/*
 * Returns the room below the button while the menu is open, measured as it opens, before it is
 * drawn, and again whenever the window is resized.
 */
export const useRoomBelow = (isOpen: boolean, button: RefObject<HTMLButtonElement | null>) => {
	const [roomBelow, setRoomBelow] = useState<number>();
	useLayoutEffect(() => {
		if (!isOpen || !button.current) {
			return undefined;
		}
		const measuredButton = button.current;
		const measureRoomBelow = () => setRoomBelow(findRoomBelow(measuredButton));
		measureRoomBelow();
		window.addEventListener('resize', measureRoomBelow);
		return () => window.removeEventListener('resize', measureRoomBelow);
	}, [isOpen, button]);
	return roomBelow;
};
