// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { act, cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Organizer } from './Organizer';
import { readTextAloud, saveTournament, waitSeconds } from '../screenTestHelpers';
import { createLocalStorageStore } from '../storage';
import type { OrganizerSession } from './organizerSession';
import {
	answerDialog,
	clickButton,
	createSession,
	listMatchTileTexts,
	listMatchTiles,
	listPlayerNames,
	listWinnerNames,
	readHouseRulesShown,
	readPlayerCount,
	recordWin,
	register,
	setBoardCount,
	type User,
} from './organizerTestHelpers';
import {
	makeDraw,
	setBoardCount as setBoardCountOn,
	showHouseRules as showHouseRulesOn,
	start,
	type Tournament,
} from '../tournament';
import {
	expectOk,
	playDrawStaying,
	playLosersBracketToItsChampion,
	playToTheEnd,
	registerPlayers,
} from '../tournament/testSetup';
import { setLaptopScheme } from '../jsdomStandIns';
import { themeChoiceVersion, type ThemeChoice } from './themes';
import { tvHeartbeatVersion, type TvHeartbeat } from '../tvHeartbeat';

const themeKey = 'organizer-theme-test';
const heartbeatKey = 'organizer-heartbeat-test';

afterEach(() => {
	vi.useRealTimers();
	cleanup();
	localStorage.clear();
});

const showOrganizer = () => {
	showOrganizerWithSession();
	return userEvent.setup();
};

// Goes from registration to the House Rules step.
const showHouseRules = async (user: User) => {
	await clickButton(user, 'Show House Rules');
};

// Makes the Draw from the House Rules step, confirming it.
const confirmDraw = async (user: User) => {
	await clickButton(user, 'Make the Draw');
	await answerDialog(user, 'Make the Draw');
};

// The theme the Organizer screen is drawn in, set on the page's root: Light or Dark.
const readScreenTheme = () => document.documentElement.dataset.theme;

const openThemeMenu = (user: User) => clickButton(user, 'Theme');

// Picks a theme from the palette menu in the header.
const chooseTheme = async (user: User, themeName: string) => {
	await openThemeMenu(user);
	await user.click(screen.getByRole('menuitemradio', { name: themeName }));
};

// The choices in one section of the theme menu, This screen or TV, by name, and which is chosen.
const listThemeChoices = (sectionName: 'This screen' | 'TV') => {
	const section = within(screen.getByRole('group', { name: sectionName }));
	return section.getAllByRole('menuitemradio').map((item) => ({
		name: item.textContent,
		isChosen: item.getAttribute('aria-checked') === 'true',
	}));
};

// Picks a TV Theme from the palette menu's TV section.
const chooseTvTheme = async (user: User, tvThemeName: string) => {
	await openThemeMenu(user);
	const tvSection = within(screen.getByRole('group', { name: 'TV' }));
	await user.click(tvSection.getByRole('menuitemradio', { name: tvThemeName }));
};

// A night in December, whose TV Theme is Christmas, and one in November, which has none yet.
const decemberNight = new Date(2026, 11, 17, 19, 30);
const novemberNight = new Date(2026, 10, 9, 19, 30);

// The step bar: Register, House Rules, Draw, Now playing and Finished.
const getStepBar = () => screen.getByRole('list', { name: 'Tournament steps' });

// The step the step bar marks as the current one.
const readCurrentStep = () =>
	within(getStepBar()).getByRole('listitem', { current: 'step' }).textContent;

