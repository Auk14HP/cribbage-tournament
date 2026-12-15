// @vitest-environment jsdom
import '@testing-library/jest-dom/vitest';
import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { Display } from './Display';
import { funFacts } from './funFacts';
import { tvThemeFunFacts } from './tvThemeFunFacts';
import type { Result } from '../result';
import { createLocalStorageStore } from '../storage';
import { createOrganizerSession, type OrganizerSession } from '../organizer/organizerSession';
import { tvHeartbeatVersion, type TvHeartbeat } from '../tvHeartbeat';
import {
	makeDraw,
	getMatchesOnBoards,
	getWaitingForBoard,
	listTvThemes,
	chooseTvScreen,
	createTournament,
	goBackToRegistration,
	hideLastHouseRule,
	showAllHouseRules,
	showHouseRules,
	showNextHouseRule,
	recordWinner,
	pickTvTheme,
	registerPlayer,
	removePlayer,
	renamePlayer,
	setBoardCount,
	setScreenSeconds,
	start,
	swapPlayers,
	tournamentVersion,
	tvThemeMonths,
	tvThemeNames,
	type BracketName,
	type MatchOnBoard,
	type Player,
	type Tournament,
} from '../tournament';
import { saveTournament, waitSeconds } from '../screenTestHelpers';
import {
	expectOk,
	findMatchOf,
	hasBothPlayersKnown,
	playDrawStaying,
	playIntoLosersBracket,
	registerPlayers,
	setUpDraw,
	setUpHeldPlace,
} from '../tournament/testSetup';
import { createSeededRandom } from '../seededRandom';

const key = 'display-test';
const heartbeatKey = 'display-heartbeat-test';

const tournamentTitle = 'Farmstrong Brewery Cribbage Tournament';

// The evening of the brewery's first Tournament, in November, whose TV Theme is Thanksgiving.
const monday = new Date(2026, 10, 9, 19, 30);

// An evening in December, whose TV Theme is Christmas.
const decemberNight = new Date(2026, 11, 17, 19, 30);

// How far a clock sync might set the clock back: less than a second, as on a laptop open all day.
const clockSetBackMs = 50;

afterEach(() => {
	vi.useRealTimers();
	cleanup();
	localStorage.clear();
});

describe('the display route', () => {
	it('shows registered Players and the count, updating when the Tournament is saved', () => {
		const session = showDisplay();
		expect(screen.getByText('0 Players registered')).toBeInTheDocument();

		const registered = registerPlayer(createTournament(), 'Big Dave');
		if (!registered.ok) {
			throw new Error(registered.reason);
		}
		saveTournament(session, registered.value);

		expect(screen.getByText('1 Player registered')).toBeInTheDocument();
		const playersList = within(screen.getByRole('list', { name: 'Players' }));
		expect(playersList.getAllByRole('listitem').map((item) => item.textContent)).toEqual([
			'Big Dave',
		]);
	});

	it('opens with the Tournament’s title and the night’s date, written out', () => {
		const session = showDisplay();
		expect(readHeading()).toBe(tournamentTitle);

		const registered = registerPlayer(createTournament(), 'Ron', monday);
		saveOutcome(session, registered);

		expect(readHeading()).toBe(tournamentTitle);
		expect(screen.getByText('Monday, November 9, 2026')).toBeInTheDocument();
		expect(screen.getByText('1 Player registered')).toBeInTheDocument();
	});
});

describe('the TV Theme', () => {
	it('draws the TV in the TV Theme of the Tournament’s month, or of today’s before anyone registers', () => {
		vi.setSystemTime(decemberNight);
		const session = showDisplay();
		expect(readTvTheme()).toBe('christmas');

		const blank = createTournament();
		saveOutcome(session, registerPlayer(blank, 'Ron', monday));

		expect(readTvTheme()).toBe('thanksgiving');
	});

	it('changes at once to the TV Theme the Organizer picks in another window', () => {
		vi.setSystemTime(decemberNight);
		const registered = registerPlayers('Ron', 'Sue');
		const session = showDisplay(registered);
		expect(readTvTheme()).toBe('christmas');

		saveOutcome(session, pickTvTheme(registered, 'classic'));

		expect(readTvTheme()).toBe('classic');
	});
});

describe('the TV’s heartbeat', () => {
	it('saves the time every few seconds while the TV is open, under its own key, and stops once it closes', () => {
		vi.useFakeTimers({ now: monday });
		const tournament = registerPlayers('Dave K.', 'Big Dave');
		showDisplay(tournament);
		const savedTournament = localStorage.getItem(key);
		expect(readTvLastSeen()).toBe(monday.getTime());

		waitSeconds(60);
		const twoSecondsAgo = Date.now() - 2000;
		expect(readTvLastSeen()).toBeGreaterThanOrEqual(twoSecondsAgo);
		expect(localStorage.getItem(key)).toBe(savedTournament);

		cleanup();
		const closedAt = Date.now();
		waitSeconds(60);
		expect(readTvLastSeen()).toBeLessThanOrEqual(closedAt);
	});
});

