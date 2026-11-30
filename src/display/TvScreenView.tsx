/*
 * The TV screen on show, drawn wherever it is wanted: on the TV itself and as the
 * Organizer's thumbnail of it. Sizes are in cqh and cqw, hundredths of the TV screen's frame
 * (a box with `tvFrame`), so the screen scales with whatever frame holds it: the TV's whole
 * window, or a thumbnail on the laptop.
 */
import type { ReactNode } from 'react';
import type { Random, Tournament, TvScreen, TvScreenOnShow } from '../tournament';
import { Bracket } from './Bracket';
import { Champion } from './Champion';
import { HouseRules } from './HouseRules';
import { Players } from './Players';
import { countdownRing } from './tvScreenOnShow';

/*
 * Each screen's picture, and whether it keeps clear of the countdown ring's strip: every screen
 * from Tonight's Draw on does, ring or not, so the bracket doesn't shift at Start and holding a
 * screen doesn't shift it.
 */
const pictures: Record<
	TvScreen,
	{ draw: (tournament: Tournament, random: Random) => ReactNode; isClearOfRing: boolean }
> = {
	tonightsPlayers: {
		draw: (tournament, random) => <Players tournament={tournament} random={random} />,
		isClearOfRing: false,
	},
	houseRules: {
		draw: (tournament) => <HouseRules tournament={tournament} />,
		isClearOfRing: false,
	},
	// The Winners Bracket as the Draw stands, until Start.
	tonightsDraw: {
		draw: (tournament) => (
			<Bracket tournament={tournament} bracketName="winners" heading="Tonight’s Draw" />
		),
		isClearOfRing: true,
	},
	winnersBracket: {
		draw: (tournament) => <Bracket tournament={tournament} bracketName="winners" />,
		isClearOfRing: true,
	},
	losersBracket: {
		draw: (tournament) => <Bracket tournament={tournament} bracketName="losers" />,
		isClearOfRing: true,
	},
	champion: {
		draw: (tournament) => <Champion tournament={tournament} />,
		isClearOfRing: true,
	},
};

// The screen the TV has on show. Fun Facts are chosen with the random source given.
export const TvScreenView = ({
	tournament,
	onShow,
	random,
}: {
	tournament: Tournament;
	onShow: TvScreenOnShow;
	random: Random;
}) => {
	const { draw, isClearOfRing } = pictures[onShow.screen];
	const picture = draw(tournament, random);
	return isClearOfRing ? <div className={countdownRing.clearance}>{picture}</div> : picture;
};