describe('the organizer route', () => {
	it('marks the phase’s step current in the step bar, from Register to Finished, offering no controls there', async () => {
		const user = showOrganizer();
		await register(user, 'Dave K.');
		await register(user, 'Big Dave');
		await setBoardCount(user, '1');
		// The step bar stays on screen through every phase, so it is found once.
		const stepBar = within(getStepBar());
		const steps = stepBar.getAllByRole('listitem').map((step) => step.textContent);
		expect(steps).toEqual(['Register', 'House Rules', 'Draw', 'Now playing', 'Finished']);
		expect(readCurrentStep()).toBe('Register');

		await showHouseRules(user);
		expect(readCurrentStep()).toBe('House Rules');

		await confirmDraw(user);
		expect(readCurrentStep()).toBe('Draw');

		await clickButton(user, 'Start');
		expect(readCurrentStep()).toBe('Now playing');

		await winTheFinal(user);
		expect(readCurrentStep()).toBe('Finished');

		expect(stepBar.queryAllByRole('button')).toEqual([]);
		expect(stepBar.queryAllByRole('link')).toEqual([]);
	});

	it('heads the screen with its phase, from Register Players to Tournament finished', () => {
		const registered = registerPlayers('Dave K.', 'Big Dave', 'Sue', 'Ann', 'Joe', 'Bev');
		const session = showOrganizerWithSession(registered);
		const heading = screen.getByRole('heading', { level: 1 });
		expect(heading).toHaveTextContent('Register Players');

		const withBoards = expectOk(setBoardCountOn(registered, '3'));
		const onHouseRules = expectOk(showHouseRulesOn(withBoards));
		saveTournament(session, onHouseRules);
		expect(heading).toHaveTextContent('House Rules');

		const drawn = expectOk(makeDraw(onHouseRules, session.random));
		saveTournament(session, drawn);
		expect(heading).toHaveTextContent('Tonight’s Draw');

		const started = expectOk(start(drawn));
		saveTournament(session, started);
		expect(heading).toHaveTextContent('Now playing');

		/*
		 * 6 Players on 3 Boards, the Draw played and its losers staying: once the Losers Bracket
		 * has its champion, the Winners Bracket is still played.
		 */
		const intoLosersBracket = playDrawStaying(started);
		const losersBracketWon = playLosersBracketToItsChampion(intoLosersBracket);
		saveTournament(session, losersBracketWon);
		expect(heading).toHaveTextContent('Now playing');

		saveTournament(session, playToTheEnd(losersBracketWon));
		expect(heading).toHaveTextContent('Tournament finished');
	});

	it('starts a new Tournament only once the Organizer confirms', async () => {
		const user = showOrganizer();
		await register(user, 'Dave K.');

		await clickButton(user, 'Start a new Tournament');
		expect(screen.getByRole('dialog')).toHaveTextContent(
			'Start a new Tournament? Every Player, Board and the Draw will be cleared.',
		);
		await answerDialog(user, 'Cancel');
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(listPlayerNames()).toEqual(['Dave K.']);

		await clickButton(user, 'Start a new Tournament');
		await answerDialog(user, 'Start a new Tournament');
		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(listPlayerNames()).toEqual([]);
		expect(readPlayerCount()).toBe('0 Players registered');
		expect(screen.getByLabelText('Player name')).toHaveFocus();
	});

	it('offers Show House Rules in place of Make the Draw, starting with no House Rule shown', async () => {
		const user = showOrganizer();
		await register(user, 'Dave K.');
		expect(screen.queryByRole('button', { name: 'Make the Draw' })).not.toBeInTheDocument();

		await showHouseRules(user);

		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('House Rules');
		expect(readHouseRulesShown()).toBe('0 of 4 on the TV');
		expect(screen.queryByLabelText('Player name')).not.toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Make the Draw' })).toBeInTheDocument();
	});

	it('goes back to registration for a late arrival, then returns with the same House Rules shown', async () => {
		const user = showOrganizer();
		await register(user, 'Dave K.');
		await showHouseRules(user);
		await clickButton(user, 'Show rule 1 on the TV');
		await clickButton(user, 'Show rule 2 on the TV');

		await clickButton(user, 'Back to registration for a late arrival');
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Register Players');
		await register(user, 'Big Dave');
		expect(listPlayerNames()).toEqual(['Dave K.', 'Big Dave']);

		await showHouseRules(user);
		expect(readHouseRulesShown()).toBe('2 of 4 on the TV');
	});

	it('makes the Draw from the House Rules step with every House Rule shown', async () => {
		const user = showOrganizer();
		for (const name of ['Dave K.', 'Big Dave']) {
			await register(user, name);
		}
		await setBoardCount(user, '1');
		await showHouseRules(user);
		await clickButton(user, 'Show all');

		await confirmDraw(user);

		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Tonight’s Draw');
	});

	it('resumes the House Rules step with the same House Rules shown when reopened', async () => {
		const user = showOrganizer();
		await showHouseRules(user);
		await clickButton(user, 'Show rule 1 on the TV');
		cleanup();

		showOrganizer();

		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('House Rules');
		expect(readHouseRulesShown()).toBe('1 of 4 on the TV');
	});

	it('makes the Draw from the House Rules step once confirmed, with no House Rule shown, closing registration and showing the Matches it seats, then Starts', async () => {
		const user = showOrganizer();
		for (const name of ['Dave K.', 'Big Dave', 'Sue']) {
			await register(user, name);
		}
		await setBoardCount(user, '2');
		await showHouseRules(user);

		await clickButton(user, 'Make the Draw');
		expect(screen.getByRole('dialog')).toHaveTextContent(
			'Make the Draw? Registration will close: no Player can be added, renamed or removed afterwards.',
		);
		await answerDialog(user, 'Cancel');
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('House Rules');

		await confirmDraw(user);

		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Tonight’s Draw');
		expect(screen.queryByLabelText('Player name')).not.toBeInTheDocument();
		/*
		 * 3 Players: one first-Round Match, and the Bye Player sits at a Board of their
		 * own to wait for its winner.
		 */
		expect(listMatchTileTexts()).toEqual([
			'Board 1Round 1Sue vs Dave K.',
			'Board 2FinalBig Dave vs Winner of Sue / Dave K.',
		]);

		await clickButton(user, 'Start');

		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Now playing');
		expect(screen.queryByRole('button', { name: 'Start' })).not.toBeInTheDocument();

		await clickButton(user, 'Start a new Tournament');
		await answerDialog(user, 'Start a new Tournament');
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Register Players');
		expect(listPlayerNames()).toEqual([]);
		expect(screen.getByLabelText('Number of Boards')).toHaveValue('');
		expect(screen.getByLabelText('Player name')).toHaveFocus();
	});

	it('resumes the saved Tournament when reopened', async () => {
		const user = showOrganizer();
		await register(user, 'Dave K.');
		cleanup();

		showOrganizer();

		expect(listPlayerNames()).toEqual(['Dave K.']);
	});
});

