/*
 * The display route: read-only, shown on the TV. Redraws whenever the saved Tournament changes.
 * Sizes scale with the TV: large and high-contrast text, readable from across the room.
 * Everything sits inside the TV's safe area, since a TV that overscans crops the picture's edges.
 */
import type { Store } from '../storage';
import type { Random, Tournament } from '../tournament';
import { useTvHeartbeat, type TvHeartbeat } from '../tvHeartbeat';
import { useTvScreenOnShow } from '../tvScreenOnShow';
import { useTournament } from '../useTournament';
import { TvPicture } from './TvPicture';

/*
 * The TV, showing the screen on show, worked out from the Tournament and the clock. Fun Facts are
 * chosen with the random source given, so tests can repeat them. While open, it saves the TV's
 * heartbeat, so the Organizer screen knows the TV is running.
 */
export const Display = ({
	store,
	heartbeatStore,
	random,
}: {
	store: Store<Tournament>;
	heartbeatStore: Store<TvHeartbeat>;
	random: Random;
}) => {
	useTvHeartbeat(heartbeatStore);
	const tournament = useTournament(store);
	const screenOnShow = useTvScreenOnShow(tournament);
	return (
		<TvPicture frame="tv" tournament={tournament} screenOnShow={screenOnShow} random={random} />
	);
};