describe('the Fun Fact line', () => {
	it('shows a Fun Fact on Tonight’s Players, changing every 12 seconds', () => {
		vi.useFakeTimers({ now: monday });
		showDisplay();
		const firstFunFact = readFunFact();
		expect(firstFunFact).toMatch(/^Fun fact: /);

		waitSeconds(11);
		expect(readFunFact()).toBe(firstFunFact);
		waitSeconds(1);
		expect(readFunFact()).not.toBe(firstFunFact);
	});

	it('names nobody while nobody is registered, and repeats none until every one that fits has been used', () => {
		vi.useFakeTimers({ now: monday });
		const blank = createTournament();
		showDisplay(pickClassic(blank));
		const namelessCount = funFacts.filter((fact) => !fact.includes('{A}')).length;

		const shownFacts = collectFunFacts(namelessCount + 1, []);

		const firstPass = shownFacts.slice(0, namelessCount);
		expect(firstPass.every(({ names }) => names.length === 0)).toBe(true);
		const firstPassFactLines = firstPass.map(({ fact }) => fact);
		expect(new Set(firstPassFactLines).size).toBe(namelessCount);
		// The next pass begins with a fact from the last one.
		const nextPassFact = shownFacts[namelessCount].fact;
		expect(firstPassFactLines).toContain(nextPassFact);
	});

	it('names a lone Player only in one-name facts, never in two facts in a row', () => {
		vi.useFakeTimers({ now: monday });
		const registered = registerPlayers('Ron');
		showDisplay(registered);

		const shownFacts = collectFunFacts(40, registered.players);

		expect(shownFacts.every(({ names }) => names.length <= 1)).toBe(true);
		expect(shownFacts.some(({ names }) => names.includes('Ron'))).toBe(true);
		expect(findNamedTwiceInARow(shownFacts)).toEqual([]);
	});

	/*
	 * With two Players, a fact naming both can't follow one naming either, so once only those are
	 * left a fact naming nobody stands in for a turn, letting one naming both follow. So at most
	 * one stand-in is needed for each fact naming two.
	 */
	it('with two Players, shows every Fun Fact with at most one stand-in for each naming two, each naming nobody, never naming anyone twice in a row', () => {
		vi.useFakeTimers({ now: monday });
		const registered = pickClassic(registerPlayers('Ron', 'Sue'));
		showDisplay(registered);
		const twoNameCount = funFacts.filter((fact) => fact.includes('{B}')).length;

		const shownFacts = collectFunFacts(funFacts.length + twoNameCount, registered.players);

		const shownFactLines = shownFacts.map(({ fact }) => fact);
		expect(new Set(shownFactLines).size).toBe(funFacts.length);
		expect(findNamedTwiceInARow(shownFacts)).toEqual([]);
		// Where the last fact still unseen first appears: every repeat before it is a stand-in.
		const firstShownIndexes = shownFactLines.map((fact) => shownFactLines.indexOf(fact));
		const lastNewFactIndex = Math.max(...firstShownIndexes);
		const standIns = shownFacts
			.slice(0, lastNewFactIndex)
			.filter(({ fact }, index) => shownFactLines.indexOf(fact) < index);
		expect(standIns.filter(({ names }) => names.length > 0)).toEqual([]);
	});

	it('picks the names fresh each time, reaching every Player, never the same Player in two facts in a row', () => {
		vi.useFakeTimers({ now: monday });
		const registered = registerPlayers('Ron', 'Sue', 'Joe', 'Bev');
		showDisplay(registered);

		const shownFacts = collectFunFacts(80, registered.players);

		const namedPlayers = new Set(shownFacts.flatMap(({ names }) => names));
		expect([...namedPlayers].sort()).toEqual(['Bev', 'Joe', 'Ron', 'Sue']);
		expect(shownFacts.some(({ names }) => names.length === 2)).toBe(true);
		expect(findNamedTwiceInARow(shownFacts)).toEqual([]);
	});

	it('shows a named Player’s new name at once, and replaces a fact naming a removed Player at once', () => {
		vi.useFakeTimers({ now: monday });
		let tournament = registerPlayers('Ron', 'Sue', 'Joe', 'Bev');
		const session = showDisplay(tournament);
		while (parseFunFact(tournament.players).names.length === 0) {
			waitSeconds(12);
		}
		const { fact, names } = parseFunFact(tournament.players);
		const namedPlayer = tournament.players.find((p) => p.name === names[0])!;

		tournament = expectOk(renamePlayer(tournament, namedPlayer.id, 'Ronnie-Lou'));
		saveTournament(session, tournament);
		const renamed = parseFunFact(tournament.players);
		expect(renamed.fact).toBe(fact);
		expect(renamed.names).toContain('Ronnie-Lou');

		tournament = expectOk(removePlayer(tournament, namedPlayer.id));
		saveTournament(session, tournament);
		const replaced = parseFunFact(tournament.players);
		expect(replaced.fact).not.toBe(fact);
		expect(replaced.names).not.toContain('Ronnie-Lou');
	});

	for (const tvTheme of listTvThemes().filter((tvTheme) => tvTheme !== 'classic')) {
		it(`mixes in ${tvThemeNames[tvTheme]}’s own Fun Facts while it is the TV Theme, and only then`, () => {
			vi.useFakeTimers({ now: new Date(2026, tvThemeMonths[tvTheme] - 1, 17, 19, 30) });
			const session = showDisplay();
			const isNameless = (fact: string) => !fact.includes('{A}');
			const ownFunFacts = tvThemeFunFacts[tvTheme];
			const ownNamelessCount = ownFunFacts.filter(isNameless).length;
			const namelessCount = funFacts.filter(isNameless).length;

			const ownPass = collectFunFacts(namelessCount + ownNamelessCount, []);

			const ownShown = ownPass.filter(({ fact }) => ownFunFacts.includes(fact));
			expect(new Set(ownShown.map(({ fact }) => fact)).size).toBe(ownNamelessCount);

			const blank = createTournament();
			saveOutcome(session, pickTvTheme(blank, 'classic'));
			const classicFacts = collectFunFacts(namelessCount, []);

			const ownAfterPick = classicFacts
				.slice(1)
				.filter(({ fact }) => ownFunFacts.includes(fact));
			expect(ownAfterPick).toEqual([]);
		});
	}

	it('is gone once the Organizer moves on from registration', () => {
		vi.useFakeTimers({ now: monday });
		const registered = registerPlayers('Ron', 'Sue');
		const session = showDisplay(registered);
		expect(readFunFact()).toMatch(/^Fun fact: /);

		saveOutcome(session, showHouseRules(registered));

		expect(screen.queryByText(/^Fun fact: /)).not.toBeInTheDocument();
		waitSeconds(13);
		expect(screen.queryByText(/^Fun fact: /)).not.toBeInTheDocument();
	});
});