describe('the theme menu', () => {
	it('offers Same as laptop, Light and Dark in the theme menu, Same as laptop chosen at first, and draws the screen in the one picked', async () => {
		const user = showOrganizer();
		expect(readScreenTheme()).toBe('light');

		await openThemeMenu(user);
		expect(listThemeChoices('This screen')).toEqual([
			{ name: 'Same as laptop', isChosen: true },
			{ name: 'Light', isChosen: false },
			{ name: 'Dark', isChosen: false },
		]);
		await user.click(screen.getByRole('menuitemradio', { name: 'Dark' }));

		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(readScreenTheme()).toBe('dark');
		await openThemeMenu(user);
		expect(screen.getByRole('menuitemradio', { name: 'Dark' })).toBeChecked();
	});

	it('works the theme menu by keyboard: opens on the chosen theme, moves with the arrows and Home, picks with Enter, and closes on Escape', async () => {
		const user = showOrganizer();
		const themeButton = screen.getByRole('button', { name: 'Theme' });
		themeButton.focus();

		await user.keyboard('{Enter}');
		expect(screen.getByRole('menuitemradio', { name: 'Same as laptop' })).toHaveFocus();
		await user.keyboard('{ArrowDown}{ArrowDown}');
		expect(screen.getByRole('menuitemradio', { name: 'Dark' })).toHaveFocus();
		await user.keyboard('{Home}');
		expect(screen.getByRole('menuitemradio', { name: 'Same as laptop' })).toHaveFocus();
		await user.keyboard('{ArrowDown}{ArrowDown}{Enter}');

		expect(readScreenTheme()).toBe('dark');
		expect(themeButton).toHaveFocus();
		await user.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitemradio', { name: 'Dark' })).toHaveFocus();
		await user.keyboard('{Escape}');
		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(themeButton).toHaveFocus();
		expect(readScreenTheme()).toBe('dark');
	});

	it('follows the laptop on Same as laptop, even when it turns dark or light while the screen is open', async () => {
		setLaptopScheme('dark');
		const user = showOrganizer();
		expect(readScreenTheme()).toBe('dark');

		setLaptopScheme('light');
		expect(readScreenTheme()).toBe('light');

		await chooseTheme(user, 'Light');
		setLaptopScheme('dark');
		expect(readScreenTheme()).toBe('light');
	});

	it('keeps the theme chosen through a new Tournament and when reopened', async () => {
		const user = showOrganizer();
		await chooseTheme(user, 'Dark');

		await clickButton(user, 'Start a new Tournament');
		await answerDialog(user, 'Start a new Tournament');
		expect(readScreenTheme()).toBe('dark');
		cleanup();
		const reopenedUser = showOrganizer();

		expect(readScreenTheme()).toBe('dark');
		await openThemeMenu(reopenedUser);
		expect(screen.getByRole('menuitemradio', { name: 'Dark' })).toBeChecked();
	});

	it('draws the screen to match the laptop when the saved theme is one the menu no longer offers', async () => {
		createLocalStorageStore<string>(themeKey, themeChoiceVersion).save('christmas');
		setLaptopScheme('dark');
		const user = showOrganizer();

		expect(readScreenTheme()).toBe('dark');
		await openThemeMenu(user);
		expect(screen.getByRole('menuitemradio', { name: 'Same as laptop' })).toBeChecked();
	});

	it('offers Classic and then the TV Themes in calendar order, each with its month, ticking the Tournament’s', async () => {
		vi.setSystemTime(decemberNight);
		const user = showOrganizer();

		await openThemeMenu(user);

		expect(listThemeChoices('TV')).toEqual([
			{ name: 'Classic', isChosen: false },
			{ name: 'New Year Jan', isChosen: false },
			{ name: 'Valentine’s Feb', isChosen: false },
			{ name: 'St. Patrick’s Mar', isChosen: false },
			{ name: 'Spring Apr', isChosen: false },
			{ name: 'Garden May', isChosen: false },
			{ name: 'Summer Jun', isChosen: false },
			{ name: 'Fourth of July Jul', isChosen: false },
			{ name: 'Late Summer Aug', isChosen: false },
			{ name: 'Christmas Dec', isChosen: true },
		]);
		expect(listThemeChoices('This screen')).toEqual([
			{ name: 'Same as laptop', isChosen: true },
			{ name: 'Light', isChosen: false },
			{ name: 'Dark', isChosen: false },
		]);
	});

	it('saves the TV Theme picked on the Tournament, leaving the screen’s Theme as it was, until Start a new Tournament drops it', async () => {
		vi.setSystemTime(decemberNight);
		const session = showOrganizerWithSession(registerPlayers('Dave K.', 'Big Dave'));
		const user = userEvent.setup();

		await chooseTvTheme(user, 'Classic');

		expect(screen.queryByRole('menu')).not.toBeInTheDocument();
		expect(session.store.load()?.tvTheme).toBe('classic');
		expect(readScreenTheme()).toBe('light');
		await openThemeMenu(user);
		expect(listThemeChoices('TV')).toEqual([
			{ name: 'Classic', isChosen: true },
			{ name: 'New Year Jan', isChosen: false },
			{ name: 'Valentine’s Feb', isChosen: false },
			{ name: 'St. Patrick’s Mar', isChosen: false },
			{ name: 'Spring Apr', isChosen: false },
			{ name: 'Garden May', isChosen: false },
			{ name: 'Summer Jun', isChosen: false },
			{ name: 'Fourth of July Jul', isChosen: false },
			{ name: 'Late Summer Aug', isChosen: false },
			{ name: 'Christmas Dec', isChosen: false },
		]);
		expect(listThemeChoices('This screen')[0]).toEqual({
			name: 'Same as laptop',
			isChosen: true,
		});
		await user.keyboard('{Escape}');

		await clickButton(user, 'Start a new Tournament');
		await answerDialog(user, 'Start a new Tournament');
		expect(session.store.load()?.tvTheme).toBeUndefined();
		await openThemeMenu(user);
		expect(screen.getByRole('menuitemradio', { name: 'Christmas Dec' })).toBeChecked();
	});

	it('ticks Classic for a Tournament in a month without its TV Theme yet', async () => {
		vi.setSystemTime(novemberNight);
		const user = showOrganizer();

		await openThemeMenu(user);

		expect(screen.getByRole('menuitemradio', { name: 'Classic' })).toBeChecked();
	});

	it('moves through both sections of the theme menu by keyboard, and picks a TV Theme with Enter', async () => {
		vi.setSystemTime(decemberNight);
		const session = showOrganizerWithSession();
		const user = userEvent.setup();
		const themeButton = screen.getByRole('button', { name: 'Theme' });
		themeButton.focus();

		await user.keyboard('{Enter}{ArrowDown}{ArrowDown}{ArrowDown}');
		expect(screen.getByRole('menuitemradio', { name: 'Classic' })).toHaveFocus();
		await user.keyboard('{End}');
		expect(screen.getByRole('menuitemradio', { name: 'Christmas Dec' })).toHaveFocus();
		await user.keyboard('{ArrowDown}');
		expect(screen.getByRole('menuitemradio', { name: 'Same as laptop' })).toHaveFocus();
		await user.keyboard('{ArrowUp}{ArrowUp}');
		expect(screen.getByRole('menuitemradio', { name: 'Late Summer Aug' })).toHaveFocus();
		await user.keyboard('{Enter}');

		expect(session.store.load()?.tvTheme).toBe('lateSummer');
		expect(themeButton).toHaveFocus();
		expect(readScreenTheme()).toBe('light');
	});

	it('moves focus in the theme menu to the theme under the pointer, the chosen theme keeping its tick', async () => {
		const user = showOrganizer();
		await chooseTheme(user, 'Light');
		await openThemeMenu(user);
		const darkItem = screen.getByRole('menuitemradio', { name: 'Dark' });
		const lightItem = screen.getByRole('menuitemradio', { name: 'Light' });

		await user.hover(darkItem);

		expect(darkItem).toHaveFocus();
		expect(lightItem).toBeChecked();
		expect(darkItem).not.toBeChecked();
	});
});

