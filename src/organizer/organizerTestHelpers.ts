/*
 * Helpers that more than one of the Organizer screen's test files needs: the Organizer's session
 * over the real storage adapter, a panel shown on its own against it, the steps the Organizer
 * takes on screen, and Tournaments built with the core's commands for a test to start from. A
 * helper only one file uses stays in that file; helpers both routes share are in
 * `src/screenTestHelpers.ts`.
 */
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createElement, type ComponentType } from 'react';
import { createSeededRandom } from '../seededRandom';
import { saveTournament } from '../screenTestHelpers';
import { createLocalStorageStore } from '../storage';
import {
	getChampions,
	getMatchesOnBoards,
	start,
	tournamentVersion,
	type MatchOnBoard,
	type Random,
	type Tournament,
} from '../tournament';
import {
	expectOk,
	hasBothPlayersKnown,
	recordWin as recordWinOn,
	setUpDraw,
} from '../tournament/testSetup';
import { useTournament } from '../useTournament';
import type { Apply } from './controls';
import { createOrganizerSession, type OrganizerSession } from './organizerSession';

const tournamentKey = 'organizer-test';

export type User = ReturnType<typeof userEvent.setup>;

/*
 * The Organizer's session over the real storage adapter, opened on the Tournament given, if any,
 * or else on whatever the test saved before. Its Draw shuffles with a seeded random source, so a
 * test that makes the Draw knows where each Player sits.
 */
export const createSession = (saved?: Tournament): OrganizerSession => {
	const store = createLocalStorageStore<Tournament>(tournamentKey, tournamentVersion);
	const random = createSeededRandom(1);
	const session = createOrganizerSession({ store, now: Date.now, random });
	if (saved) {
		saveTournament(session, saved);
	}
	return session;
};

// What the Organizer screen hands each of its panels.
interface PanelProps {
	readonly tournament: Tournament;
	readonly apply: Apply;
	readonly random: Random;
}

/*
 * Shows one panel as the Organizer screen does: drawn from the saved Tournament, redrawn whenever
 * it is saved, and saving through the session's own apply, which also starts the TV's cycle again.
 */
const PanelOnSession = ({
	session,
	Panel,
}: {
	session: OrganizerSession;
	Panel: ComponentType<PanelProps>;
}) => {
	const tournament = useTournament(session.store);
	return createElement(Panel, { tournament, apply: session.apply, random: session.random });
};

/*
 * Shows a panel of the Organizer screen on its own, opened on the Tournament given, if any, or else
 * on whatever the test saved before, as reopening the screen does. Returns the Organizer's session
 * it saves through, so a test can read what was saved, and a user to drive it.
 */
export const showPanel = (Panel: ComponentType<PanelProps>, saved?: Tournament) => {
	const session = createSession(saved);
	render(createElement(PanelOnSession, { session, Panel }));
	return { session, user: userEvent.setup() };
};

// Clicks the button with the name given, wherever it is on the screen.
export const clickButton = (user: User, name: string) =>
	user.click(screen.getByRole('button', { name }));

// Answers the open confirmation dialog by pressing one of its buttons.
export const answerDialog = async (user: User, button: string) => {
	const dialog = within(screen.getByRole('dialog'));
	await user.click(dialog.getByRole('button', { name: button }));
};

// Replaces the number in its box, staying in the box, so nothing is saved yet.
export const typeNumber = async (user: User, label: string, number: string) => {
	const box = screen.getByLabelText(label);
	await user.clear(box);
	await user.type(box, number);
};

// Types a number into its box and presses Enter, saving it as an Organizer would.
export const enterNumber = async (user: User, label: string, number: string) => {
	await typeNumber(user, label, number);
	await user.keyboard('{Enter}');
};

// Enters the number of Boards, saving it as the Organizer does on Enter.
export const setBoardCount = async (user: User, count: string) => {
	await enterNumber(user, 'Number of Boards', count);
};

/*
 * The refusal line in the section named, which holds a refusal's reason or nothing: a refusal shows
 * beside the controls that caused it.
 */
export const getRefusalIn = (section: string) =>
	within(screen.getByRole('region', { name: section })).getByRole('alert');

// Every refusal line holding a refusal, wherever it is on the screen.
export const listRefusalsShown = () =>
	screen.getAllByRole('alert').filter((line) => line.textContent !== '');

// Types a Player's name into the name box and presses Enter, registering them.
export const register = async (user: User, name: string) => {
	await user.type(screen.getByLabelText('Player name'), `${name}{Enter}`);
};

