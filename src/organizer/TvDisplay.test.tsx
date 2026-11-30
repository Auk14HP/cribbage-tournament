// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { saveTournament, waitSeconds } from '../screenTestHelpers';
import { chooseTvScreen, start } from '../tournament';
import {
	expectOk,
	playIntoLosersBracket,
	registerPlayers,
	setUpDraw,
} from '../tournament/testSetup';
import {
	clickButton,
	enterNumber,
	getRefusalIn,
	playToTheEnd,
	setUpStarted,
	showPanel,
	typeNumber,
	type User,
} from './organizerTestHelpers';
import { TvDisplay } from './TvDisplay';

afterEach(() => {
	vi.useRealTimers();
	cleanup();
	localStorage.clear();
});

// Every refusal line holding a refusal, wherever it is on the screen.
const listRefusalsShown = () =>
	screen.getAllByRole('alert').filter((line) => line.textContent !== '');

// The panel once the Losers Bracket is drawn, when the TV has two screens to cycle.
const showPanelCyclingScreens = () => showPanel(TvDisplay, playIntoLosersBracket());

/*
 * The panel once the Losers Bracket is drawn, with the TV held on it, and the Organizer's session
 * it saves through, so a test can check the TV's choice is still saved.
 */
const showPanelHoldingLosersBracket = () => {
	const intoLosersBracket = playIntoLosersBracket();
	const holdingLosersBracket = expectOk(chooseTvScreen(intoLosersBracket, 'losersBracket'));
	return showPanel(TvDisplay, holdingLosersBracket);
};

