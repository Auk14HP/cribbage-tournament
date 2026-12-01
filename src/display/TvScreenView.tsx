/*
 * The TV screen on show, drawn wherever a TV picture wants it: on the TV itself and as the
 * Organizer's thumbnail of it. Sizes are in cqh and cqw, hundredths of the TV screen's frame
 * (see `TvPicture`), so the screen scales with whatever frame holds it: the TV's whole window, or
 * a thumbnail on the laptop.
 */
import type { ReactNode } from 'react';
import {
	tvScreenBrackets,
	type Random,
	type Tournament,
	type TvScreen,
	type TvScreenOnShow,
} from '../tournament';
import { Bracket } from './Bracket';
import { Champion } from './Champion';
import { HouseRules } from './HouseRules';
import { Players } from './Players';

/*
 * Returns how to draw a screen that holds a bracket: the bracket the core says it holds, under the
 * heading given, or the bracket's own title.
 */
const drawBracketScreen =
	(screen: TvScreen, heading?: string) =>
	(tournament: Tournament): ReactNode => {
		const bracketName = tvScreenBrackets[screen];
		return (
			bracketName && (
				<Bracket tournament={tournament} bracketName={bracketName} heading={heading} />
			)
		);
	};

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
		draw: drawBracketScreen('tonightsDraw', 'Tonight’s Draw'),
		isClearOfRing: true,
	},
	winnersBracket: {
		draw: drawBracketScreen('winnersBracket'),
		isClearOfRing: true,
	},
	losersBracket: {
		draw: drawBracketScreen('losersBracket'),
		isClearOfRing: true,
	},
	champion: {
		draw: (tournament) => <Champion tournament={tournament} />,
		isClearOfRing: true,
	},
};

/*
 * The screen the TV has on show. Fun Facts are chosen with the random source given. A screen that
 * keeps clear of the countdown ring's strip is drawn inside the clearance given.
 */
export const TvScreenView = ({
	tournament,
	screenOnShow,
	random,
	ringClearance,
}: {
	tournament: Tournament;
	screenOnShow: TvScreenOnShow;
	random: Random;
	ringClearance: string;
}) => {
	const { draw, isClearOfRing } = pictures[screenOnShow.screen];
	const picture = draw(tournament, random);
	return isClearOfRing ? <div className={ringClearance}>{picture}</div> : picture;
};