describe('the House Rules screen', () => {
	it('shows its heading and a live count of the Players tonight, with no House Rule until the first is shown', () => {
		const session = showDisplay();
		const registered = registerPlayers('Big Dave');

		saveOutcome(session, showHouseRules(registered));

		expect(readHeading()).toBe('House Rules');
		expect(screen.getByText('1 Player tonight')).toBeInTheDocument();
		expect(screen.queryByRole('list', { name: 'Players' })).not.toBeInTheDocument();
		expect(listHouseRulesText()).toEqual([]);

		const backAtRegistration = expectOk(goBackToRegistration(session.store.load()!));
		const withLateArrival = expectOk(registerPlayer(backAtRegistration, 'Sue'));
		saveOutcome(session, showHouseRules(withLateArrival));

		expect(screen.getByText('2 Players tonight')).toBeInTheDocument();
	});

	it('shows only the House Rules shown so far, in order, the latest emphasized, updating live', () => {
		const session = showDisplay();
		const registered = registerPlayers('Big Dave', 'Sue');
		let tournament = expectOk(showHouseRules(registered));
		tournament = expectOk(showNextHouseRule(tournament));
		tournament = expectOk(showNextHouseRule(tournament));

		saveTournament(session, tournament);

		expect(listHouseRulesText()).toEqual([
			'31 scores 2 points. No extra point for the go.',
			'No muggins. Don’t claim points your opponent misses.',
		]);
		expect(findLatestHouseRule()).toHaveTextContent('No muggins.');

		saveOutcome(session, hideLastHouseRule(tournament));
		expect(listHouseRulesText()).toEqual(['31 scores 2 points. No extra point for the go.']);
		expect(findLatestHouseRule()).toHaveTextContent('31 scores 2 points.');

		saveOutcome(session, showAllHouseRules(tournament));
		expect(listHouseRulesText()).toEqual([
			'31 scores 2 points. No extra point for the go.',
			'No muggins. Don’t claim points your opponent misses.',
			'Lose your first game? Tell your opponent whether you’re staying for the Losers Bracket.',
			'Tell the Organizer who won as soon as your game ends.',
		]);
		expect(findLatestHouseRule()).toHaveTextContent(
			'Tell the Organizer who won as soon as your game ends.',
		);
	});

	it('gives way to Tonight’s Players on going back to registration, returns with the same House Rules shown, and gives way to Tonight’s Draw once the Draw is made', () => {
		const session = showDisplay();
		const registered = registerPlayers('Big Dave', 'Sue');
		const withBoards = expectOk(setBoardCount(registered, '1'));
		let tournament = expectOk(showHouseRules(withBoards));
		tournament = expectOk(showNextHouseRule(tournament));
		tournament = expectOk(showNextHouseRule(tournament));
		saveTournament(session, tournament);
		expect(readHeading()).toBe('House Rules');

		tournament = expectOk(goBackToRegistration(tournament));
		saveTournament(session, tournament);
		expect(readHeading()).toBe(tournamentTitle);

		tournament = expectOk(showHouseRules(tournament));
		saveTournament(session, tournament);
		expect(readHeading()).toBe('House Rules');
		expect(listHouseRulesText()).toEqual([
			'31 scores 2 points. No extra point for the go.',
			'No muggins. Don’t claim points your opponent misses.',
		]);

		const random = createSeededRandom(1);
		saveOutcome(session, makeDraw(tournament, random));
		expect(readHeading()).toBe('Tonight’s Draw');
	});
});

