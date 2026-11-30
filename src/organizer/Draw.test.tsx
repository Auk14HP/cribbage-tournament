// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { listWaitingBadges, listWaitingText } from '../screenTestHelpers';
import {
	getChampions,
	recordForfeit,
	setBoardCount,
	showHouseRules,
	type BracketName,
	type Player,
	type Tournament,
} from '../tournament';
import {
	expectOk,
	hasBothPlayersKnown,
	playIntoLosersBracket,
	recordWin as recordWinOn,
	registerPlayers,
	setUpDraw,
} from '../tournament/testSetup';
import { Draw } from './Draw';
import { HouseRules } from './HouseRules';
import {
	answerDialog,
	clickButton,
	listButtonNames,
	listMatchTileTexts,
	listMatchTiles,
	listWinnerNames,
	playMatches,
	recordWin,
	setUpStarted,
	showPanel,
	type User,
} from './organizerTestHelpers';

afterEach(() => {
	cleanup();
	localStorage.clear();
});

/*
 * The Draw for 3 Players on 2 Boards, the session's seeded random seating Sue against Dave K. on
 * Board 1 in the first Round, and Big Dave, the Bye Player, at Board 2 in the Final to wait for its
 * winner.
 */
const threePlayers = ['Dave K.', 'Big Dave', 'Sue'];
const drawThreePlayersOnTwoBoards = () => setUpDraw(threePlayers, { boards: 2 });

// That Draw, Started.
const startThreePlayersOnTwoBoards = () => setUpStarted(threePlayers, { boards: 2 });

/*
 * The Draw for 8 Players on 4 Boards: four first-Round Matches, each on a Board. Once they are
 * played and their losers stay, both brackets hold Boards.
 */
const eightPlayers = ['Dave K.', 'Big Dave', 'Sue', 'Ann', 'Joe', 'Bev', 'Kim', 'Lou'];
const drawEightPlayersOnFourBoards = () => setUpDraw(eightPlayers, { boards: 4 });

// The Players of a Draw with three first-Round Matches.
const sixPlayers = ['Dave K.', 'Big Dave', 'Sue', 'Ann', 'Joe', 'Bev'];

// The tiles of one bracket's Matches on a Board.
const listMatchTilesIn = (bracketTitle: string) =>
	within(screen.getByRole('list', { name: bracketTitle })).getAllByRole('listitem');

// The headings of the brackets with Matches on a Board, in the order shown.
const listBracketHeadings = () =>
	within(screen.getByRole('region', { name: 'Matches' }))
		.getAllByRole('heading')
		.map((heading) => heading.textContent);

/*
 * What a bracket's panel of Matches on a Board says in its header: its badge's letter, and its
 * Rounds and how many Boards it holds ("Round 2 · 3 Boards").
 */
const readBracketPanel = (bracketTitle: string) => {
	const bracketPanel = within(screen.getByRole('region', { name: bracketTitle }));
	return {
		badge: bracketPanel.getByTestId('bracket badge').textContent,
		summary: bracketPanel.getByText(/ Boards?$/).textContent,
	};
};

// A Round's name as a Match tile shows it, after its Board: "Round 2" or "Final".
const roundName = /Round \d+|Final/.source;

// The Round a Match tile names, after its Board, if it names one.
const readRoundName = (tile: HTMLElement) =>
	tile.textContent!.match(new RegExp(`^Board \\d+(${roundName})`))?.[1];

// The Board numbers of a list of Match tiles, in the order shown.
const listBoardNumbers = (tiles: HTMLElement[]) =>
	tiles.map((tile) => Number(tile.textContent!.match(/^Board (\d+)/)![1]));

/*
 * The tile of the Match on a Board that a Player is in. Once the Match is played, its Forfeit
 * dialog names the Player too, so the tile may name them more than once.
 */
const findTileOf = (name: string) =>
	listMatchTiles().find((tile) => within(tile).queryAllByText(name).length > 0)!;

// Taps a Player's name in Swap mode.
const tapPlayer = (user: User, name: string) => clickButton(user, name);