describe('whether the TV is open', () => {
	it('shows TV open while the TV’s heartbeat is recent, and TV closed a few seconds after it stops', () => {
		vi.useFakeTimers();
		showOrganizerWithSession();
		expect(readTvBadge()).toBe('TV closed');

		saveHeartbeatFromTv();
		expect(readTvBadge()).toBe('TV open');
		waitSeconds(4);
		expect(readTvBadge()).toBe('TV open');
		waitSeconds(1);
		expect(readTvBadge()).toBe('TV closed');

		saveHeartbeatFromTv();
		expect(readTvBadge()).toBe('TV open');
	});

	it('shows TV open as soon as the screen opens, when the TV is already running', () => {
		vi.useFakeTimers();
		saveHeartbeatFromTv();

		showOrganizerWithSession();

		expect(readTvBadge()).toBe('TV open');
	});

	it('leaves the TV open when the Organizer starts a new Tournament', async () => {
		const user = userEvent.setup();
		showOrganizerWithSession(registerPlayers('Dave K.', 'Big Dave'));
		saveHeartbeatFromTv();
		const savedHeartbeat = localStorage.getItem(heartbeatKey);

		await clickButton(user, 'Start a new Tournament');
		await answerDialog(user, 'Start a new Tournament');

		expect(listPlayerNames()).toEqual([]);
		expect(localStorage.getItem(heartbeatKey)).toBe(savedHeartbeat);
		expect(readTvBadge()).toBe('TV open');
	});
});