describe('Tonight’s Draw screen', () => {
	it('shows the Winners Bracket headed Tonight’s Draw, each Match on a Board with its Players, Bye Players in Round 2, with no countdown ring, until Start', () => {
		vi.useFakeTimers();
		const session = showDisplay();
		const tournament = setUpDraw(['Dave K.', 'Big Dave', 'Sue', 'Ann', 'Joe'], { boards: 3 });

		saveTournament(session, tournament);

		/*
		 * 5 Players: a first-Round Match on Board 1, and in Round 2 a Bye Player at Board 2 waiting
		 * for its winner and a Match between the other two Bye Players on Board 3.
		 */
		const draw = getMatchesOnBoards(tournament);
		expect(draw.map((m) => m.match.round)).toEqual([1, 2, 2]);
		expect(readHeading()).toBe('Tonight’s Draw');
		for (const { board, match, players } of draw) {
			const card = findCardOnBoard(`Round ${match.round}`, board);
			for (const player of players) {
				if ('name' in player) {
					expect(card).toHaveTextContent(player.name);
				}
			}
		}
		waitSeconds(21);
		expect(readHeading()).toBe('Tonight’s Draw');
		expect(screen.queryByTestId('countdown ring')).not.toBeInTheDocument();

		const started = expectOk(start(tournament));
		saveTournament(session, started);

		expect(readHeading()).toBe('Winners Bracket');
	});

	it('updates as Swaps are made', () => {
		const session = showDisplay();
		// 8 Players on 4 Boards: four first-Round Matches, each on a Board.
		const names = ['Dave K.', 'Big Dave', 'Sue', 'Ann', 'Joe', 'Bev', 'Ron', 'Kim'];
		const tournament = setUpDraw(names, { boards: 4 });
		const [onBoard1, onBoard2] = getMatchesOnBoards(tournament);
		const [playerA] = onBoard1.players as [Player, Player];
		const [playerB] = onBoard2.players as [Player, Player];
		saveTournament(session, tournament);

		saveOutcome(session, swapPlayers(tournament, playerA.id, playerB.id));

		expect(findCardOnBoard('Round 1', 1)).toHaveTextContent(playerB.name);
		expect(findCardOnBoard('Round 1', 1)).not.toHaveTextContent(playerA.name);
		expect(findCardOnBoard('Round 1', 2)).toHaveTextContent(playerA.name);
	});

	it('shows a Match waiting for a Board as a card with its Player and no Board, with no list of them', () => {
		const session = showDisplay();
		/*
		 * 5 Players on 2 Boards: the first-Round Match and the Bye Players' Match take the Boards,
		 * and the Bye Player waiting for a winner waits for a Board too.
		 */
		const tournament = setUpDraw(['Dave K.', 'Big Dave', 'Sue', 'Ann', 'Joe'], { boards: 2 });

		saveTournament(session, tournament);

		const [waiting] = getWaitingForBoard(tournament);
		const card = findCardOf('Round 2', waiting.players[0].name);
		expect(card).not.toHaveTextContent('Board');
		expect(screen.queryByRole('list', { name: 'Waiting for a Board' })).not.toBeInTheDocument();
	});
});

