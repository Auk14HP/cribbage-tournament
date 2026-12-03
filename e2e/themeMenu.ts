// The palette menu in the Organizer screen's header, which picks its Theme and the TV Theme.
import type { Page } from '@playwright/test';

// The palette menu, open or not.
export const findThemeMenu = (page: Page) => page.getByRole('menu', { name: 'Theme' });

// Opens the palette menu, and returns it.
export const openThemeMenu = async (page: Page) => {
	await page.getByRole('button', { name: 'Theme' }).click();
	return findThemeMenu(page);
};