/*
 * The organizer route, opened on the Tournament given, if any, and the Organizer's session it
 * saves through, which a test saves through as well, as the Organizer's own steps would. Its Draw
 * shuffles with a seeded random source, so a test that makes the Draw knows where each Player sits.
 */
const showOrganizerWithSession = (saved?: Tournament): OrganizerSession => {
	const session = createSession(saved);
	render(
		<Organizer
			session={session}
			themeStore={createLocalStorageStore<ThemeChoice>(themeKey, themeChoiceVersion)}
			heartbeatStore={createHeartbeatStore()}
		/>,
	);
	return session;
};

// A store of the TV's heartbeat, reading and saving what every other such store in the test does.
const createHeartbeatStore = () =>
	createLocalStorageStore<TvHeartbeat>(heartbeatKey, tvHeartbeatVersion);

/*
 * Saves the TV's heartbeat as the TV's own window does: through a store of its own, which the
 * browser then tells the Organizer's window about with a storage event.
 */
const saveHeartbeatFromTv = () => {
	const tvHeartbeatStore = createHeartbeatStore();
	act(() => {
		tvHeartbeatStore.save(Date.now());
		window.dispatchEvent(new StorageEvent('storage', { key: heartbeatKey }));
	});
};

// What the badge beside the heading says about the TV, as a screen reader reads it.
const readTvBadge = () => readTextAloud(screen.getByRole('status', { name: 'TV' }));

/*
 * Records the only Match left, the Final, for its first-named Player, the loser
 * leaving: the Tournament finished.
 */
const winTheFinal = async (user: User) => {
	const [final] = listMatchTiles();
	const [champion] = listWinnerNames(final);
	await recordWin(user, final, champion);
	await answerDialog(user, 'Leaving');
};
