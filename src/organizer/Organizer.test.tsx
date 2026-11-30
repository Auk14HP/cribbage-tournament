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
	enterNumber,
	getRefusalIn,
	listMatchTileTexts,
	listMatchTiles,
	listPlayerNames,
	listWinnerNames,
	playToTheEnd,
	readHouseRulesShown,
	readPlayerCount,
	recordWin,
	register,
	setBoardCount,
	typeNumber,
	type User,
} from './organizerTestHelpers';
import { chooseTvScreen, start, type Tournament } from '../tournament';
import {
	expectOk,
	playIntoLosersBracket,
	registerPlayers,
	setUpDraw,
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

// Every refusal line holding a refusal, wherever it is on the screen.
const listRefusalsShown = () =>
	screen.getAllByRole('alert').filter((line) => line.textContent !== '');

// Goes from registration to the House Rules step.
const showHouseRules = async (user: User) => {
	await clickButton(user, 'Show House Rules');
};

// Makes the Draw from the House Rules step, confirming it.
const confirmDraw = async (user: User) => {
	await clickButton(user, 'Make the Draw');
	await answerDialog(user, 'Make the Draw');
};

/*
 * Registers the named Players, sets out the Boards, goes to the House Rules step and
 * makes the Draw, confirming it.
 */
const makeTheDraw = async (user: User, names: string[], boards: string) => {
	for (const name of names) {
		await register(user, name);
	}
	await setBoardCount(user, boards);
	await showHouseRules(user);
	await confirmDraw(user);
};

// The choices of what the TV shows, by their labels.
const listTvChoices = () => {
	const choices = within(screen.getByRole('group', { name: 'TV shows' }));
	return choices
		.getAllByRole('radio')
		.map((radio) => (radio as HTMLInputElement).labels![0].textContent);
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

	it('sets how long the TV shows each screen, from 20 seconds, once it has screens to cycle', async () => {
		const user = showOrganizerCyclingScreens();
		const getSecondsBox = () => screen.getByLabelText('Seconds per TV screen');
		expect(getSecondsBox()).toHaveValue('20');

		await enterNumber(user, 'Seconds per TV screen', '45');
		cleanup();
		showOrganizer();
		expect(getSecondsBox()).toHaveValue('45');
	});

	it('saves a screen time only once the Organizer leaves the box or presses Enter', async () => {
		let user = showOrganizerCyclingScreens();
		const getSecondsBox = () => screen.getByLabelText('Seconds per TV screen');

		await typeNumber(user, 'Seconds per TV screen', '30');
		cleanup();
		user = showOrganizer();
		expect(getSecondsBox()).toHaveValue('20');

		await typeNumber(user, 'Seconds per TV screen', '30');
		await user.tab();
		cleanup();
		user = showOrganizer();
		expect(getSecondsBox()).toHaveValue('30');

		await enterNumber(user, 'Seconds per TV screen', '45');
		cleanup();
		showOrganizer();
		expect(getSecondsBox()).toHaveValue('45');
	});

	it('shows why a screen time is refused, beside it, once the Organizer is done typing', async () => {
		const user = showOrganizerCyclingScreens();

		await typeNumber(user, 'Seconds per TV screen', '0');
		expect(getRefusalIn('TV Display')).toBeEmptyDOMElement();
		await user.keyboard('{Enter}');

		expect(getRefusalIn('TV Display')).toHaveTextContent(
			'The TV shows each screen for a whole number of seconds above zero, like 20.',
		);
		// Beside the box, and nowhere else.
		expect(listRefusalsShown()).toHaveLength(1);
		cleanup();
		showOrganizer();
		expect(screen.getByLabelText('Seconds per TV screen')).toHaveValue('20');
	});

	it('offers the TV’s choice and seconds from Start, disabled until there are screens to cycle', async () => {
		const user = showOrganizer();
		expectTvControlsHidden();
		await makeTheDraw(user, ['Dave K.', 'Big Dave'], '1');
		expectTvControlsHidden();

		// Only the Winners Bracket to show: nothing to cycle yet.
		await clickButton(user, 'Start');
		expect(listTvChoices()).toEqual(['Winners Bracket']);
		expect(screen.getByRole('radio', { name: 'Winners Bracket' })).toBeChecked();
		expect(screen.getByRole('radio', { name: 'Winners Bracket' })).toBeDisabled();
		expect(screen.getByLabelText('Seconds per TV screen')).toBeDisabled();

		// The champions' screen joins the Winners Bracket: two screens to cycle.
		await winTheFinal(user);
		expect(screen.getByRole('radio', { name: 'Auto' })).toBeEnabled();
		expect(screen.getByLabelText('Seconds per TV screen')).toBeEnabled();
	});

	it('offers the finished Tournament’s screens, the champions first, and saves the screen held', async () => {
		const user = showOrganizer();
		await makeTheDraw(user, ['Dave K.', 'Big Dave'], '1');
		await clickButton(user, 'Start');
		await winTheFinal(user);

		expect(listTvChoices()).toEqual(['Auto', 'Champion', 'Winners Bracket']);
		expect(screen.getByRole('radio', { name: 'Auto' })).toBeChecked();

		await user.click(screen.getByRole('radio', { name: 'Winners Bracket' }));
		cleanup();
		showOrganizer();
		expect(screen.getByRole('radio', { name: 'Winners Bracket' })).toBeChecked();
	});

	it('resumes the saved Tournament when reopened', async () => {
		const user = showOrganizer();
		await register(user, 'Dave K.');
		cleanup();

		showOrganizer();

		expect(listPlayerNames()).toEqual(['Dave K.']);
	});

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
		await user.keyboard('{ArrowUp}{ArrowUp}{Enter}');

		expect(session.store.load()?.tvTheme).toBe('classic');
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

describe('the TV Display panel', () => {
	it('shows a thumbnail of the screen the TV shows, named for it', () => {
		const session = showOrganizerWithSession();
		saveTournament(session, registerPlayers('Dave K.', 'Big Dave', 'Sue'));

		expect(readThumbnailName()).toBe('The TV showing Tonight’s Players');
	});

	it('shows a countdown strip that starts again with each screen, and none with nothing to count down to', () => {
		vi.useFakeTimers();
		const session = showOrganizerWithSession();
		expect(screen.queryByTestId('countdown strip')).not.toBeInTheDocument();
		const drawn = setUpDraw(['Dave K.', 'Big Dave'], { boards: 1 });
		saveTournament(session, drawn);
		expect(screen.queryByTestId('countdown strip')).not.toBeInTheDocument();
		// Only the Winners Bracket to show: one screen, so nothing to count down to.
		const startedWithOneScreen = expectOk(start(drawn));
		saveTournament(session, startedWithOneScreen);
		expect(screen.queryByTestId('countdown strip')).not.toBeInTheDocument();

		let tournament = playIntoLosersBracket();
		saveTournament(session, tournament);
		const firstCountdownStrip = screen.getByTestId('countdown strip');
		expect(firstCountdownStrip).toHaveAttribute('aria-hidden', 'true');
		expect(firstCountdownStrip).toHaveStyle({ '--countdown-duration': '20s' });
		waitSeconds(19);
		expect(screen.getByTestId('countdown strip')).toBe(firstCountdownStrip);
		waitSeconds(1);
		const secondCountdownStrip = screen.getByTestId('countdown strip');
		expect(secondCountdownStrip).not.toBe(firstCountdownStrip);
		expect(secondCountdownStrip).toHaveStyle({ '--countdown-elapsed': '0s' });

		tournament = expectOk(chooseTvScreen(tournament, 'losersBracket'));
		saveTournament(session, tournament);
		expect(screen.queryByTestId('countdown strip')).not.toBeInTheDocument();
	});

	it('chooses Auto or a Held screen with the arrow keys, as the TV’s radio buttons', async () => {
		const session = showOrganizerWithSession();
		saveTournament(session, playIntoLosersBracket());
		const user = userEvent.setup();

		await user.click(screen.getByRole('radio', { name: 'Auto' }));
		await user.keyboard('{ArrowRight}');

		expect(screen.getByRole('radio', { name: 'Winners Bracket' })).toBeChecked();
		expect(readThumbnailName()).toBe('The TV showing Winners Bracket');
		expect(session.store.load()?.tvChoice).toBe('winnersBracket');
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

describe('looking at the brackets on the laptop', () => {
	it('opens on the bracket the TV shows, from the link, leaving the TV on Auto', async () => {
		const session = showOrganizerWithSession(playIntoLosersBracket());
		const user = userEvent.setup();

		await clickButton(user, 'Look at the brackets here');

		expect(readSelectedBracketTab()).toBe('Winners Bracket');
		expect(readPeekedBracketHeading()).toBe('Winners Bracket');
		expect(session.store.load()?.tvChoice).toBe('auto');
		expect(screen.getByRole('radio', { name: 'Auto' })).toBeChecked();
	});

	it('opens on the Losers Bracket from the thumbnail while the TV holds it, and switches with the tabs', async () => {
		const { user } = showOrganizerHoldingLosersBracket();

		await clickButton(user, 'Look at the Losers Bracket full size');
		expect(readSelectedBracketTab()).toBe('Losers Bracket');
		expect(readPeekedBracketHeading()).toBe('Losers Bracket');

		await chooseBracketTab(user, 'Winners Bracket');
		expect(readSelectedBracketTab()).toBe('Winners Bracket');
		expect(readPeekedBracketHeading()).toBe('Winners Bracket');
	});

	it('opens on the Winners Bracket while the TV shows the Draw, with no Losers Bracket tab yet', async () => {
		const user = showOrganizer();
		await makeTheDraw(user, ['Dave K.', 'Big Dave', 'Sue', 'Ann'], '2');

		await clickButton(user, 'Look at the Winners Bracket full size');

		const peek = within(getBracketPeek());
		const tabNames = peek.getAllByRole('tab').map((tab) => tab.textContent);
		expect(tabNames).toEqual(['Winners Bracket']);
		expect(readPeekedBracketHeading()).toBe('Winners Bracket');
	});

	it('names the Winners Bracket in the thumbnail’s hint while the TV shows the Champion screen', () => {
		const finished = playToTheEnd(playIntoLosersBracket());
		showOrganizerWithSession(finished);
		expect(readThumbnailName()).toBe('The TV showing Champion');

		const lookButton = screen.getByRole('button', {
			name: 'Look at the Winners Bracket full size',
		});

		expect(lookButton).toHaveTextContent('Look at the Winners Bracket full size');
	});

	it('offers nothing to look at before the Draw', () => {
		showOrganizerWithSession(registerPlayers('Dave K.', 'Big Dave'));

		expect(
			screen.queryByRole('button', { name: 'Look at the brackets here' }),
		).not.toBeInTheDocument();
		expect(screen.queryByRole('button', { name: /full size$/ })).not.toBeInTheDocument();
	});

	it('closes with its close button, leaving the TV’s choice as it was', async () => {
		const { session, user } = showOrganizerHoldingLosersBracket();

		await clickButton(user, 'Look at the brackets here');
		await chooseBracketTab(user, 'Winners Bracket');
		const peek = within(getBracketPeek());
		await user.click(peek.getByRole('button', { name: 'Close the brackets' }));

		expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
		expect(session.store.load()?.tvChoice).toBe('losersBracket');
		expect(screen.getByRole('radio', { name: 'Losers Bracket' })).toBeChecked();
		expect(readThumbnailName()).toBe('The TV showing Losers Bracket');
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

// The organizer route once the Losers Bracket is drawn, when the TV has two screens to cycle.
const showOrganizerCyclingScreens = () => {
	showOrganizerWithSession(playIntoLosersBracket());
	return userEvent.setup();
};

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

/*
 * Checks the choice of what the TV shows, and its seconds, are gone: before
 * Start there is never a choice.
 */
const expectTvControlsHidden = () => {
	expect(screen.queryByRole('group', { name: 'TV shows' })).not.toBeInTheDocument();
	expect(screen.queryByLabelText('Seconds per TV screen')).not.toBeInTheDocument();
};

// The thumbnail of the TV screen on show, in the TV Display panel.
const getThumbnail = () => screen.getByRole('img', { name: /^The TV showing / });

const readThumbnailName = () => getThumbnail().getAttribute('aria-label');

/*
 * The organizer route once the Losers Bracket is drawn, with the TV held on it, and the Organizer's
 * session it saves through, so a test can check the TV's choice is still saved.
 */
const showOrganizerHoldingLosersBracket = () => {
	const intoLosersBracket = playIntoLosersBracket();
	const holdingLosersBracket = expectOk(chooseTvScreen(intoLosersBracket, 'losersBracket'));
	const session = showOrganizerWithSession(holdingLosersBracket);
	return { session, user: userEvent.setup() };
};

// The dialog showing the TV's brackets on the laptop.
const getBracketPeek = () => screen.getByRole('dialog', { name: 'The brackets' });

// The name of the bracket tab chosen in the open dialog.
const readSelectedBracketTab = () => {
	const peek = within(getBracketPeek());
	return peek.getByRole('tab', { selected: true }).textContent;
};

const chooseBracketTab = async (user: User, bracketTitle: string) => {
	const peek = within(getBracketPeek());
	await user.click(peek.getByRole('tab', { name: bracketTitle }));
};

// The heading of the bracket the open dialog shows, drawn as the TV draws it.
const readPeekedBracketHeading = () => {
	const peek = within(getBracketPeek());
	const bracketPanel = within(peek.getByRole('tabpanel'));
	return bracketPanel.getByRole('heading', { level: 1 }).textContent;
};