// The choices of what the TV shows, by their labels.
const listTvChoices = () => {
	const choices = within(screen.getByRole('group', { name: 'TV shows' }));
	return choices
		.getAllByRole('radio')
		.map((radio) => (radio as HTMLInputElement).labels![0].textContent);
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

describe('the TV Display panel', () => {
	it('sets how long the TV shows each screen, from 20 seconds, once it has screens to cycle', async () => {
		const { user } = showPanelCyclingScreens();
		const getSecondsBox = () => screen.getByLabelText('Seconds per TV screen');
		expect(getSecondsBox()).toHaveValue('20');

		await enterNumber(user, 'Seconds per TV screen', '45');
		cleanup();
		showPanel(TvDisplay);
		expect(getSecondsBox()).toHaveValue('45');
	});

	it('saves a screen time only once the Organizer leaves the box or presses Enter', async () => {
		let { user } = showPanelCyclingScreens();
		const getSecondsBox = () => screen.getByLabelText('Seconds per TV screen');

		await typeNumber(user, 'Seconds per TV screen', '30');
		cleanup();
		({ user } = showPanel(TvDisplay));
		expect(getSecondsBox()).toHaveValue('20');

		await typeNumber(user, 'Seconds per TV screen', '30');
		await user.tab();
		cleanup();
		({ user } = showPanel(TvDisplay));
		expect(getSecondsBox()).toHaveValue('30');

		await enterNumber(user, 'Seconds per TV screen', '45');
		cleanup();
		showPanel(TvDisplay);
		expect(getSecondsBox()).toHaveValue('45');
	});

	it('shows why a screen time is refused, beside it, once the Organizer is done typing', async () => {
		const { user } = showPanelCyclingScreens();

		await typeNumber(user, 'Seconds per TV screen', '0');
		expect(getRefusalIn('TV Display')).toBeEmptyDOMElement();
		await user.keyboard('{Enter}');

		expect(getRefusalIn('TV Display')).toHaveTextContent(
			'The TV shows each screen for a whole number of seconds above zero, like 20.',
		);
		// Beside the box, and nowhere else.
		expect(listRefusalsShown()).toHaveLength(1);
		cleanup();
		showPanel(TvDisplay);
		expect(screen.getByLabelText('Seconds per TV screen')).toHaveValue('20');
	});

	it('offers the TV’s choice and seconds from Start, disabled until there are screens to cycle', () => {
		const { session } = showPanel(TvDisplay);
		expectTvControlsHidden();
		const drawn = setUpDraw(['Dave K.', 'Big Dave'], { boards: 1 });
		saveTournament(session, drawn);
		expectTvControlsHidden();

		// Only the Winners Bracket to show: nothing to cycle yet.
		const started = expectOk(start(drawn));
		saveTournament(session, started);
		expect(listTvChoices()).toEqual(['Winners Bracket']);
		expect(screen.getByRole('radio', { name: 'Winners Bracket' })).toBeChecked();
		expect(screen.getByRole('radio', { name: 'Winners Bracket' })).toBeDisabled();
		expect(screen.getByLabelText('Seconds per TV screen')).toBeDisabled();

		// The champions' screen joins the Winners Bracket: two screens to cycle.
		saveTournament(session, playToTheEnd(started));
		expect(screen.getByRole('radio', { name: 'Auto' })).toBeEnabled();
		expect(screen.getByLabelText('Seconds per TV screen')).toBeEnabled();
	});

	it('offers the finished Tournament’s screens, the champions first, and saves the screen held', async () => {
		const started = setUpStarted(['Dave K.', 'Big Dave'], { boards: 1 });
		const { user } = showPanel(TvDisplay, playToTheEnd(started));

		expect(listTvChoices()).toEqual(['Auto', 'Champion', 'Winners Bracket']);
		expect(screen.getByRole('radio', { name: 'Auto' })).toBeChecked();

		await user.click(screen.getByRole('radio', { name: 'Winners Bracket' }));
		cleanup();
		showPanel(TvDisplay);
		expect(screen.getByRole('radio', { name: 'Winners Bracket' })).toBeChecked();
	});

	it('shows a thumbnail of the screen the TV shows, named for it', () => {
		const { session } = showPanel(TvDisplay);
		saveTournament(session, registerPlayers('Dave K.', 'Big Dave', 'Sue'));

		expect(readThumbnailName()).toBe('The TV showing Tonight’s Players');
	});

	it('shows a countdown strip that starts again with each screen, and none with nothing to count down to', () => {
		vi.useFakeTimers();
		const { session } = showPanel(TvDisplay);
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
		const { session, user } = showPanel(TvDisplay, playIntoLosersBracket());

		await user.click(screen.getByRole('radio', { name: 'Auto' }));
		await user.keyboard('{ArrowRight}');

		expect(screen.getByRole('radio', { name: 'Winners Bracket' })).toBeChecked();
		expect(readThumbnailName()).toBe('The TV showing Winners Bracket');
		expect(session.store.load()?.tvChoice).toBe('winnersBracket');
	});
});

describe('looking at the brackets on the laptop', () => {
	it('opens on the bracket the TV shows, from the link, leaving the TV on Auto', async () => {
		const { session, user } = showPanel(TvDisplay, playIntoLosersBracket());

		await clickButton(user, 'Look at the brackets here');

		expect(readSelectedBracketTab()).toBe('Winners Bracket');
		expect(readPeekedBracketHeading()).toBe('Winners Bracket');
		expect(session.store.load()?.tvChoice).toBe('auto');
		expect(screen.getByRole('radio', { name: 'Auto' })).toBeChecked();
	});

	it('opens on the Losers Bracket from the thumbnail while the TV holds it, and switches with the tabs', async () => {
		const { user } = showPanelHoldingLosersBracket();

		await clickButton(user, 'Look at the Losers Bracket full size');
		expect(readSelectedBracketTab()).toBe('Losers Bracket');
		expect(readPeekedBracketHeading()).toBe('Losers Bracket');

		await chooseBracketTab(user, 'Winners Bracket');
		expect(readSelectedBracketTab()).toBe('Winners Bracket');
		expect(readPeekedBracketHeading()).toBe('Winners Bracket');
	});

	it('opens on the Winners Bracket while the TV shows the Draw, with no Losers Bracket tab yet', async () => {
		const drawn = setUpDraw(['Dave K.', 'Big Dave', 'Sue', 'Ann'], { boards: 2 });
		const { user } = showPanel(TvDisplay, drawn);

		await clickButton(user, 'Look at the Winners Bracket full size');

		const peek = within(getBracketPeek());
		const tabNames = peek.getAllByRole('tab').map((tab) => tab.textContent);
		expect(tabNames).toEqual(['Winners Bracket']);
		expect(readPeekedBracketHeading()).toBe('Winners Bracket');
	});

	it('names the Winners Bracket in the thumbnail’s hint while the TV shows the Champion screen', () => {
		const finished = playToTheEnd(playIntoLosersBracket());
		showPanel(TvDisplay, finished);
		expect(readThumbnailName()).toBe('The TV showing Champion');

		const lookButton = screen.getByRole('button', {
			name: 'Look at the Winners Bracket full size',
		});

		expect(lookButton).toHaveTextContent('Look at the Winners Bracket full size');
	});

	it('offers nothing to look at before the Draw', () => {
		showPanel(TvDisplay, registerPlayers('Dave K.', 'Big Dave'));

		expect(
			screen.queryByRole('button', { name: 'Look at the brackets here' }),
		).not.toBeInTheDocument();
		expect(screen.queryByRole('button', { name: /full size$/ })).not.toBeInTheDocument();
	});

	it('closes with its close button, leaving the TV’s choice as it was', async () => {
		const { session, user } = showPanelHoldingLosersBracket();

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