describe('the Winners Bracket screen', () => {
	it('strikes through a finished Match’s loser, in the bracket and on the final once it has a champion', () => {
		const session = showDisplay();
		const drawn = setUpDraw(['Dave K.', 'Big Dave', 'Sue', 'Ann'], { boards: 2 });
		const started = expectOk(start(drawn));
		let tournament = expectOk(chooseTvScreen(started, 'winnersBracket'));
		const [firstMatch, secondMatch] = getMatchesOnBoards(tournament) as [
			MatchOnBoard,
			MatchOnBoard,
		];
		const [firstWinner, firstLoser] = firstMatch.players as [Player, Player];
		const [secondWinner, secondLoser] = secondMatch.players as [Player, Player];
		tournament = expectOk(
			recordWinner(tournament, firstMatch.match, firstWinner.id, 'leaving'),
		);
		tournament = expectOk(
			recordWinner(tournament, secondMatch.match, secondWinner.id, 'leaving'),
		);
		saveTournament(session, tournament);

		const listStruckThrough = (name: string) =>
			screen.getAllByText(name).map((n) => n.classList.contains('line-through'));
		expect(listStruckThrough(firstLoser.name)).toEqual([true]);
		expect(listStruckThrough(secondLoser.name)).toEqual([true]);
		// Each winner is in Round 1 and the final, still to play, so neither is struck through.
		expect(listStruckThrough(firstWinner.name)).toEqual([false, false]);
		expect(listStruckThrough(secondWinner.name)).toEqual([false, false]);

		const [finalMatch] = getMatchesOnBoards(tournament);
		tournament = expectOk(recordWinner(tournament, finalMatch.match, secondWinner.id));
		saveTournament(session, tournament);

		const finalCard = within(screen.getByRole('list', { name: 'Final' }));
		expect(finalCard.getByText(firstWinner.name)).toHaveClass('line-through');
		expect(finalCard.getByText(secondWinner.name)).not.toHaveClass('line-through');
	});

	it('shows the bracket after Start, with Bye Players in Round 2, updating live', () => {
		const session = showDisplay();
		const drawn = setUpDraw(['Dave K.', 'Big Dave', 'Sue'], { boards: 2 });
		let tournament = expectOk(start(drawn));
		const seatedMatches = getMatchesOnBoards(tournament);
		const firstMatch = seatedMatches.find(hasBothPlayersKnown)!;
		const [playerA, playerB] = firstMatch.players as [Player, Player];
		const [byePlayer] = seatedMatches.find((m) => m !== firstMatch)!.players;
		const recordWinnerOf = (match: typeof firstMatch.match, winner: Player) => {
			tournament = expectOk(recordWinner(tournament, match, winner.id, 'leaving'));
			saveTournament(session, tournament);
		};
		// What a Round's column shows, a Match per item.
		const listRound = (name: string) =>
			screen
				.getAllByRole('list', { name })
				.flatMap((list) => within(list).queryAllByRole('listitem'))
				.map((item) => item.textContent);

		saveTournament(session, tournament);

		/*
		 * 3 Players in a 4-place bracket: one first-Round Match, and a Bye
		 * Player waiting in the final.
		 */
		expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Winners Bracket');
		expect(listRound('Round 1')).toEqual([`Board 1${playerA.name}${playerB.name}`]);
		expect(listRound('Final')).toEqual([`Board 2—${byePlayer.name}`]);
		expect(screen.queryByText(/Champion/)).not.toBeInTheDocument();

		recordWinnerOf(firstMatch.match, playerA);
		expect(listRound('Final')).toEqual([`Board 2${playerA.name}${byePlayer.name}`]);
	});
});

describe('the TV cycle', () => {
	it('holds Tonight’s Draw until Start, then with only the Winners Bracket shows it, with no countdown ring', () => {
		vi.useFakeTimers();
		const session = showDisplay();
		let tournament = setUpDraw(['Dave K.', 'Big Dave', 'Sue', 'Ann', 'Joe'], { boards: 3 });
		saveTournament(session, tournament);

		waitSeconds(21);
		expect(readHeading()).toBe('Tonight’s Draw');

		tournament = expectOk(start(tournament));
		saveTournament(session, tournament);
		expect(readHeading()).toBe('Winners Bracket');
		expect(screen.queryByTestId('countdown ring')).not.toBeInTheDocument();
		waitSeconds(21);
		expect(readHeading()).toBe('Winners Bracket');
		expect(screen.queryByTestId('countdown ring')).not.toBeInTheDocument();
	});

	it('cycles the Winners Bracket and the Losers Bracket, each for the set time', () => {
		vi.useFakeTimers();
		const session = showDisplay();
		let tournament = playIntoLosersBracket();
		saveTournament(session, tournament);

		expect(readHeading()).toBe('Winners Bracket');
		waitSeconds(19);
		expect(readHeading()).toBe('Winners Bracket');
		waitSeconds(1);
		expect(readHeading()).toBe('Losers Bracket');
		waitSeconds(20);
		expect(readHeading()).toBe('Winners Bracket');

		// A new time takes effect without a refresh, restarting the screen on show.
		tournament = expectOk(setScreenSeconds(tournament, '5'));
		saveTournament(session, tournament);
		expect(readHeading()).toBe('Winners Bracket');
		waitSeconds(4);
		expect(readHeading()).toBe('Winners Bracket');
		waitSeconds(1);
		expect(readHeading()).toBe('Losers Bracket');
	});

	it('shows a countdown ring that fills over each screen’s time and starts again with each screen and each new time', () => {
		vi.useFakeTimers();
		const session = showDisplay();
		expect(readHeading()).toBe(tournamentTitle);
		expect(screen.queryByTestId('countdown ring')).not.toBeInTheDocument();

		let tournament = playIntoLosersBracket();
		saveTournament(session, tournament);
		const firstCountdownRing = screen.getByTestId('countdown ring');
		expect(firstCountdownRing).toHaveAttribute('aria-hidden', 'true');
		expect(firstCountdownRing).toHaveStyle({ '--countdown-duration': '20s' });
		waitSeconds(19);
		expect(screen.getByTestId('countdown ring')).toBe(firstCountdownRing);
		waitSeconds(1);
		const secondCountdownRing = screen.getByTestId('countdown ring');
		expect(secondCountdownRing).not.toBe(firstCountdownRing);
		expect(secondCountdownRing).toHaveStyle({ '--countdown-duration': '20s' });

		// A new time restarts the screen on show, and the ring with it.
		waitSeconds(10);
		tournament = expectOk(setScreenSeconds(tournament, '5'));
		saveTournament(session, tournament);
		const restartedCountdownRing = screen.getByTestId('countdown ring');
		expect(restartedCountdownRing).not.toBe(secondCountdownRing);
		expect(restartedCountdownRing).toHaveStyle({ '--countdown-duration': '5s' });
	});

	it('moves on when the clock is set back a moment before a screen ends, as a clock sync does', () => {
		vi.useFakeTimers();
		const session = showDisplay();
		saveTournament(session, playIntoLosersBracket());
		waitSeconds(20);
		expect(readHeading()).toBe('Losers Bracket');

		waitSeconds(19.9);
		vi.setSystemTime(Date.now() - clockSetBackMs);
		// The timer wakes on time, but the clock, set back, is short of the screen's end.
		waitSeconds(0.1);
		expect(readHeading()).toBe('Losers Bracket');
		waitSeconds(1);

		expect(readHeading()).toBe('Winners Bracket');
	});

	it('shows the same screen with the same time left when the TV is reloaded mid-cycle', () => {
		vi.useFakeTimers();
		const session = showDisplay();
		saveTournament(session, playIntoLosersBracket());
		waitSeconds(30);
		expect(readHeading()).toBe('Losers Bracket');

		cleanup();
		showDisplay();

		expect(readHeading()).toBe('Losers Bracket');
		const countdownRing = screen.getByTestId('countdown ring');
		expect(countdownRing).toHaveStyle({ '--countdown-duration': '20s' });
		expect(countdownRing).toHaveStyle({ '--countdown-elapsed': '10s' });
		waitSeconds(9);
		expect(readHeading()).toBe('Losers Bracket');
		expect(screen.getByTestId('countdown ring')).toBe(countdownRing);
		waitSeconds(1);
		expect(readHeading()).toBe('Winners Bracket');
		expect(screen.getByTestId('countdown ring')).not.toBe(countdownRing);
	});
});

