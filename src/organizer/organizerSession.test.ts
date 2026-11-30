// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { createOrganizerSession } from './organizerSession';
import { createLocalStorageStore } from '../storage';
import {
	createTournament,
	pickTvTheme,
	setBoardCount,
	start,
	tournamentVersion,
	type Tournament,
} from '../tournament';
import { expectOk, makeSeededDraw, registerPlayers } from '../tournament/testSetup';

const key = 'organizer-session-test';

// The moment the session's clock first reads, in milliseconds since 1970.
const startTime = 5000;

// What the session's clock reads now: a test moves it on by setting it.
let clockTime = startTime;

afterEach(() => {
	localStorage.clear();
	clockTime = startTime;
});

/*
 * A session over a store holding the Tournament given, if any, its clock reading clockTime, and
 * the store it saves to.
 */
const createSession = (saved?: Tournament) => {
	const store = createLocalStorageStore<Tournament>(key, tournamentVersion);
	if (saved) {
		store.save(saved);
	}
	const session = createOrganizerSession({ store, now: () => clockTime, random: Math.random });
	return { session, store };
};

describe('the Organizer session', () => {
	it('saves an accepted change, starting Auto’s TV cycle at the session’s clock when the change calls for it', () => {
		const drawn = expectOk(makeSeededDraw({ players: 4, boards: 2 }));
		const { session, store } = createSession(drawn);

		const reason = session.apply(start(drawn));

		expect(reason).toBe('');
		expect(store.load()?.phase).toBe('inProgress');
		expect(store.load()?.tvCycleStart).toEqual({ time: startTime, screen: 'winnersBracket' });
	});

	it('keeps Auto’s TV cycle running through a change that doesn’t call for it to start again', () => {
		const drawn = expectOk(makeSeededDraw({ players: 4, boards: 2 }));
		const { session, store } = createSession(drawn);
		session.apply(start(drawn));
		const fourSecondsLater = startTime + 4000;
		clockTime = fourSecondsLater;

		session.apply(pickTvTheme(store.load()!, 'christmas'));

		expect(store.load()?.tvTheme).toBe('christmas');
		expect(store.load()?.tvCycleStart).toEqual({ time: startTime, screen: 'winnersBracket' });
	});

	it('saves nothing and returns the reason when a change is refused', () => {
		const registered = registerPlayers('Big Dave');
		const { session, store } = createSession(registered);

		const reason = session.apply(setBoardCount(registered, ''));

		expect(reason).toBe('Type how many Boards there are.');
		expect(store.load()).toBe(registered);
	});

	it('starts a new Tournament, clearing the one saved', () => {
		const registered = registerPlayers('Big Dave');
		const { session, store } = createSession(registered);

		session.startNewTournament();

		expect(store.load()).toEqual(createTournament());
	});
});
