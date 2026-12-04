/*
 * Late Summer's artwork: sunflowers along the top of the TV, a sunflower and a sheaf of wheat
 * beside the title, a sunflower's head in the countdown ring, and beside each champion's name the
 * sunflower for the Winners Bracket's and the wheat for the Losers Bracket's. Drawn in the style
 * every TV Theme shares (docs/tv-themes.md). The champions' sparkles twinkle gently when allowed
 * to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { ChampionSunflower } from './ChampionSunflower';
import { ChampionWheat } from './ChampionWheat';
import { RingSunflower } from './RingSunflower';
import { SunflowerBorder } from './SunflowerBorder';
import { TitleMotifs } from './TitleMotifs';

export const lateSummerArtwork: TvThemeArtwork = {
	Border: SunflowerBorder,
	TitleMotifs,
	RingMotif: RingSunflower,
	ChampionMotifs: { winners: ChampionSunflower, losers: ChampionWheat },
};