describe('a Held screen', () => {
	it('holds the chosen screen with no countdown ring, then on Auto keeps it for a fresh screen time before moving on', () => {
		vi.useFakeTimers();
		const session = showDisplay();
		let tournament = playIntoLosersBracket();
		saveTournament(session, tournament);
		waitSeconds(10);

		tournament = expectOk(chooseTvScreen(tournament, 'losersBracket'));
		saveTournament(session, tournament);
		expect(readHeading()).toBe('Losers Bracket');
		expect(screen.queryByTestId('countdown ring')).not.toBeInTheDocument();
		waitSeconds(21);
		expect(readHeading()).toBe('Losers Bracket');

		tournament = expectOk(chooseTvScreen(tournament, 'auto'));
		saveTournament(session, tournament);
		expect(readHeading()).toBe('Losers Bracket');
		expect(screen.getByTestId('countdown ring')).toBeInTheDocument();
		waitSeconds(19);
		expect(readHeading()).toBe('Losers Bracket');
		waitSeconds(1);
		expect(readHeading()).toBe('Winners Bracket');
	});

	it('stays held through the final’s result when the finished Tournament has it, and Auto then cycles on to the champion', () => {
		vi.useFakeTimers();
		const session = showDisplay();
		const drawn = setUpDraw(['Dave K.', 'Big Dave'], { boards: 1 });
		const started = expectOk(start(drawn));
		let tournament = expectOk(chooseTvScreen(started, 'winnersBracket'));
		const [final] = getMatchesOnBoards(tournament);
		const champion = final.players[0];

		tournament = expectOk(recordWinner(tournament, final.match, champion.id, 'leaving'));
		saveTournament(session, tournament);
		expect(readHeading()).toBe('Winners Bracket');
		waitSeconds(60);
		expect(readHeading()).toBe('Winners Bracket');

		tournament = expectOk(chooseTvScreen(tournament, 'auto'));
		saveTournament(session, tournament);
		waitSeconds(19);
		expect(readHeading()).toBe('Winners Bracket');
		waitSeconds(1);
		expect(readHeading()).toBe('Tonight’s Champion');
	});

	it('is still held when the TV is reloaded', () => {
		const session = showDisplay();
		const playing = playIntoLosersBracket();
		const holding = expectOk(chooseTvScreen(playing, 'losersBracket'));
		saveTournament(session, holding);

		cleanup();
		showDisplay();

		expect(readHeading()).toBe('Losers Bracket');
		expect(screen.queryByTestId('countdown ring')).not.toBeInTheDocument();
	});
});

describe('the champion screen', () => {
	it('shows the champion once the final has a winner, under the title and the night’s date, then cycles it with the finished bracket', () => {
		vi.useFakeTimers({ now: monday });
		const session = showDisplay();
		const drawn = setUpDraw(['Dave K.', 'Big Dave'], { boards: 1 });
		let tournament = expectOk(start(drawn));
		const [final] = getMatchesOnBoards(tournament);
		const champion = final.players[0];

		tournament = expectOk(recordWinner(tournament, final.match, champion.id, 'leaving'));
		saveTournament(session, tournament);

		// With no Losers Bracket played, the night has one champion.
		expect(readHeading()).toBe('Tonight’s Champion');
		expect(screen.getByText(tournamentTitle)).toBeInTheDocument();
		expect(screen.getByText('Monday, November 9, 2026')).toBeInTheDocument();
		expect(screen.getByText(champion.name)).toBeInTheDocument();
		expect(screen.getByTestId('countdown ring')).toBeInTheDocument();

		// The brackets keep their space for Matches.
		waitSeconds(20);
		expect(readHeading()).toBe('Winners Bracket');
		expect(screen.queryByText(tournamentTitle)).not.toBeInTheDocument();
		expect(screen.getByText(`Champion: ${champion.name}`)).toBeInTheDocument();
		expect(screen.getByTestId('countdown ring')).toBeInTheDocument();

		waitSeconds(20);
		expect(readHeading()).toBe('Tonight’s Champion');
	});
});