// The Players' buttons pressed in Swap mode: the Player picked, if any.
const listPickedButtons = () => screen.queryAllByRole('button', { pressed: true });

// The button of a Player in Swap mode, found by their name.
const findPlayerButton = (name: string) => screen.getByRole('button', { name });

// Swap mode's banner above the Matches, which says what the next tap does and holds Done.
const findSwapBanner = () => within(screen.getByRole('region', { name: 'Swap mode' }));

// Swap mode's banner, if it is showing.
const querySwapBanner = () => screen.queryByRole('region', { name: 'Swap mode' });

// Records each Match on the Draw for its first-named Player and returns the losers, who all stay.
const playTheDrawWithLosersStaying = async (user: User) => {
	const losers: string[] = [];
	for (const tile of listMatchTiles()) {
		const [winner, loser] = listWinnerNames(tile);
		losers.push(loser);
		await recordWin(user, tile, winner);
		await answerDialog(user, 'Staying');
	}
	return losers;
};

// Records the first-named Player as the winner of each of a bracket's Matches now on a Board.
const playEveryMatchIn = async (user: User, bracketTitle: string) => {
	for (const tile of listMatchTilesIn(bracketTitle)) {
		const [winner] = listWinnerNames(tile);
		await recordWin(user, tile, winner);
	}
};

const listResults = () =>
	within(screen.getByRole('list', { name: 'Results' }))
		.getAllByRole('listitem')
		.map((item) => item.textContent);

/*
 * What each champion's card reads, in the order shown: its bracket's badge, its
 * title, the name and the Final.
 */
const listChampionCards = () =>
	screen.queryAllByRole('region', { name: /champion$/ }).map((card) => card.textContent);

/*
 * Plays every Match left, as playToTheEnd does, except that each Losers Bracket Match is won by
 * Forfeit: its second-named Player leaves. Returns the finished Tournament and each bracket's
 * Final, its winner's name first.
 */
const playToTheEndForfeitingLosersBracket = (playing: Tournament) => {
	const finals: Partial<Record<BracketName, [string, string]>> = {};
	const tournament = playMatches(playing, {
		recordResult: (before, nextMatch) => {
			const [winner, loser] = nextMatch.players as [Player, Player];
			const bracketName = nextMatch.match.bracket;
			// Each bracket's last Match recorded is its Final.
			finals[bracketName] = [winner.name, loser.name];
			return bracketName === 'losers'
				? expectOk(recordForfeit(before, nextMatch.match, loser.id))
				: recordWinOn(before, nextMatch, 'leaving');
		},
	});
	return { tournament, finals: finals as Record<BracketName, [string, string]> };
};

// Plays only the Losers Bracket's Matches, as playToTheEnd does, until it has its champion.
const playLosersBracketToItsChampion = (playing: Tournament): Tournament =>
	playMatches(playing, {
		isDone: (tournament) => getChampions(tournament).length > 0,
		isToPlay: (m) => m.match.bracket === 'losers' && hasBothPlayersKnown(m),
	});

