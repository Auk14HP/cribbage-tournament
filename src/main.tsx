import '@fontsource-variable/inter';
import './style.css';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { Display } from './display/Display';
import { Organizer } from './organizer/Organizer';
import { createOrganizerSession } from './organizer/organizerSession';
import { findRoute } from './routes';
import { createSeededRandom } from './seededRandom';
import { createLocalStorageStore } from './storage';
import { setUpTestTournament } from './testTournament';
import { themeChoiceVersion, type ThemeChoice } from './organizer/themes';
import { tournamentVersion, type Tournament } from './tournament';
import { tvHeartbeatVersion, type TvHeartbeat } from './tvHeartbeat';

const store = createLocalStorageStore<Tournament>('cribbage-tournament', tournamentVersion);
/*
 * The Organizer's theme is the laptop's setting, kept apart from the
 * Tournament so a new one keeps it.
 */
const themeStore = createLocalStorageStore<ThemeChoice>(
	'cribbage-organizer-theme',
	themeChoiceVersion,
);
/*
 * The TV's heartbeat, kept apart from the Tournament too, so a new Tournament
 * doesn't make the TV look closed.
 */
const heartbeatStore = createLocalStorageStore<TvHeartbeat>(
	'cribbage-tv-heartbeat',
	tvHeartbeatVersion,
);
/*
 * The random source the Draw and the TV's Fun Facts draw on. The browser tests set a seed before
 * the page loads, in every window they open, so each run makes the same Draw and Fun Facts.
 */
const { cribbageSeed } = globalThis as { cribbageSeed?: number };
const random = cribbageSeed === undefined ? Math.random : createSeededRandom(cribbageSeed);
const route = findRoute(import.meta.env.BASE_URL, location.pathname);

/*
 * A stray path shows the organizer route too, but only the organizer route
 * itself sets up test Players.
 */
if (route === 'organizer') {
	setUpTestTournament(store);
}

createRoot(document.querySelector('#app')!).render(
	<StrictMode>
		{route === 'display' ? (
			<Display store={store} heartbeatStore={heartbeatStore} random={random} />
		) : (
			<Organizer
				session={createOrganizerSession({ store, now: Date.now, random })}
				themeStore={themeStore}
				heartbeatStore={heartbeatStore}
			/>
		)}
	</StrictMode>,
);