describe('the Losers Bracket', () => {
	it('joins the TV cycle once drawn, after the Winners Bracket, a Match waiting for a Board showing no Board', () => {
		vi.useFakeTimers();
		const session = showDisplay();
		const tournament = playIntoLosersBracket();
		const [waiting] = getWaitingForBoard(tournament);
		saveTournament(session, tournament);

		expect(readHeading()).toBe('Winners Bracket');
		waitSeconds(20);
		expect(readHeading()).toBe('Losers Bracket');
		// One Round 1 Match, in the bracket's left half, and a Bye in its right.
		const [leftRoundOne] = screen.getAllByRole('list', { name: 'Round 1' });
		const losersMatch = getMatchesOnBoards(tournament).find(
			(m) => m.match.bracket === 'losers',
		)!;
		expect(leftRoundOne).toHaveTextContent(`Board ${losersMatch.board}`);
		expect(waiting.match.bracket).toBe('losers');
		expect(findCardOf('Final', waiting.players[0].name)).not.toHaveTextContent('Board');
		waitSeconds(20);
		expect(readHeading()).toBe('Winners Bracket');
	});

	it('names the Bye Player a Held Place is held for, faded with a question mark, until their first Match is decided', () => {
		const session = showDisplay();
		/*
		 * Cat, a Bye Player, waits for Ann; Bob and Eve lost and stay, and the
		 * Losers Draw holds Cat a place.
		 */
		const heldPlace = setUpHeldPlace(['staying', 'staying']);
		const { ann, cat } = heldPlace;
		let tournament = expectOk(chooseTvScreen(heldPlace.tournament, 'losersBracket'));
		saveTournament(session, tournament);
		expect(readHeading()).toBe('Losers Bracket');

		const heldName = screen.getByText(`${cat.name}?`);
		expect(heldName).toHaveClass('italic');
		// The Player still to come from the Held Place's Match is a dash.
		const [finalMatch] = within(screen.getByRole('list', { name: 'Final' })).getAllByRole(
			'listitem',
		);
		expect(finalMatch).toHaveTextContent('—');

		// Cat loses to Ann and stays, so the Held Place is Cat's.
		const annAndCat = findMatchOf(tournament, cat);
		tournament = expectOk(recordWinner(tournament, annAndCat.match, ann.id, 'staying'));
		saveTournament(session, tournament);

		const [leftRoundOne] = screen.getAllByRole('list', { name: 'Round 1' });
		expect(leftRoundOne).toHaveTextContent(cat.name);
		expect(screen.queryByText(`${cat.name}?`)).not.toBeInTheDocument();
	});

	it('shows a finished bracket’s champion while the other plays on, then names both champions', () => {
		vi.useFakeTimers();
		const session = showDisplay();
		// 4 Players: both first-Round losers stay, and meet in the Losers Bracket.
		const drawn = setUpDraw(['Dave K.', 'Big Dave', 'Sue', 'Ann'], { boards: 2 });
		const started = expectOk(start(drawn));
		let tournament = playDrawStaying(started);
		const findFinal = (bracket: BracketName) =>
			getMatchesOnBoards(tournament).find((m) => m.match.bracket === bracket)!;
		const winnersFinal = findFinal('winners');
		const losersFinal = findFinal('losers');
		const [winnersChampion] = winnersFinal.players as [Player, Player];
		const [losersChampion] = losersFinal.players as [Player, Player];

		tournament = expectOk(recordWinner(tournament, winnersFinal.match, winnersChampion.id));
		saveTournament(session, tournament);
		expect(readHeading()).toBe('Winners Bracket');
		expect(screen.getByText(`Champion: ${winnersChampion.name}`)).toBeInTheDocument();
		waitSeconds(20);
		expect(readHeading()).toBe('Losers Bracket');
		expect(screen.queryByText(/Champion/)).not.toBeInTheDocument();

		tournament = expectOk(recordWinner(tournament, losersFinal.match, losersChampion.id));
		saveTournament(session, tournament);
		expect(readHeading()).toBe('Tonight’s Champions');
		const winnersLine = screen.getByText('Winners Bracket').parentElement;
		const losersLine = screen.getByText('Losers Bracket').parentElement;
		expect(winnersLine).toHaveTextContent(winnersChampion.name);
		expect(losersLine).toHaveTextContent(losersChampion.name);
		waitSeconds(20);
		expect(readHeading()).toBe('Winners Bracket');
		waitSeconds(20);
		expect(readHeading()).toBe('Losers Bracket');
		expect(screen.getByText(`Champion: ${losersChampion.name}`)).toBeInTheDocument();
		waitSeconds(20);
		expect(readHeading()).toBe('Tonight’s Champions');
	});
});

