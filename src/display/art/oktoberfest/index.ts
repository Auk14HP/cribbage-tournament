/*
 * Oktoberfest's artwork: blue-and-white diamonds on a gold rule along the top of the TV, a stein
 * of beer and a pretzel beside the title, a stein in the countdown ring that drains as the ring
 * fills, and beside each champion's name the stein for the Winners Bracket's and the pretzel for
 * the Losers Bracket's. Drawn in the style every TV Theme shares (docs/tv-themes.md). The
 * champions' sparkles twinkle gently when allowed to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { ChampionPretzel } from './ChampionPretzel';
import { ChampionStein } from './ChampionStein';
import { DiamondBorder } from './DiamondBorder';
import { RingStein } from './RingStein';
import { TitleMotifs } from './TitleMotifs';

export const oktoberfestArtwork: TvThemeArtwork = {
	Border: DiamondBorder,
	TitleMotifs,
	RingMotif: RingStein,
	ChampionMotifs: { winners: ChampionStein, losers: ChampionPretzel },
};
