/*
 * The Organizer's session: the one step every change made on the Organizer screen is saved
 * through, and the random source the screen's commands shuffle with. Plain TypeScript, built from
 * a store, a clock and a random source, so a test can build one over its own store, clock and
 * seeded random and save exactly as the Organizer's window does (ADR-0002).
 */
import type { Result } from '../result';
import type { Store } from '../storage';
import { createTournament, restartTvCycleIfDue, type Random, type Tournament } from '../tournament';

export interface OrganizerSession {
	readonly store: Store<Tournament>;
	/*
	 * Saves the Tournament a command made, or saves nothing if the command was refused. Returns
	 * the refusal's reason, or '' once saved.
	 */
	readonly apply: (outcome: Result<Tournament>) => string;
	// The random source a command that shuffles, such as the Draw, takes.
	readonly random: Random;
	// Clears the saved Tournament for a new one.
	readonly startNewTournament: () => void;
}

export const createOrganizerSession = ({
	store,
	now,
	random,
}: {
	store: Store<Tournament>;
	now: () => number;
	random: Random;
}): OrganizerSession => ({
	store,
	random,
	apply: (outcome) => {
		if (!outcome.ok) {
			return outcome.reason;
		}
		/*
		 * Starts Auto's TV cycle again now if the change from the Tournament saved calls for it, so
		 * every window works out the same screen. Every save of a Started Tournament goes through
		 * here: docs/adr/0003-tv-cycle-runs-from-the-clock.md. The Tournament before is read from
		 * the store at save time, so it is the one last saved, whatever the screen last drew.
		 */
		const before = store.load() ?? createTournament();
		store.save(restartTvCycleIfDue({ before, after: outcome.value, now: now() }));
		return '';
	},
	startNewTournament: () => {
		store.save(createTournament());
	},
});