// What a Player's Rename button is named before their name: "Rename Dave K.".
const renameLabel = /^Rename /;

/*
 * The name shown in a Player's cell in the Players grid. Their Rename button says which name to
 * look for, and finding it as the cell's text fails if the cell shows any other.
 */
const readPlayerName = (cell: HTMLElement) => {
	const renameButton = within(cell).getByRole('button', { name: renameLabel });
	const name = renameButton.getAttribute('aria-label')!.replace(renameLabel, '');
	return within(cell).getByText(name).textContent;
};

// The name shown for each Player registered, in the Players grid's order.
export const listPlayerNames = () =>
	within(screen.getByRole('list', { name: 'Players' }))
		.queryAllByRole('listitem')
		.map(readPlayerName);

/*
 * The running count of Players registered, in the Organizer's Players panel
 * rather than the TV's thumbnail.
 */
export const readPlayerCount = () => {
	const playersPanel = within(screen.getByRole('region', { name: 'Players' }));
	return playersPanel.getByText(/ registered$/).textContent;
};

// The line saying how many House Rules the TV shows: "2 of 4 on the TV".
export const readHouseRulesShown = () => screen.getByText(/^\d+ of \d+ on the TV$/).textContent;

/*
 * The tiles of every Match on a Board, bracket by bracket. Each recorded result re-renders them, so
 * they are looked up afresh each time.
 */
export const listMatchTiles = () =>
	within(screen.getByRole('region', { name: 'Matches' })).getAllByRole('listitem');

// What each Match tile reads, in the order shown.
export const listMatchTileTexts = () => listMatchTiles().map((tile) => tile.textContent);

// The names on a Match tile's buttons: in Swap mode, its Players known.
export const listButtonNames = (tile: HTMLElement) =>
	within(tile)
		.queryAllByRole('button')
		.map((b) => b.textContent!);

// The names on a Match tile's winner buttons: both its Players, once it is being played.
export const listWinnerNames = (tile: HTMLElement) =>
	listButtonNames(tile).filter((name) => name !== 'Forfeit');

export const recordWin = (user: User, tile: HTMLElement, winner: string) =>
	user.click(within(tile).getByRole('button', { name: winner }));

/*
 * A Tournament with the named Players registered, that many Boards set out, the Draw made with a
 * seeded random source as the session's own, and Started. Like `startTournament`, but with Players
 * named, so a test can find a Player on screen by name.
 */
export const setUpStarted = (
	names: readonly string[],
	{ boards }: { boards: number },
): Tournament => {
	const drawn = setUpDraw(names, { boards });
	return expectOk(start(drawn));
};

// How playMatches plays: when it stops, which Matches it plays and how it records each.
interface PlayMatchesOptions {
	// Whether to stop: by default once the Tournament is finished.
	readonly isDone?: (tournament: Tournament) => boolean;
	// Whether a Match on a Board is one to play: by default any with both its Players known.
	readonly isToPlay?: (matchOnBoard: MatchOnBoard) => boolean;
	// Records a Match's result: by default its first-named Player wins and the loser leaves.
	readonly recordResult?: (tournament: Tournament, matchOnBoard: MatchOnBoard) => Tournament;
}

// Plays the Matches on a Board one at a time, as the options say, until it is told to stop.
export const playMatches = (
	playing: Tournament,
	{
		isDone = (tournament) => tournament.phase === 'finished',
		isToPlay = hasBothPlayersKnown,
		recordResult = (tournament, matchOnBoard) =>
			recordWinOn(tournament, matchOnBoard, 'leaving'),
	}: PlayMatchesOptions = {},
): Tournament => {
	let tournament = playing;
	while (!isDone(tournament)) {
		const nextMatch = getMatchesOnBoards(tournament).find(isToPlay)!;
		tournament = recordResult(tournament, nextMatch);
	}
	return tournament;
};

/*
 * Plays every Match left, the first-named Player winning each and every loser leaving, until both
 * brackets have their champion: the Tournament finished.
 */
export const playToTheEnd = (playing: Tournament): Tournament => playMatches(playing);

// Plays only the Losers Bracket's Matches, as playToTheEnd does, until it has its champion.
export const playLosersBracketToItsChampion = (playing: Tournament): Tournament =>
	playMatches(playing, {
		isDone: (tournament) => getChampions(tournament).length > 0,
		isToPlay: (m) => m.match.bracket === 'losers' && hasBothPlayersKnown(m),
	});
