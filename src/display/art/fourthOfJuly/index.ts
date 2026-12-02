/*
 * The Fourth of July's artwork: stars-and-stripes fan bunting along the top of the TV, a waving
 * flag and fireworks beside the title, a white star in the countdown ring, and beside each
 * champion's name a fireworks burst for the Winners Bracket's and a white star for the Losers
 * Bracket's. Drawn in the style every TV Theme shares (docs/tv-themes.md). The champions'
 * sparkles twinkle gently when allowed to move.
 */
import type { TvThemeArtwork } from '../artwork';
import { ChampionFireworks } from './ChampionFireworks';
import { ChampionStar } from './ChampionStar';
import { FanBunting } from './FanBunting';
import { RingStar } from './RingStar';
import { TitleMotifs } from './TitleMotifs';

export const fourthOfJulyArtwork: TvThemeArtwork = {
	Border: FanBunting,
	TitleMotifs,
	RingMotif: RingStar,
	ChampionMotifs: { winners: ChampionFireworks, losers: ChampionStar },
};