/*
 * The display route, against the real storage adapter, opened on the Tournament given, if any, and
 * an Organizer's session over the same store, which stands in for the Organizer's window. Fun Facts
 * are chosen by a seeded random source.
 */
const showDisplay = (saved?: Tournament): OrganizerSession => {
	const store = createLocalStorageStore<Tournament>(key, tournamentVersion);
	const session = createOrganizerSession({ store, now: Date.now, random: Math.random });
	if (saved) {
		saveTournament(session, saved);
	}
	const random = createSeededRandom(1);
	render(<Display store={store} heartbeatStore={createHeartbeatStore()} random={random} />);
	return session;
};

// A store of the TV's heartbeat, reading and saving what every other such store in the test does.
const createHeartbeatStore = () =>
	createLocalStorageStore<TvHeartbeat>(heartbeatKey, tvHeartbeatVersion);

// The time the TV last saved its heartbeat, as another window would read it.
const readTvLastSeen = () => createHeartbeatStore().load();

// The Fun Fact line's text, "Fun fact:" included.
const readFunFact = () => screen.getByText(/^Fun fact: /).textContent;

// A Fun Fact as shown: the line it was written as, and the names filling its slots.
type ShownFunFact = { fact: string; names: string[] };

/*
 * Works out which Fun Fact the line shows, and the registered Players it names, by matching it
 * against each line written, its name slots standing for any registered Player.
 */
const parseFunFact = (players: readonly Player[]): ShownFunFact => {
	const shown = readFunFact()!.replace(/^Fun fact: /, '');
	const names = players.map((p) => escapeRegExp(p.name)).join('|');
	for (const fact of [...funFacts, ...Object.values(tvThemeFunFacts).flat()]) {
		const slots = fact.match(/\{[AB]\}/g) ?? [];
		const pattern = escapeRegExp(fact).replace(/\\\{[AB]\\\}/g, `(${names})`);
		const match = new RegExp(`^${pattern}$`).exec(shown);
		if (match && (slots.length === 0 || names !== '')) {
			return { fact, names: [...new Set(match.slice(1))] };
		}
	}
	throw new Error(`Not a Fun Fact naming registered Players: ${shown}`);
};

const escapeRegExp = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// The Fun Facts shown, one every 12 seconds, starting with the one on show.
const collectFunFacts = (count: number, players: readonly Player[]): ShownFunFact[] => {
	const shownFacts = [];
	for (let i = 0; i < count; i++) {
		shownFacts.push(parseFunFact(players));
		waitSeconds(12);
	}
	return shownFacts;
};

// Each Player named in two Fun Facts in a row.
const findNamedTwiceInARow = (shownFacts: readonly ShownFunFact[]): string[] =>
	shownFacts.slice(1).flatMap(({ names }, i) => {
		const previous = shownFacts[i].names;
		return names.filter((name) => previous.includes(name));
	});

// Each Match card in a Round's column, both halves of it.
const listRoundCards = (roundName: string) =>
	screen
		.getAllByRole('list', { name: roundName })
		.flatMap((list) => within(list).queryAllByRole('listitem'));

// The Match card in a Round's column that names the Board.
const findCardOnBoard = (roundName: string, board: number) => {
	const named = new RegExp(`^Board ${board}\\D`);
	return listRoundCards(roundName).find((card) => named.test(card.textContent!));
};

// The Match card in a Round's column that names the Player.
const findCardOf = (roundName: string, playerName: string) =>
	listRoundCards(roundName).find((card) => card.textContent!.includes(playerName));

// Saves the Tournament a command made, as saveTournament does.
const saveOutcome = (session: OrganizerSession, outcome: Result<Tournament>) => {
	saveTournament(session, expectOk(outcome));
};

// The list of House Rules the TV shows, to look inside.
const findHouseRulesList = () => within(screen.getByRole('list', { name: 'House Rules' }));

// The House Rules the TV shows, in order.
const listHouseRulesText = () =>
	findHouseRulesList()
		.queryAllByRole('listitem')
		.map((item) => item.textContent);

// The House Rule shown last, which the TV emphasizes.
const findLatestHouseRule = () =>
	findHouseRulesList()
		.getAllByRole('listitem')
		.find((item) => item.getAttribute('aria-current') === 'true');

/*
 * Picks Classic for the Tournament given: it adds no Fun Facts of its own, so in it the general
 * ones are the whole mix.
 */
const pickClassic = (tournament: Tournament) => expectOk(pickTvTheme(tournament, 'classic'));

// The TV Theme the TV is drawn in, set on the TV screen.
const readTvTheme = () => screen.getByRole('main').dataset.tvTheme;

const readHeading = () => screen.getByRole('heading', { level: 1 }).textContent;