// Whether one element comes after another in the page, and so below it in a column.
const isPlacedAfter = (earlier: HTMLElement, later: HTMLElement) =>
	(earlier.compareDocumentPosition(later) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;

describe('Tonight’s Draw', () => {
	it('makes the Draw with fewer Boards than Matches, listing the rest as waiting for a Board', () => {
		// 3 Players on 1 Board: the first-Round Match takes it, and the Bye Player waits for one.
		showPanel(Draw, setUpDraw(threePlayers, { boards: 1 }));

		expect(listMatchTiles()).toHaveLength(1);
		/*
		 * 3 Players in a 4-place bracket: the Bye Player waits for the first
		 * Round's winner in the Final.
		 */
		expect(listWaitingText()).toEqual([
			expect.stringMatching(/^Winners Bracket · Final.+ vs Winner of .+ \/ .+$/),
		]);
		expect(listWaitingBadges()).toEqual(['W']);
	});
});

describe('Swaps', () => {
	it('offers Swap Players only on Tonight’s Draw, where Swap mode says what the taps do and disables Start until Done', async () => {
		const registered = registerPlayers(...threePlayers);
		const withBoards = expectOk(setBoardCount(registered, '2'));
		const onHouseRules = expectOk(showHouseRules(withBoards));
		showPanel(HouseRules, onHouseRules);
		expect(screen.queryByRole('button', { name: 'Swap Players' })).not.toBeInTheDocument();
		cleanup();
		const { user } = showPanel(Draw, drawThreePlayersOnTwoBoards());

		expect(querySwapBanner()).not.toBeInTheDocument();

		await clickButton(user, 'Swap Players');

		expect(findSwapBanner().getByText('Tap two Players to swap them.')).toBeInTheDocument();
		expect(screen.getByRole('button', { name: 'Start' })).toBeDisabled();
		expect(screen.getByRole('button', { name: 'Start' })).toHaveAccessibleDescription(
			'Press Done to finish swapping first.',
		);
		expect(screen.queryByRole('button', { name: 'Swap Players' })).not.toBeInTheDocument();
		await user.click(findSwapBanner().getByRole('button', { name: 'Done' }));
		expect(screen.getByRole('button', { name: 'Start' })).toBeEnabled();
		expect(screen.queryByText('Press Done to finish swapping first.')).not.toBeInTheDocument();
		expect(querySwapBanner()).not.toBeInTheDocument();
		await clickButton(user, 'Start');
		expect(screen.queryByRole('button', { name: 'Swap Players' })).not.toBeInTheDocument();
	});

	it('swaps two Players in different Matches with two taps, staying in Swap mode, and swaps them back', async () => {
		const { user } = showPanel(Draw, drawEightPlayersOnFourBoards());
		const drawnTiles = listMatchTileTexts();
		const [firstTile] = listMatchTiles();
		expect(listButtonNames(firstTile)).toEqual([]);
		await clickButton(user, 'Swap Players');
		const [, , thirdTile] = listMatchTiles();
		const [ann, bob] = listButtonNames(firstTile);
		const [cat, dan] = listButtonNames(thirdTile);

		await tapPlayer(user, ann);
		expect(listPickedButtons()).toEqual([findPlayerButton(ann)]);
		expect(within(findPlayerButton(ann)).getByText('PICKED')).toBeInTheDocument();
		expect(
			findSwapBanner().getByText(`${ann} is picked. Tap another Player to swap them.`),
		).toBeInTheDocument();
		await tapPlayer(user, dan);

		expect(findTileOf(dan)).toHaveTextContent(`${dan} vs ${bob}`);
		expect(findTileOf(ann)).toHaveTextContent(`${cat} vs ${ann}`);
		expect(listPickedButtons()).toEqual([]);
		expect(screen.queryByText('PICKED')).not.toBeInTheDocument();
		expect(findSwapBanner().getByText('Tap two Players to swap them.')).toBeInTheDocument();
		await tapPlayer(user, dan);
		await tapPlayer(user, ann);
		expect(listMatchTileTexts()).toEqual(drawnTiles);
	});

	it('clears the pick, swapping no one, when the picked Player or their opponent is tapped', async () => {
		const { user } = showPanel(Draw, drawEightPlayersOnFourBoards());
		const drawnTiles = listMatchTileTexts();
		await clickButton(user, 'Swap Players');
		const [firstTile] = listMatchTiles();
		const [ann, bob] = listButtonNames(firstTile);

		await tapPlayer(user, ann);
		await tapPlayer(user, ann);
		expect(listPickedButtons()).toEqual([]);
		await tapPlayer(user, ann);
		await tapPlayer(user, bob);
		expect(listPickedButtons()).toEqual([]);

		expect(listMatchTileTexts()).toEqual(drawnTiles);
		expect(
			screen.queryByText('Swapping two Players in the same Match changes nothing.'),
		).not.toBeInTheDocument();
	});

	it('gives the Bye to whoever is swapped with the Bye Player, tapped among the Matches waiting for a Board', async () => {
		// 3 Players on 1 Board: the first-Round Match takes it, and the Bye Player waits for one.
		const { user } = showPanel(Draw, setUpDraw(threePlayers, { boards: 1 }));
		await clickButton(user, 'Swap Players');
		const waitingList = within(screen.getByRole('list', { name: 'Waiting for a Board' }));
		const [byePlayer] = waitingList.getAllByRole('button').map((b) => b.textContent!);
		const [firstTile] = listMatchTiles();
		const [playerA, playerB] = listButtonNames(firstTile);

		await tapPlayer(user, byePlayer);
		await tapPlayer(user, playerA);
		await clickButton(user, 'Done');

		expect(findTileOf(byePlayer)).toHaveTextContent(`${byePlayer} vs ${playerB}`);
		expect(listWaitingText()).toEqual([
			`Winners Bracket · Final${playerA} vs Winner of ${byePlayer} / ${playerB}`,
		]);
	});

	it('keeps the Swaps when reopened, but not Swap mode', async () => {
		const { user } = showPanel(Draw, drawEightPlayersOnFourBoards());
		await clickButton(user, 'Swap Players');
		const [firstTile, secondTile] = listMatchTiles();
		const [ann] = listButtonNames(firstTile);
		const [, dan] = listButtonNames(secondTile);
		await tapPlayer(user, ann);
		await tapPlayer(user, dan);
		const swappedTiles = listMatchTileTexts();
		await tapPlayer(user, ann);
		cleanup();

		showPanel(Draw);

		expect(listMatchTileTexts()).toEqual(swappedTiles);
		expect(querySwapBanner()).not.toBeInTheDocument();
		expect(listPickedButtons()).toEqual([]);
		expect(screen.getByRole('button', { name: 'Start' })).toBeEnabled();
	});
});

describe('recording results', () => {
	it('records each Match’s winner with one tap, through to the champion', async () => {
		const { user } = showPanel(Draw, drawThreePlayersOnTwoBoards());
		// Before Start, no winner can be recorded.
		expect(within(findTileOf('Sue')).queryAllByRole('button')).toEqual([]);
		await clickButton(user, 'Start');

		// Big Dave waits at Board 2 for Board 1's winner, so only Board 1 can be won yet.
		const playingTile = findTileOf('Sue');
		expect(within(findTileOf('Big Dave')).queryAllByRole('button')).toEqual([]);
		expect(listWinnerNames(playingTile)).toEqual(['Sue', 'Dave K.']);
		await recordWin(user, playingTile, 'Sue');
		await answerDialog(user, 'Leaving');

		// Sue joins Big Dave at Board 2, and Board 1 frees.
		expect(listMatchTiles()).toHaveLength(1);
		const [final] = listMatchTiles();
		expect(listWinnerNames(final)).toEqual(['Sue', 'Big Dave']);
		expect(final).toHaveTextContent(/^Board 2/);
		await recordWin(user, final, 'Big Dave');

		expect(screen.queryByRole('region', { name: 'Matches' })).not.toBeInTheDocument();
		expect(listChampionCards()).toEqual(['WChampionBig Davebeat Sue in the Final']);
	});

	it('records a Forfeit once the Organizer says who is forfeiting, and their opponent wins', async () => {
		const { user } = showPanel(Draw, startThreePlayersOnTwoBoards());
		const playing = findTileOf('Sue');
		const waiting = findTileOf('Big Dave');
		expect(within(waiting).queryByRole('button', { name: 'Forfeit' })).not.toBeInTheDocument();

		await user.click(within(playing).getByRole('button', { name: 'Forfeit' }));
		expect(screen.getByRole('dialog')).toHaveTextContent(
			'Who is forfeiting the Match on Board 1?',
		);
		await answerDialog(user, 'Cancel');
		expect(listMatchTiles()).toHaveLength(2);

		await user.click(within(playing).getByRole('button', { name: 'Forfeit' }));
		await answerDialog(user, 'Dave K.');
		await answerDialog(user, 'Leaving');

		const [final] = listMatchTiles();
		expect(listMatchTiles()).toHaveLength(1);
		expect(listWinnerNames(final)).toEqual(['Sue', 'Big Dave']);
		expect(listResults()).toEqual([
			'Winners Bracket · Round 1Board 1: Dave K. forfeited to SueUndo',
		]);
	});

	it('asks whether a Player losing their first Match is staying for the Losers Bracket, recording nothing on Cancel', async () => {
		const { user } = showPanel(Draw, startThreePlayersOnTwoBoards());
		const playing = findTileOf('Sue');
		const [winner, loser] = listWinnerNames(playing);

		await recordWin(user, playing, winner);
		expect(screen.getByRole('dialog')).toHaveTextContent(
			`Is ${loser} staying for the Losers Bracket?`,
		);
		await answerDialog(user, 'Cancel');
		expect(listMatchTiles()).toHaveLength(2);
		expect(screen.queryByRole('list', { name: 'Results' })).not.toBeInTheDocument();

		await recordWin(user, playing, winner);
		await answerDialog(user, 'Staying');
		expect(listResults()).toEqual([
			`Winners Bracket · Round 1Board 1: ${winner} beat ${loser}Undo`,
		]);

		/*
		 * The Bye Player's first Match is the final, and a Forfeit asks too,
		 * about the Player leaving it.
		 */
		const [final] = listMatchTiles();
		const [, bye] = listWinnerNames(final);
		await user.click(within(final).getByRole('button', { name: 'Forfeit' }));
		await answerDialog(user, bye);
		expect(screen.getByRole('dialog')).toHaveTextContent(
			`Is ${bye} staying for the Losers Bracket?`,
		);
		await answerDialog(user, 'Leaving');
		expect(listChampionCards()).toEqual([
			`WChampion${winner}won the Final when ${bye} forfeited`,
		]);
	});

	it('groups the Matches on a Board by bracket, Winners Bracket first, each in Board order', async () => {
		const { user } = showPanel(Draw, drawEightPlayersOnFourBoards());
		// Tonight’s Draw seats only the Winners Bracket, so the Losers Bracket’s section is hidden.
		expect(listBracketHeadings()).toEqual(['Winners Bracket']);
		await clickButton(user, 'Start');

		/*
		 * 8 Players on 4 Boards: once the Draw's four Matches are played and their losers stay, two
		 * Winners Bracket Matches and two Losers Bracket Matches hold the Boards.
		 */
		const losers = await playTheDrawWithLosersStaying(user);

		expect(listBracketHeadings()).toEqual(['Winners Bracket', 'Losers Bracket']);
		const winnersTiles = listMatchTilesIn('Winners Bracket');
		const losersTiles = listMatchTilesIn('Losers Bracket');
		expect(winnersTiles).toHaveLength(2);
		expect(losersTiles).toHaveLength(2);
		for (const tile of losersTiles) {
			expect(listWinnerNames(tile).every((name) => losers.includes(name))).toBe(true);
		}
		for (const tile of winnersTiles) {
			expect(listWinnerNames(tile).some((name) => losers.includes(name))).toBe(false);
		}
		for (const tiles of [winnersTiles, losersTiles]) {
			const boards = listBoardNumbers(tiles);
			expect(boards).toEqual([...boards].sort((a, b) => a - b));
		}
	});

	it('heads each bracket’s panel with its badge, its Round and how many Boards it holds', async () => {
		const { user } = showPanel(Draw, setUpStarted(eightPlayers, { boards: 4 }));
		// 8 Players on 4 Boards, the Draw played and its losers staying: 2 Boards in each bracket.
		await playTheDrawWithLosersStaying(user);

		expect(readBracketPanel('Winners Bracket')).toEqual({
			badge: 'W',
			summary: 'Round 2 · 2 Boards',
		});
		expect(readBracketPanel('Losers Bracket')).toEqual({
			badge: 'L',
			summary: 'Round 1 · 2 Boards',
		});
	});

	it('names every Round a bracket’s panel holds, and each Match’s Round only then', async () => {
		const { user } = showPanel(Draw, drawThreePlayersOnTwoBoards());

		expect(readBracketPanel('Winners Bracket').summary).toBe('Round 1 and Final · 2 Boards');
		expect(listMatchTiles().map(readRoundName)).toEqual(['Round 1', 'Final']);

		await clickButton(user, 'Start');
		await recordWin(user, findTileOf('Sue'), 'Sue');
		await answerDialog(user, 'Leaving');

		expect(readBracketPanel('Winners Bracket').summary).toBe('Final · 1 Board');
		expect(listMatchTiles().map(readRoundName)).toEqual([undefined]);
	});

	it('names each Match’s Round, calling each bracket’s last Round the Final', async () => {
		const { user } = showPanel(Draw, drawEightPlayersOnFourBoards());
		expect(readBracketPanel('Winners Bracket').summary).toBe('Round 1 · 4 Boards');
		await clickButton(user, 'Start');
		await playTheDrawWithLosersStaying(user);

		/*
		 * 8 Players: the Winners Bracket's second of three Rounds. The 4 who stayed make a Losers
		 * Bracket of two Rounds, its first being played.
		 */
		expect(readBracketPanel('Winners Bracket').summary).toBe('Round 2 · 2 Boards');
		expect(readBracketPanel('Losers Bracket').summary).toBe('Round 1 · 2 Boards');

		/*
		 * The Losers Bracket's second Round is its last: the Final, though the
		 * Winners Bracket has one more.
		 */
		await playEveryMatchIn(user, 'Losers Bracket');
		expect(readBracketPanel('Losers Bracket').summary).toBe('Final · 1 Board');
		await playEveryMatchIn(user, 'Winners Bracket');
		expect(readBracketPanel('Winners Bracket').summary).toBe('Final · 1 Board');
	});

	it('lists the Matches waiting for a Board, in turn', async () => {
		const { user } = showPanel(Draw, setUpStarted(sixPlayers, { boards: 3 }));
		expect(screen.queryByRole('list', { name: 'Waiting for a Board' })).not.toBeInTheDocument();

		/*
		 * 6 Players on 3 Boards: once the Draw's three Matches are played and their losers stay,
		 * the Losers Bracket is one Match on a Board and a Bye Player waiting for one.
		 */
		await playTheDrawWithLosersStaying(user);

		// 3 stayed, so the Losers Bracket has 2 Rounds: the Bye Player waits in its Final.
		expect(listWaitingText()).toEqual([
			expect.stringMatching(/^Losers Bracket · Final.+ vs Winner of .+ \/ .+$/),
		]);
		expect(listWaitingBadges()).toEqual(['L']);
	});
});

describe('Results', () => {
	it('lists each bracket’s results apart, latest first, though their Rounds and places match', async () => {
		const { user } = showPanel(Draw, setUpStarted(sixPlayers, { boards: 4 }));
		const losers = await playTheDrawWithLosersStaying(user);
		const isLosersTile = (tile: HTMLElement) => {
			const [firstName] = listWinnerNames(tile);
			return losers.includes(firstName);
		};
		const findLosersTile = () => listMatchTiles().find(isLosersTile)!;
		const findWinnersTile = () =>
			listMatchTiles().find(
				(tile) => listWinnerNames(tile).length > 0 && !isLosersTile(tile),
			)!;
		const recordFirstNamedWinIn = (tile: HTMLElement) =>
			recordWin(user, tile, listWinnerNames(tile)[0]);

		/*
		 * Round 2 of the Winners Bracket, then the Losers Bracket's first
		 * Round and its Round 2 final.
		 */
		await recordFirstNamedWinIn(findWinnersTile());
		await recordFirstNamedWinIn(findLosersTile());
		const [winnerOfFinal, loserOfFinal] = listWinnerNames(findLosersTile());
		await recordFirstNamedWinIn(findLosersTile());

		const results = listResults();
		expect(results[0]).toMatch(/^Losers Bracket · Final/);
		expect(results[0]).toContain(`${winnerOfFinal} beat ${loserOfFinal}`);
		expect(new Set(results).size).toBe(results.length);
		/*
		 * The Winners final: its two Players' earlier result can no longer
		 * be undone, so its row goes.
		 */
		const [champion, runnerUp] = listWinnerNames(findWinnersTile());
		await recordFirstNamedWinIn(findWinnersTile());

		const afterFinal = listResults();
		expect(afterFinal[0]).toMatch(/^Winners Bracket · Final/);
		expect(afterFinal[0]).toContain(`${champion} beat ${runnerUp}`);
		expect(afterFinal).toHaveLength(2);
	});

	it('undoes a result, re-opening the Match so the other Player can be recorded as its winner', async () => {
		const { user } = showPanel(Draw, startThreePlayersOnTwoBoards());
		await recordWin(user, findTileOf('Sue'), 'Sue');
		await answerDialog(user, 'Leaving');
		expect(listMatchTiles()).toHaveLength(1);
		expect(listResults()).toEqual(['Winners Bracket · Round 1Board 1: Sue beat Dave K.Undo']);

		await clickButton(user, 'Undo');

		expect(listMatchTiles()).toHaveLength(2);
		const reopened = findTileOf('Dave K.');
		expect(reopened).toHaveTextContent(/^Board 1/);
		expect(listWinnerNames(reopened)).toEqual(['Sue', 'Dave K.']);
		expect(screen.queryByRole('list', { name: 'Results' })).not.toBeInTheDocument();
		await recordWin(user, reopened, 'Dave K.');
		await answerDialog(user, 'Leaving');
		expect(listResults()).toEqual(['Winners Bracket · Round 1Board 1: Dave K. beat SueUndo']);
	});
});

describe('the Champion cards', () => {
	it('shows the champion on a card naming whom they beat in the Final, gone again once the Final is undone', async () => {
		const { user } = showPanel(Draw, startThreePlayersOnTwoBoards());
		await recordWin(user, findTileOf('Sue'), 'Sue');
		await answerDialog(user, 'Leaving');
		expect(listChampionCards()).toEqual([]);

		/*
		 * The first loser left, so no Losers Bracket can open: the Bye Player isn't asked
		 * whether they are staying.
		 */
		const [final] = listMatchTiles();
		await recordWin(user, final, 'Sue');

		expect(listChampionCards()).toEqual(['WChampionSuebeat Big Dave in the Final']);

		await clickButton(user, 'Undo');

		expect(listChampionCards()).toEqual([]);
		const reopenedFinal = findTileOf('Big Dave');
		expect(listWinnerNames(reopenedFinal)).toEqual(['Sue', 'Big Dave']);
	});

	it('shows each bracket’s champion on a card, the Winners Bracket’s first, saying when the Final was a Forfeit', () => {
		const { tournament, finals } = playToTheEndForfeitingLosersBracket(playIntoLosersBracket());
		showPanel(Draw, tournament);

		const [winnersChampion, runnerUp] = finals.winners;
		const [losersChampion, leaver] = finals.losers;
		expect(listChampionCards()).toEqual([
			`WChampion${winnersChampion}beat ${runnerUp} in the Final`,
			`LLosers Bracket champion${losersChampion}won the Final when ${leaver} forfeited`,
		]);
	});

	it('shows the Losers Bracket champion’s card below the Matches while the Winners Bracket is still played', () => {
		const intoLosersBracket = playIntoLosersBracket();
		showPanel(Draw, playLosersBracketToItsChampion(intoLosersBracket));

		expect(listChampionCards()).toEqual([
			expect.stringMatching(/^LLosers Bracket champion.+ in the Final$/),
		]);
		const matches = screen.getByRole('region', { name: 'Matches' });
		const losersCard = screen.getByRole('region', { name: 'Losers Bracket champion' });
		expect(listBracketHeadings()).toEqual(['Winners Bracket']);
		expect(isPlacedAfter(matches, losersCard)).toBe(true);
	});
});
